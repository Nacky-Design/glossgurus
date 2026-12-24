import { imageFiles, servicePageHref, services } from './services.js';

export const desktopNavigation = matchMedia('(min-width: 1101px)');

export function initNavigation(openService, { serviceCategories } = {}) {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const menu = header.querySelector('.menu-button');
  const navServices = nav.querySelector('.nav-services');
  const servicesTrigger = nav.querySelector('.services-trigger');
  const servicesPanel = nav.querySelector('#service-links');
  const grid = servicesPanel.querySelector('.service-menu-grid');
  const directory = document.querySelector('.gg-service-links');
  servicesTrigger.querySelector('.service-count').textContent = '(' + services.size + ')';
  const menuLists = new Map();
  for (const { title, ids } of serviceCategories ?? []) {
    const group = document.createElement('li');
    const heading = document.createElement('strong');
    const links = document.createElement('ul');
    group.className = 'service-menu-category';
    heading.textContent = title;
    group.append(heading, links);
    grid.append(group);
    for (const id of ids) menuLists.set(id, links);
  }

  for (const [id, service] of services) {
    const page = servicePageHref(service);
    const href = page ?? ((openService ? '' : import.meta.env.BASE_URL) + '#services/' + id);

    const menuList = menuLists.get(id) ?? grid;
    for (const list of [menuList, directory]) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      if (!page && openService) link.dataset.serviceLink = id;
      if (id === document.body.dataset.service) link.setAttribute('aria-current', 'page');

      if (list === menuList) {
        link.className = 'service-menu-card';
        if (!serviceCategories) {
          const photo = new Image();
          photo.className = 'service-menu-photo';
          photo.loading = 'lazy';
          photo.fetchPriority = 'low';
          photo.src = imageFiles[id];
          photo.alt = '';
          photo.width = 320;
          photo.height = 180;
          link.append(photo);
        }

        const label = document.createElement('span');
        label.className = 'service-menu-label';
        label.textContent = service.title;
        const arrow = document.createElement('span');
        arrow.className = 'icon-diagonal';
        arrow.setAttribute('aria-hidden', 'true');
        label.append(arrow);
        link.append(label);
      } else {
        link.textContent = service.title;
      }
      row.append(link);
      list.append(row);
    }
  }

  function scrollPosition() {
    const root = document.documentElement;
    return Math.max(0, Math.min(window.scrollY, root.scrollHeight - root.clientHeight));
  }

  let pivot = scrollPosition();

  function showHeader() {
    header.removeAttribute('data-scroll-hidden');
    pivot = scrollPosition();
  }

  function onScroll() {
    const y = scrollPosition();
    if (document.querySelector('dialog[open]')) {
      pivot = y;
      return;
    }
    if (y <= 6 || !servicesPanel.hidden || nav.hasAttribute('data-open')) {
      showHeader();
    } else if (header.hasAttribute('data-scroll-hidden')) {
      pivot = Math.max(pivot, y);
      if (pivot - y >= 6) showHeader();
    } else {
      pivot = Math.min(pivot, y);
      if (y >= 24 && y - pivot >= 16 && !header.querySelector(':focus-visible')) {
        header.setAttribute('data-scroll-hidden', '');
        pivot = y;
      }
    }
  }

  function setServicesOpen(open) {
    if (open) showHeader();
    servicesPanel.hidden = !open;
    servicesTrigger.setAttribute('aria-expanded', String(open));
    if (open && desktopNavigation.matches) servicesPanel.scrollTop = 0;
  }

  function setMenu(open) {
    if (open) showHeader();
    setServicesOpen(false);
    nav.toggleAttribute('data-open', open);
    if (open) nav.scrollTop = 0;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  function closeOutside({ target }) {
    if (!servicesPanel.hidden && !navServices.contains(target)) setServicesOpen(false);
    if (nav.hasAttribute('data-open') && !header.contains(target)) setMenu(false);
  }

  function closeServicesAndFocus() {
    setServicesOpen(false);
    servicesTrigger.focus();
  }

  desktopNavigation.addEventListener('change', () => {
    setMenu(false);
    showHeader();
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', showHeader);
  header.addEventListener('focusin', showHeader);
  menu.addEventListener('click', () => setMenu(!nav.hasAttribute('data-open')));
  servicesTrigger.addEventListener('click', () => setServicesOpen(servicesPanel.hidden));
  servicesPanel.querySelector('.service-menu-close').addEventListener('click', closeServicesAndFocus);
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const needsFocus = nav.hasAttribute('data-open') || servicesPanel.contains(link);
    setMenu(false);
    if (needsFocus && !link.dataset.serviceLink && link.getAttribute('href').startsWith('#')) {
      const section = document.getElementById(link.hash.slice(1));
      const heading = section?.querySelector('h2');
      if (!heading) return;
      heading.tabIndex = -1;
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-service-link]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openService(link.dataset.serviceLink);
  });
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
    if (!servicesPanel.hidden) {
      event.preventDefault();
      closeServicesAndFocus();
    } else if (nav.hasAttribute('data-open')) {
      event.preventDefault();
      setMenu(false);
      menu.focus();
    }
  });

}
