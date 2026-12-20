(() => {
  'use strict';

  const MENU_CONFIG = {
    toggleSelector: '.menu-toggle',
    drawerSelector: '#side-drawer',
    closeSelector: '.drawer-close',
    backdropSelector: '[data-nav-backdrop]',
    openClass: 'is-open',
    lockScrollClass: 'menu-open',
    desktopBreakpoint: '(min-width: 64rem)',
    labels: {
      open: 'Open menu',
      close: 'Close menu',
    },
  };

  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  const toggleBtn = document.querySelector(MENU_CONFIG.toggleSelector);
  const drawer = document.querySelector(MENU_CONFIG.drawerSelector);

  if (!toggleBtn || !drawer) {
    return;
  }

  const closeBtn = drawer.querySelector(MENU_CONFIG.closeSelector);
  const backdrop = document.querySelector(MENU_CONFIG.backdropSelector);

  let lastFocusedElement = null;
  let isOpen = false;

  const getFocusableElements = () =>
    Array.from(drawer.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });

  const syncState = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-pressed', String(open));
    toggleBtn.setAttribute(
      'aria-label',
      open ? MENU_CONFIG.labels.close : MENU_CONFIG.labels.open
    );
    toggleBtn.setAttribute('aria-controls', drawer.id || 'side-drawer');

    drawer.hidden = !open;
    drawer.setAttribute('aria-hidden', String(!open));
    if ('inert' in drawer) {
      drawer.inert = !open;
    }

    if (backdrop) {
      backdrop.hidden = !open;
      backdrop.setAttribute('aria-hidden', String(!open));
    }
  };

  const setMenuOpen = (nextOpen, { restoreFocus = false } = {}) => {
    if (nextOpen === isOpen) {
      syncState(isOpen);
      return;
    }

    isOpen = nextOpen;

    if (isOpen) {
      lastFocusedElement =
        document.activeElement instanceof HTMLElement ? document.activeElement : toggleBtn;
    }

    syncState(isOpen);

    drawer.classList.toggle(MENU_CONFIG.openClass, isOpen);
    toggleBtn.classList.toggle(MENU_CONFIG.openClass, isOpen);
    document.body.classList.toggle(MENU_CONFIG.lockScrollClass, isOpen);

    if (backdrop) {
      backdrop.classList.toggle(MENU_CONFIG.openClass, isOpen);
    }

    if (isOpen) {
      const focusable = getFocusableElements();
      const firstTarget = closeBtn || focusable[0] || drawer;
      if (firstTarget instanceof HTMLElement) {
        requestAnimationFrame(() => firstTarget.focus({ preventScroll: true }));
      }
    } else if (restoreFocus) {
      const returnTarget =
        lastFocusedElement && document.contains(lastFocusedElement)
          ? lastFocusedElement
          : toggleBtn;
      requestAnimationFrame(() => returnTarget.focus({ preventScroll: true }));
      lastFocusedElement = null;
    }
  };

  syncState(false);

  toggleBtn.addEventListener('click', () => {
    setMenuOpen(!isOpen, { restoreFocus: isOpen });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      setMenuOpen(false, { restoreFocus: true });
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      setMenuOpen(false, { restoreFocus: true });
    });
  }

  drawer.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (link && isOpen) {
      setMenuOpen(false, { restoreFocus: false });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      setMenuOpen(false, { restoreFocus: true });
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const desktopQuery = window.matchMedia(MENU_CONFIG.desktopBreakpoint);
  const handleViewportChange = (event) => {
    if (event.matches && isOpen) {
      setMenuOpen(false, { restoreFocus: false });
    }
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleViewportChange);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleViewportChange);
  }
})();