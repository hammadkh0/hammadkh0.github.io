const form = document.querySelector('#contact-form');

if (form && typeof window.fetch === 'function') {
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#contact-status');
  let sending = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    sending = true;
    button.setAttribute('aria-disabled', 'true');
    status.textContent = 'Sending your message…';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: controller.signal,
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error('Web3Forms did not accept the message.');
      }

      form.reset();
      status.textContent = 'Your message was sent.';
    } catch {
      status.textContent = "We couldn't confirm delivery. Try again or use the email link.";
    } finally {
      window.clearTimeout(timeout);
      sending = false;
      button.removeAttribute('aria-disabled');
    }
  });
}
