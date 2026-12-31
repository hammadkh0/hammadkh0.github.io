const reader = document.querySelector('[data-case-reader]');

if (reader) {
  const tabList = reader.querySelector('.case-tabs');
  const tabs = [...tabList.querySelectorAll('a')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));

  if (tabs.length && panels.every(Boolean)) {
    const stackedTabs = window.matchMedia('(max-width: 400px)');
    const updateOrientation = () => {
      tabList.setAttribute('aria-orientation', stackedTabs.matches ? 'vertical' : 'horizontal');
    };

    tabList.setAttribute('role', 'tablist');
    updateOrientation();
    stackedTabs.addEventListener('change', updateOrientation);

    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
    });

    const show = (active) => {
      tabs.forEach((tab, index) => {
        const selected = index === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
      });
    };

    const readHash = () => {
      const target = document.getElementById(location.hash.slice(1));
      const index = panels.findIndex((panel) => target && panel.contains(target));
      show(index < 0 ? 0 : index);
      return index < 0 ? null : target;
    };

    const activate = (tab) => {
      show(tabs.indexOf(tab));
      if (location.hash !== tab.hash) history.pushState(null, '', tab.hash);
    };

    readHash();
    window.addEventListener('hashchange', () => {
      const target = readHash();
      if (target && !panels.includes(target)) target.scrollIntoView();
    });

    tabList.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (!tab || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      activate(tab);
    });

    tabList.addEventListener('keydown', (event) => {
      const current = tabs.indexOf(event.target);
      if (current < 0) return;
      const last = tabs.length - 1;
      const vertical = stackedTabs.matches;
      const next = {
        [vertical ? 'ArrowUp' : 'ArrowLeft']: current === 0 ? last : current - 1,
        [vertical ? 'ArrowDown' : 'ArrowRight']: current === last ? 0 : current + 1,
        Home: 0,
        End: last,
      }[event.key];

      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        activate(tabs[current]);
      } else if (Number.isInteger(next)) {
        event.preventDefault();
        tabs[current].tabIndex = -1;
        tabs[next].tabIndex = 0;
        tabs[next].focus();
      }
    });
  }
}
