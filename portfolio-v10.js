import { initMotion } from './motion-v10.js?v=10.7';

const main = document.querySelector('#main');
const viewer = document.querySelector('#art-viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerVideo = document.querySelector('#viewer-video');
const stage = document.querySelector('.viewer-stage');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const desktopMenu = matchMedia('(min-width: 480px)');
const desktopCase = matchMedia('(min-width: 768px)');
let motion;
let routeCleanup = [];
let navigating = false;
let queuedNavigation;
let displayedRoute;
let gallery = [];
let galleryIndex = 0;
let previousFocus;
let viewerBackPending = false;
let toastTimer;
let userMotionOff = false;

try {
  userMotionOff = localStorage.getItem('sk-motion') === 'off';
} catch {
  // The setting still applies to the current page when storage is unavailable.
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function routeKey(url) {
  return url.pathname + url.search;
}

function legacyDestination(url) {
  if (url.pathname !== '/work/') return url;
  const group = url.searchParams.get('filter');
  if (!group) return url;
  if (group === 'experience') return new URL('/about/#experience', url);
  if (group === 'poster' && url.searchParams.has('category')) {
    return new URL('/posters/?category=' + encodeURIComponent(url.searchParams.get('category')), url);
  }
  if (['brand', 'campaign', 'ip', 'poster'].includes(group)) {
    return new URL('/work/#work-' + group, url);
  }
  return url;
}

function anchorTarget(hash) {
  if (!hash) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function focusTarget(target) {
  if (!target) return;
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
    target.tabIndex = -1;
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  target.focus({ preventScroll: true });
}

function positionPage(url, saved = null, focus = true) {
  const banner = saved?.id ? document.getElementById(saved.id)
    : saved?.project ? main.querySelector('[data-project-banner="' + CSS.escape(saved.project) + '"]') : null;
  const anchor = anchorTarget(url.hash);
  if (saved) {
    const top = banner ? scrollY + banner.getBoundingClientRect().top - saved.offset : saved.y;
    window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'instant' });
  } else if (anchor) {
    anchor.scrollIntoView({ behavior: 'instant' });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  if (focus) focusTarget(banner?.querySelector('a[href]') ?? (banner?.matches('a[href]') ? banner : null) ?? anchor ?? main);
}

function savePosition(trigger) {
  const banner = trigger?.closest('[data-project-banner]');
  const saved = {
    y: scrollY,
    id: banner?.id || null,
    project: banner?.dataset.projectBanner || null,
    offset: banner?.getBoundingClientRect().top || 0,
  };
  history.replaceState({ ...history.state, skPosition: saved }, '');
  return saved;
}

function caseOrigin(trigger, destination) {
  if (!/^\/work\/(?!pending\/)[\w-]+\/$/.test(destination.pathname)) return null;
  const current = new URL(location.href);
  const banner = trigger.closest('[data-project-banner]');
  const fromList = Boolean(banner || main.querySelector('[data-work-grid]'));
  if (!fromList) return history.state?.skCaseOrigin ?? null;
  return { path: current.pathname + current.search + current.hash, position: savePosition(trigger) };
}

function onRoute(node, event, handler, options) {
  node.addEventListener(event, handler, options);
  routeCleanup.push(() => node.removeEventListener(event, handler, options));
}

function showToast(message) {
  const toast = document.querySelector('.global-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}

function setMenu(open, restore = false) {
  const toggle = document.querySelector('[data-menu-toggle]');
  document.body.classList.toggle('menu-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  document.querySelector('.mobile-menu')?.setAttribute('aria-hidden', String(!open));
  if (open) focusTarget(document.querySelector('.mobile-menu a'));
  if (restore) {
    const fallback = document.querySelector('.site-header a');
    focusTarget(toggle?.getClientRects().length ? toggle : fallback);
  }
}

desktopMenu.addEventListener('change', event => {
  if (event.matches && document.body.classList.contains('menu-open')) setMenu(false, true);
});

function applyFilter(filter, poster = 'all', updateURL = false) {
  const grid = main.querySelector('[data-work-grid]');
  if (!grid) return;
  grid.dataset.motionFilter = filter + ':' + poster;
  document.querySelectorAll('[data-filter]').forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const posterFilters = main.querySelector('.poster-filters');
  if (posterFilters) posterFilters.hidden = filter !== 'poster';
  document.querySelectorAll('[data-poster-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.posterFilter === poster));
  });
  let count = 0;
  let pending = 0;
  grid.querySelectorAll('[data-work-card]').forEach(card => {
    const matches = filter === 'all' ? card.dataset.showAll === 'true' : card.dataset.category === filter;
    const submatches = filter !== 'poster' || poster === 'all'
      || (poster === 'selected' ? card.hasAttribute('data-poster-selected') : card.dataset.posterCategory === poster);
    card.hidden = !(matches && submatches);
    if (!card.hidden) {
      count += 1;
      if (card.classList.contains('pending-card')) pending += 1;
    }
  });
  const labels = { all: '全部作品', brand: '品牌', poster: '海报与动效', campaign: '活动', ip: '个人 IP', experience: '项目经历' };
  const summary = [labels[filter] || '作品', String(count).padStart(2, '0') + ' 项'].join(' / ');
  const status = main.querySelector('.work-count');
  if (status) status.textContent = summary + (pending ? ' · ' + pending + ' 项待补充' : '');
  if (updateURL) {
    const url = new URL(location.href);
    if (filter === grid.dataset.initialFilter) url.searchParams.delete('filter');
    else url.searchParams.set('filter', filter);
    if (filter === 'poster' && poster !== (grid.dataset.initialPoster || 'all')) url.searchParams.set('category', poster);
    else url.searchParams.delete('category');
    history.replaceState(history.state, '', url);
    displayedRoute = routeKey(url);
  }
  motion?.refresh();
}

function isReduced() {
  return reduced.matches || userMotionOff;
}

function syncMotionToggle() {
  document.body.classList.toggle('reduce-motion', isReduced());
  document.querySelectorAll('[data-motion-toggle]').forEach(button => {
    button.setAttribute('aria-pressed', String(isReduced()));
    button.disabled = reduced.matches;
    button.textContent = reduced.matches ? '动态效果：系统已减少' : '动态效果：' + (userMotionOff ? '关' : '开');
  });
}

function initCaseSlides() {
  const steps = [...main.querySelectorAll('[data-case-step]')];
  const slides = [...main.querySelectorAll('[data-case-slide]')];
  if (!steps.length || !slides.length) return;
  let activeIndex;
  function update() {
    let index = 0;
    if (desktopCase.matches) {
      const center = innerHeight * .48;
      let nearest = Infinity;
      steps.forEach(step => {
        const bounds = step.getBoundingClientRect();
        const distance = Math.abs((bounds.top + bounds.bottom) / 2 - center);
        if (distance < nearest) {
          nearest = distance;
          index = Number(step.dataset.caseStep);
        }
      });
    }
    if (activeIndex === index) return;
    activeIndex = index;
    slides.forEach(slide => {
      const active = Number(slide.dataset.caseSlide) === index;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
  }
  onRoute(window, 'scroll', update, { passive: true });
  onRoute(window, 'resize', update, { passive: true });
  update();
}

function cleanupPage() {
  motion?.destroy();
  motion = null;
  routeCleanup.forEach(cleanup => cleanup());
  routeCleanup = [];
  main.querySelectorAll('video').forEach(video => video.pause());
}

function initPage() {
  displayedRoute = routeKey(new URL(location.href));
  syncMotionToggle();
  const wall = main.querySelector('.poster-wall');
  if (wall && typeof ResizeObserver !== 'undefined') {
    wall.classList.add('measured');
    const tiles = [...wall.children];
    const rowHeight = parseFloat(getComputedStyle(wall).gridAutoRows);
    const sizeTiles = items => {
      const spans = items.map(tile => Math.ceil(tile.getBoundingClientRect().height / rowHeight));
      items.forEach((tile, i) => { tile.style.gridRowEnd = 'span ' + spans[i]; });
    };
    sizeTiles(tiles);
    const observer = new ResizeObserver(entries => sizeTiles(entries.map(entry => entry.target)));
    tiles.forEach(tile => observer.observe(tile));
    routeCleanup.push(() => observer.disconnect());
  }
  const grid = main.querySelector('[data-work-grid]');
  if (grid) {
    const query = new URL(location.href).searchParams;
    const allowed = ['all', 'brand', 'poster', 'campaign', 'ip', 'experience'];
    let filter = query.get('filter') || grid.dataset.initialFilter;
    if (!allowed.includes(filter)) filter = grid.dataset.initialFilter;
    const defaultCategory = grid.dataset.initialPoster || 'all';
    let category = query.get('category') || defaultCategory;
    if (category === 'three-d') category = '3d';
    if (!['all', 'selected', 'illustration', '3d', 'creative', 'operations'].includes(category)) category = defaultCategory;
    applyFilter(filter, category);
  }
  motion = initMotion(main, { motionDisabled: () => userMotionOff });
  const footprint = main.querySelector('[data-footprint-playground]');
  if (footprint) {
    import('./footprint-playground.js').then(({ initFootprintPlayground }) => {
      if (!footprint.isConnected) return;
      const cleanup = initFootprintPlayground(footprint);
      if (cleanup) routeCleanup.push(cleanup);
    }).catch(() => {
      if (footprint.isConnected) showToast('拼贴工具暂时无法加载，刷新后重试');
    });
  }
  initCaseSlides();
  const header = document.querySelector('.site-header');
  const compactHeader = header?.classList.contains('case-header') && main.dataset.projectId && main.dataset.projectGroup !== 'poster';
  if (compactHeader) {
    // A label below the image activates the existing button without a second tab stop.
    main.querySelectorAll('figure > button[data-zoom] + figcaption').forEach((caption, index) => {
      const button = caption.previousElementSibling;
      button.id ||= 'case-art-' + index;
      const mark = document.createElement('label');
      mark.htmlFor = button.id;
      mark.className = 'case-zoom-cue';
      mark.setAttribute('aria-hidden', 'true');
      mark.title = '查看大图';
      mark.textContent = '↗';
      caption.append(mark);
    });
  }
  const darks = [...main.querySelectorAll('[data-theme="dark"]')];
  let lastY = scrollY;
  let pendingFrame = 0;
  const updateTheme = () => {
    pendingFrame = 0;
    if (compactHeader) {
      const y = Math.max(0, Math.min(scrollY, document.documentElement.scrollHeight - innerHeight));
      header.classList.toggle('is-scrolled', y > 0);
      if (desktopCase.matches || y < 56) {
        header.classList.remove('is-retracted');
        lastY = y;
      } else if (Math.abs(y - lastY) >= 8) {
        header.classList.toggle('is-retracted', y > lastY);
        lastY = y;
      }
    }
    header?.classList.toggle('on-dark', darks.some(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.top <= 45 && bounds.bottom > 45;
    }));
  };
  onRoute(window, 'scroll', () => {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(updateTheme);
  }, { passive: true });
  onRoute(window, 'resize', updateTheme, { passive: true });
  routeCleanup.push(() => cancelAnimationFrame(pendingFrame));
  updateTheme();
  const experiment = main.querySelector('[data-practice-experiment]');
  if (experiment) {
    import('./practice-experiments.js').then(({ initPracticeExperiment }) => {
      if (!experiment.isConnected) return;
      routeCleanup.push(initPracticeExperiment(experiment, { motionDisabled: () => userMotionOff }));
    }).catch(() => {
      if (experiment.isConnected) showToast('视觉实验互动暂时无法加载，刷新后重试');
    });
  }
}

let viewerStatus = document.querySelector('#viewer-announcement');
if (!viewerStatus) {
  viewerStatus = document.createElement('span');
  viewerStatus.className = 'interaction-sr-only';
  viewerStatus.setAttribute('role', 'status');
  viewer.append(viewerStatus);
}
viewerStatus.setAttribute('aria-atomic', 'true');

function showGalleryImage(index) {
  if (!gallery.length) return;
  galleryIndex = (index + gallery.length) % gallery.length;
  const item = gallery[galleryIndex];
  const entry = history.state?.skViewer;
  if (entry && entry.index !== galleryIndex) {
    history.replaceState({ ...history.state, skViewer: { ...entry, index: galleryIndex } }, '');
  }
  viewerVideo.pause();
  viewerVideo.hidden = !item.video;
  viewerImage.hidden = Boolean(item.video);
  if (item.video) {
    viewerVideo.src = item.video;
    viewerVideo.poster = item.src;
    viewerVideo.setAttribute('aria-label', item.title);
    if (viewer.classList.contains('is-film')) {
      // Keep native controls available if the browser requires another tap.
      viewerVideo.play().catch(() => {});
    }
  } else {
    viewerVideo.removeAttribute('src');
    viewerVideo.load();
    viewerImage.src = item.src;
    viewerImage.alt = item.title;
  }
  document.querySelector('#viewer-title').textContent = item.title;
  document.querySelector('#viewer-count').textContent = [(galleryIndex + 1), gallery.length].map(value => String(value).padStart(2, '0')).join(' / ');
  viewerStatus.textContent = item.title + '，第 ' + (galleryIndex + 1) + ' 项，共 ' + gallery.length + ' 项';
  stage.scrollTo(0, 0);
  const fit = document.querySelector('[data-viewer-fit]');
  if (item.video && document.activeElement === fit) focusTarget(viewerVideo);
  fit.hidden = Boolean(item.video);
}

function setFilmMode(enabled) {
  viewer.classList.toggle('is-film', enabled);
  viewer.querySelector('[data-viewer-prev]').setAttribute('aria-label', enabled ? '上一部短片' : '上一张');
  viewer.querySelector('[data-viewer-next]').setAttribute('aria-label', enabled ? '下一部短片' : '下一张');
  viewer.querySelector('[data-viewer-close]').setAttribute('aria-label', enabled ? '关闭短片' : '关闭大图');
}

function openGallery(trigger, restored = null) {
  if (viewer.open) return;
  previousFocus = trigger;
  const group = trigger.dataset.gallery;
  const unique = new Map();
  document.querySelectorAll('[data-zoom]').forEach(button => {
    const responsive = button.closest('[data-gallery-responsive]');
    if (button.dataset.gallery !== group || button.closest('[hidden]') || (responsive && !responsive.getClientRects().length)) return;
    const src = button.dataset.zoom;
    const video = button.dataset.video || '';
    const key = video || src;
    if (!unique.has(key)) unique.set(key, { src, video, title: button.dataset.title || button.querySelector('img')?.alt || '作品选录' });
  });
  gallery = [...unique.values()];
  const selected = trigger.dataset.video || trigger.dataset.zoom;
  const index = gallery.findIndex(item => (item.video || item.src) === selected);
  if (!gallery.length) return;
  // One history entry per overlay. Changing slides never lengthens the back path.
  if (!restored && main.dataset.projectId && main.dataset.projectGroup !== 'poster') {
    savePosition();
    history.pushState({ ...history.state, skViewer: { group, selected, index } }, '');
  }
  stage.classList.remove('is-native');
  const fit = document.querySelector('[data-viewer-fit]');
  fit.textContent = '原始尺寸';
  fit.setAttribute('aria-pressed', 'false');
  viewer.classList.toggle('is-longform', group === 'hunt-full');
  viewer.classList.toggle('single-study', gallery.length === 1 && Boolean(trigger.closest('.folio-study')));
  if (group === 'ai-films' || group === 'hunt-motion') setFilmMode(true);
  viewer.showModal();
  document.body.classList.add('viewer-open');
  showGalleryImage(restored?.index < gallery.length ? restored.index : Math.max(index, 0));
  document.querySelector('[data-viewer-close]').focus();
}

function closeViewer() {
  if (!viewer.open || viewerBackPending) return;
  if (history.state?.skViewer) {
    viewerBackPending = true;
    history.back();
  } else {
    viewer.close();
  }
}

function restoreViewer(entry) {
  const trigger = [...main.querySelectorAll('[data-zoom]')].find(button =>
    button.dataset.gallery === entry.group &&
    (button.dataset.video || button.dataset.zoom) === entry.selected &&
    !button.closest('[hidden]') && (button.closest('[data-gallery-responsive]')?.getClientRects().length ?? 1)
  );
  if (!trigger) return;
  for (let parent = trigger.closest('details'); parent; parent = parent.parentElement?.closest('details')) {
    parent.open = true;
  }
  openGallery(trigger, entry);
}

viewer.addEventListener('cancel', event => {
  if (!history.state?.skViewer) return;
  event.preventDefault();
  closeViewer();
});

viewer.addEventListener('close', () => {
  if (viewer.open) return;
  viewerVideo.pause();
  if (viewer.classList.contains('is-film')) {
    viewerVideo.removeAttribute('src');
    viewerVideo.removeAttribute('poster');
    viewerVideo.load();
    setFilmMode(false);
  }
  document.body.classList.remove('viewer-open');
  focusTarget(previousFocus?.isConnected ? previousFocus : null);
});

viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeViewer();
});

viewer.addEventListener('keydown', event => {
  if (viewerVideo.contains(event.target) || document.activeElement === viewerVideo) return;
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showGalleryImage(galleryIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});

async function prepareStyles(parsed, destination) {
  const selector = 'link[data-case-style], link[data-route-style]';
  const incoming = [...parsed.head.querySelectorAll(selector)];
  const existing = [...document.head.querySelectorAll(selector)];
  const loadStyle = source => {
    const href = new URL(source.getAttribute('href'), destination).href;
    if (existing.some(link => link.href === href)) return Promise.resolve();
    const link = document.importNode(source, false);
    link.href = href;
    return new Promise((resolve, reject) => {
      const fail = () => {
        clearTimeout(timer);
        link.remove();
        reject(new Error('route stylesheet'));
      };
      const timer = setTimeout(fail, 4000);
      link.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
      link.addEventListener('error', fail, { once: true });
      document.head.append(link);
    });
  };
  await Promise.all(incoming.map(loadStyle));
  const expected = new Set(incoming.map(link => new URL(link.getAttribute('href'), destination).href));
  return () => existing.forEach(link => { if (!expected.has(link.href)) link.remove(); });
}

function replaceMetadata(parsed) {
  const selector = 'link[rel="canonical"],meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"]';
  document.head.querySelectorAll(selector).forEach(element => element.remove());
  parsed.head.querySelectorAll(selector).forEach(element => document.head.append(document.importNode(element, true)));
}

function animatePath(path, vars) {
  return new Promise(resolve => window.gsap.to(path, { ...vars, onComplete: resolve }));
}

async function navigate(url, { push = true, restore = null, caseReturn = null } = {}) {
  if (navigating) {
    if (!push) queuedNavigation = { url, restore };
    return;
  }
  const rawDestination = new URL(url, location.href);
  const destination = legacyDestination(rawDestination);
  if (destination.origin !== location.origin) {
    location.href = destination.href;
    return;
  }
  if (!push && rawDestination.href !== destination.href) history.replaceState(history.state, '', destination.href);
  if (routeKey(destination) === displayedRoute) {
    setMenu(false);
    if (viewer.open) viewer.close();
    if (push && destination.href !== location.href) history.pushState({ skPosition: restore }, '', destination.href);
    positionPage(destination, restore);
    return;
  }
  navigating = true;
  setMenu(false);
  if (viewer.open) viewer.close();
  const overlay = document.querySelector('.page-transition');
  const path = overlay?.querySelector('path');
  const animate = Boolean(path && window.gsap && !isReduced());
  let fallback = false;
  try {
    // Leave the existing page readable while awaiting the document and styles.
    const response = await fetch(destination.href, { credentials: 'same-origin', signal: AbortSignal.timeout(4500) });
    if (!response.ok) throw new Error('route');
    const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
    const nextMain = parsed.querySelector('main#main');
    const nextHeader = parsed.querySelector('.site-header');
    if (!nextMain || !nextHeader) throw new Error('route');
    const finalizeStyles = await prepareStyles(parsed, destination);
    if (queuedNavigation) return;

    document.body.setAttribute('aria-busy', 'true');
    if (animate) {
      const length = path.getTotalLength();
      overlay.style.visibility = 'visible';
      window.gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, strokeWidth: 14 });
      await animatePath(path, { strokeDashoffset: 0, strokeWidth: 1500, duration: .24, ease: 'power3.inOut' });
    }
    if (queuedNavigation) return;

    cleanupPage();
    document.querySelector('.site-header').replaceWith(nextHeader);
    main.innerHTML = nextMain.innerHTML;
    for (const key of ['route', 'projectId', 'projectGroup']) {
      if (nextMain.dataset[key] === undefined) delete main.dataset[key];
      else main.dataset[key] = nextMain.dataset[key];
    }
    document.title = parsed.title;
    document.body.dataset.page = nextMain.dataset.route;
    for (const key of ['projectId', 'projectGroup']) {
      if (parsed.body.dataset[key] === undefined) delete document.body.dataset[key];
      else document.body.dataset[key] = parsed.body.dataset[key];
    }
    document.body.classList.toggle('is-case', parsed.body.classList.contains('is-case'));
    finalizeStyles();
    replaceMetadata(parsed);
    if (push) history.pushState({ skCaseOrigin: caseReturn, skPosition: restore }, '', destination.href);
    initPage();
    positionPage(destination, restore);
    if (animate) {
      await animatePath(path, { strokeDashoffset: -path.getTotalLength(), strokeWidth: 14, duration: .28, ease: 'power3.inOut' });
    }
  } catch {
    if (!queuedNavigation) {
      fallback = true;
      location.assign(destination.href);
    }
  } finally {
    if (overlay) overlay.style.visibility = 'hidden';
    navigating = false;
    document.body.removeAttribute('aria-busy');
    const next = queuedNavigation;
    queuedNavigation = null;
    if (next && !fallback) void navigate(next.url, { push: false, restore: next.restore });
  }
}

document.addEventListener('click', async event => {
  const target = event.target.closest('a,button');
  if (!target) return;
  if (target.matches('[data-menu-toggle]')) { setMenu(target.getAttribute('aria-expanded') !== 'true', target.getAttribute('aria-expanded') === 'true'); return; }
  if (target.matches('[data-filter]')) { applyFilter(target.dataset.filter, 'all', true); return; }
  if (target.matches('[data-poster-filter]')) { applyFilter('poster', target.dataset.posterFilter, true); return; }
  if (target.matches('[data-zoom]')) {
    if (target.matches('a') && (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    openGallery(target);
    return;
  }
  if (target.matches('[data-viewer-close]')) { closeViewer(); return; }
  if (target.matches('[data-viewer-prev]')) { showGalleryImage(galleryIndex - 1); return; }
  if (target.matches('[data-viewer-next]')) { showGalleryImage(galleryIndex + 1); return; }
  if (target.matches('[data-viewer-fit]')) {
    const native = stage.classList.toggle('is-native');
    target.setAttribute('aria-pressed', String(native));
    target.textContent = native ? '适应屏幕' : '原始尺寸';
    return;
  }
  if (target.matches('[data-copy]')) {
    try {
      await navigator.clipboard.writeText(target.dataset.copy);
      showToast(target.dataset.copy.includes('@') ? '邮箱已复制' : '电话号码已复制');
    } catch { showToast('请选中联系方式复制'); }
    return;
  }
  if (target.matches('[data-motion-toggle]')) {
    userMotionOff = !userMotionOff;
    try { localStorage.setItem('sk-motion', userMotionOff ? 'off' : 'on'); } catch { /* Tab-local preference already set. */ }
    syncMotionToggle();
    motion?.refresh();
    return;
  }
  if (target.matches('[data-scroll-top]')) {
    window.scrollTo({ top: 0, behavior: isReduced() ? 'instant' : 'smooth' });
    return;
  }
  if (!target.matches('a') || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || target.target === '_blank' || target.hasAttribute('download') || target.hasAttribute('data-native-navigation')) return;
  const href = target.getAttribute('href');
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;
  const url = legacyDestination(new URL(target.href, location.href));
  if (url.origin !== location.origin) return;

  if (target.matches('.back-link,[data-case-return]') && document.body.classList.contains('is-case')) {
    event.preventDefault();
    const origin = history.state?.skCaseOrigin;
    savePosition();
    if (origin) {
      void navigate(new URL(origin.path, location.href), { restore: origin.position });
    } else {
      void navigate(url);
    }
    return;
  }
  const current = new URL(location.href);
  if (routeKey(url) === routeKey(current)) {
    if (url.hash) {
      const anchor = anchorTarget(url.hash);
      if (!anchor) return;
      event.preventDefault();
      setMenu(false);
      if (url.href !== current.href) {
        savePosition();
        history.pushState({ skCaseOrigin: history.state?.skCaseOrigin }, '', url);
      }
      focusTarget(anchor);
      anchor.scrollIntoView({ behavior: isReduced() ? 'instant' : 'smooth' });
    } else {
      event.preventDefault();
      setMenu(false);
      window.scrollTo({ top: 0, behavior: isReduced() ? 'instant' : 'smooth' });
      focusTarget(main);
    }
    return;
  }
  event.preventDefault();
  if (navigating) return;
  const origin = caseOrigin(target, url);
  if (!target.closest('[data-project-banner]') || !origin) savePosition(target);
  void navigate(url, { caseReturn: origin });
});

document.addEventListener('keydown', event => {
  if (!document.body.classList.contains('menu-open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setMenu(false, true);
  }
  if (event.key !== 'Tab') return;
  const items = [document.querySelector('[data-menu-toggle]'), ...document.querySelectorAll('.mobile-menu a')].filter(Boolean);
  const first = items[0];
  const last = items.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener('popstate', event => {
  viewerBackPending = false;
  if (routeKey(new URL(location.href)) === displayedRoute && !navigating) {
    if (viewer.open && !event.state?.skViewer) {
      viewer.close();
      return;
    }
    if (event.state?.skViewer) {
      restoreViewer(event.state.skViewer);
      return;
    }
  }
  void navigate(location.href, { push: false, restore: event.state?.skPosition ?? null });
});
reduced.addEventListener('change', () => { syncMotionToggle(); motion?.refresh(); });
window.addEventListener('storage', event => {
  if (event.key === 'sk-motion' || event.key === null) {
    userMotionOff = event.newValue === 'off';
    syncMotionToggle();
    motion?.refresh();
  }
});
window.addEventListener('pageshow', event => { if (event.persisted) motion?.refresh(); });

const initialUrl = new URL(location.href);
const initialDestination = legacyDestination(initialUrl);
if (routeKey(initialUrl) !== routeKey(initialDestination) && initialDestination.pathname !== '/work/') {
  location.replace(initialDestination.href);
} else {
  if (initialUrl.href !== initialDestination.href) history.replaceState(history.state, '', initialDestination.href);
  initPage();
  if (initialDestination.hash || history.state?.skPosition) {
    requestAnimationFrame(() => {
      if (history.state?.skViewer) restoreViewer(history.state.skViewer);
      positionPage(initialDestination, history.state?.skPosition, false);
    });
  }
}
