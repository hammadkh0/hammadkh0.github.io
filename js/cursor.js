(() => {
  const mouseCursor = matchMedia(
    "(any-pointer: fine) and (any-hover: hover) and (prefers-reduced-motion: no-preference) and (forced-colors: none)"
  );
  const nativeTargets = "input, textarea, select, iframe, object, embed";
  const hoverTargets = "a[href], button:enabled, summary, label[for]";
  const layer = document.createElement("div");
  layer.className = "custom-cursor";
  layer.setAttribute("aria-hidden", "true");

  const dot = document.createElement("span");
  const ring = document.createElement("span");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  layer.append(dot, ring);
  document.body.append(layer);

  let active = false;
  let frame = 0;
  let x = 0;
  let y = 0;
  let ringX = 0;
  let ringY = 0;
  let lastFrame = 0;

  const position = (element, left, top) => {
    element.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  function hide() {
    if (!active) return;
    active = false;
    document.documentElement.classList.remove("has-custom-cursor");
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function trail(time) {
    const follow = 1 - Math.exp(-(time - lastFrame) / 55);
    lastFrame = time;
    ringX += (x - ringX) * follow;
    ringY += (y - ringY) * follow;

    if (Math.hypot(x - ringX, y - ringY) < 0.5) {
      ringX = x;
      ringY = y;
      frame = 0;
    } else {
      frame = requestAnimationFrame(trail);
    }
    position(ring, ringX, ringY);
  }

  window.addEventListener("pointermove", (event) => {
    const target = event.target;
    if (
      !mouseCursor.matches || event.pointerType !== "mouse" ||
      !(target instanceof Element) || target.closest(nativeTargets) || target.isContentEditable
    ) {
      hide();
      return;
    }

    x = event.clientX;
    y = event.clientY;
    position(dot, x, y);
    layer.classList.toggle("is-hovering", Boolean(target.closest(hoverTargets)));

    if (!active) {
      active = true;
      ringX = x;
      ringY = y;
      position(ring, x, y);
      document.documentElement.classList.add("has-custom-cursor");
    } else if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(trail);
    }
  }, { passive: true });

  window.addEventListener("pointerout", (event) => {
    if (!event.relatedTarget) hide();
  });
  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") hide();
  }, { passive: true });
  window.addEventListener("blur", hide);
  window.addEventListener("keydown", hide);
  document.addEventListener("visibilitychange", hide);
  mouseCursor.addEventListener("change", hide);
})();
