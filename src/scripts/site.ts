// Behaviour of buttons and links, as specified in website-buttons.md.
// Everything here is an enhancement: without JavaScript the links still work.
import { getPlatform, storeUrl } from './platform';

const platform = getPlatform();
document.documentElement.dataset.platform = platform;

const smooth: ScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

// "Get started free" and "Download free": on phones straight to the store,
// on desktop to #get-started.
const store = storeUrl(platform);
if (store) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-get-started]')) {
    link.href = store;
  }
}

// Store badges: new tab on desktop; same tab on phones, which opens the store app.
if (platform !== 'desktop') {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-store-link]')) {
    link.removeAttribute('target');
  }
}

// Mobile menu: also closes with the back button; menu links close it, then scroll.
const menu = document.getElementById('mobile-menu');
let menuInHistory = false;

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: smooth });
  history.replaceState(history.state, '', `#${id}`);
}

if (menu) {
  menu.addEventListener('toggle', (event) => {
    if ((event as ToggleEvent).newState === 'open') {
      history.pushState({ menu: true }, '');
      menuInHistory = true;
    } else if (menuInHistory) {
      menuInHistory = false;
      history.back();
    }
  });

  window.addEventListener('popstate', () => {
    if (menu.matches(':popover-open')) {
      menuInHistory = false;
      menu.hidePopover();
    }
  });

  for (const link of menu.querySelectorAll<HTMLAnchorElement>('a[data-menu-link]')) {
    link.addEventListener('click', (event) => {
      const url = new URL(link.href, location.href);
      const sameSection = url.pathname === location.pathname && url.hash.length > 1;
      if (!sameSection) return; // a store link or another page: let the browser go
      event.preventDefault();
      const id = url.hash.slice(1);
      if (menuInHistory) {
        // Wait until history.back() from closing the menu has landed.
        window.addEventListener('popstate', () => scrollToSection(id), { once: true });
        menu.hidePopover();
      } else {
        menu.hidePopover();
        scrollToSection(id);
      }
    });
  }
}

const isHome = location.pathname === '/' || location.pathname === '/index.html';

// Header nav: mark the link of the section that crosses a line at 35% of the
// viewport height. Between nav sections (e.g. "More features") none is marked.
if (isHome && 'IntersectionObserver' in window) {
  const links = new Map<Element, HTMLAnchorElement>();
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-nav-link]')) {
    const section = document.getElementById(new URL(link.href).hash.slice(1));
    if (section) links.set(section, link);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target);
        if (entry.isIntersecting) link?.setAttribute('aria-current', 'true');
        else link?.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-35% 0px -64% 0px' },
  );
  for (const section of links.keys()) observer.observe(section);
}

// Logo: on the home page, scroll to the top instead of reloading.
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-home-link]')) {
  link.addEventListener('click', (event) => {
    if (!isHome) return;
    event.preventDefault();
    const scrollTop = () => {
      window.scrollTo({ top: 0, behavior: smooth });
      history.replaceState(history.state, '', '/');
    };
    if (menu?.matches(':popover-open') && menuInHistory) {
      window.addEventListener('popstate', scrollTop, { once: true });
      menu.hidePopover();
    } else {
      menu?.hidePopover?.();
      scrollTop();
    }
  });
}
