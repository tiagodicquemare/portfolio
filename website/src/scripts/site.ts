/**
 * Site interactions:
 *  - the travelling phone (desktop): one phone that moves between `.phone-slot` anchors,
 *    rotates/scales to match each slot and swaps its screen;
 *  - section-triggered playback (terminal + QA checks, screenshot carousel);
 *  - nav state, mobile menu, sticky mobile CTA, contact form (mailto).
 */

const root = document.documentElement;
const body = document.body;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 1101px)');

/* ---------------- Travelling phone ---------------- */
const page = document.querySelector<HTMLElement>('[data-page]')!;
const traveller = document.querySelector<HTMLElement>('[data-traveller]')!;
const travellerPhone = traveller.querySelector<HTMLElement>('.phone')!;
const slots = Array.from(document.querySelectorAll<HTMLElement>('.phone-slot'));

const terminal = document.querySelector<HTMLElement>('[data-terminal]');
let shotsTimer = 0;
let activeSlot: HTMLElement | null = null;
let moveTimer = 0;
let rafPending = false;

const travelEnabled = () => desktop.matches && !reduceMotion.matches;

function slotStyle(slot: HTMLElement) {
  const cs = getComputedStyle(slot);
  return {
    rot: cs.getPropertyValue('--rot').trim() || '0deg',
    scale: parseFloat(cs.getPropertyValue('--scale')) || 1,
  };
}

/** Pick the slot whose section contains the middle of the viewport (or the closest one). */
function pickSlot(): HTMLElement | null {
  const mid = window.innerHeight / 2;
  let best: HTMLElement | null = null;
  let bestDist = Infinity;
  for (const slot of slots) {
    const section = slot.closest<HTMLElement>('[data-section]');
    if (!section) continue;
    const r = section.getBoundingClientRect();
    const dist = mid < r.top ? r.top - mid : mid > r.bottom ? mid - r.bottom : 0;
    if (dist < bestDist) {
      bestDist = dist;
      best = slot;
    }
  }
  return best;
}

function place() {
  rafPending = false;
  if (!travelEnabled()) return;
  const slot = pickSlot();
  if (!slot) return;

  if (slot !== activeSlot) {
    activeSlot = slot;
    const section = slot.closest<HTMLElement>('[data-section]')!;
    body.dataset.active = section.dataset.section;
    travellerPhone.dataset.screen = slot.dataset.screen;
    // Animate the jump between slots, then follow the slot 1:1 (sticky slots keep moving).
    traveller.classList.add('is-moving');
    window.clearTimeout(moveTimer);
    moveTimer = window.setTimeout(() => traveller.classList.remove('is-moving'), 500);
    onSectionEnter(section.dataset.section!);
  }

  const pr = page.getBoundingClientRect();
  const sr = slot.getBoundingClientRect();
  const { rot, scale } = slotStyle(slot);
  const x = sr.left - pr.left + sr.width / 2 - 150;
  const y = sr.top - pr.top + sr.height / 2 - 310;
  traveller.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}) scale(${scale})`;
}

function requestPlace() {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(place);
  }
}

function setupTravel() {
  root.classList.toggle('js-travel', travelEnabled());
  activeSlot = null;
  if (travelEnabled()) {
    traveller.classList.remove('is-moving');
    place();
  } else {
    body.dataset.active = '1';
  }
}

window.addEventListener('scroll', requestPlace, { passive: true });
window.addEventListener('resize', requestPlace);
desktop.addEventListener('change', setupTravel);
reduceMotion.addEventListener('change', setupTravel);
new ResizeObserver(requestPlace).observe(page);
setupTravel();

/* ---------------- Analytics (Matomo, loaded in <head>) ---------------- */
function track(category: string, action: string, name?: string) {
  const w = window as unknown as { _paq?: unknown[][] };
  (w._paq ??= []).push(name ? ['trackEvent', category, action, name] : ['trackEvent', category, action]);
}
/** Where on the page a CTA was clicked: section id (top, services, ...) or the nav/sticky bar. */
function ctaPlace(el: Element): string {
  return el.closest('section[id]')?.id ?? (el.closest('header') ? 'nav' : el.closest('footer') ? 'footer' : 'sticky');
}
// How far visitors read: one event per section reached.
const seenSections = new Set<string>();
const sectionObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      const id = (en.target as HTMLElement).id;
      if (en.isIntersecting && !seenSections.has(id)) {
        seenSections.add(id);
        track('Section', 'Vue', id);
      }
    }),
  { threshold: 0.4 },
);
document.querySelectorAll('section[id][data-section]').forEach((s) => sectionObserver.observe(s));
document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"], a[href^="tel:"]').forEach((a) =>
  a.addEventListener('click', () => track('Contact', a.href.startsWith('tel:') ? 'Clic téléphone' : 'Clic email', ctaPlace(a))),
);
document.querySelectorAll<HTMLAnchorElement>('a[href*="linkedin.com"]').forEach((a) =>
  a.addEventListener('click', () => track('Contact', 'Clic LinkedIn', ctaPlace(a))),
);
// Calendly popup tells the page when a meeting is actually booked.
window.addEventListener('message', (e) => {
  if (e.origin === 'https://calendly.com' && (e.data as { event?: string })?.event === 'calendly.event_scheduled') {
    track('RDV', 'Rendez-vous réservé');
  }
});

/* ---------------- Projects carousel ---------------- */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((car) => {
  const rail = car.querySelector<HTMLElement>('[data-carousel-track]')!;
  const prev = car.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = car.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const step = () => (rail.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? rail.clientWidth;
  const update = () => {
    if (prev) prev.disabled = rail.scrollLeft <= 4;
    if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  };
  prev?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
  rail.querySelectorAll<HTMLAnchorElement>('a[href^="/realisations/"]').forEach((a) =>
    a.addEventListener('click', () => track('Réalisations', 'Voir plus', a.pathname.split('/')[2])),
  );
});

/* ---------------- Section playback ---------------- */
function onSectionEnter(section: string) {
  if (section === '3') {
    terminal?.classList.add('is-playing');
    travellerPhone.classList.add('qa-playing');
  }
}

/* Real app screenshots: every visible phone showing the 'work' screen cycles its captures. */
function cycleShots() {
  document.querySelectorAll<HTMLElement>('.phone[data-screen="work"] .screen--work').forEach((scr) => {
    const r = scr.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return;
    const shots = Array.from(scr.querySelectorAll<HTMLElement>('.shot'));
    const i = shots.findIndex((s) => s.classList.contains('is-on'));
    shots[i]?.classList.remove('is-on');
    shots[(i + 1) % shots.length]?.classList.add('is-on');
  });
}
shotsTimer = window.setInterval(cycleShots, 2800);
reduceMotion.addEventListener('change', () => {
  window.clearInterval(shotsTimer);
  if (!reduceMotion.matches) shotsTimer = window.setInterval(cycleShots, 2800);
});
if (reduceMotion.matches) window.clearInterval(shotsTimer);

/* ---------------- Nav ---------------- */
const nav = document.querySelector<HTMLElement>('[data-nav]')!;
const burger = document.querySelector<HTMLButtonElement>('[data-burger]')!;
const mobileMenu = document.getElementById('mobile-menu')!;
const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

function setMenu(open: boolean) {
  burger.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  nav.classList.toggle('is-scrolled', open || window.scrollY > 24);
}
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mobileMenu.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});

// Highlight the current section in the nav.
// Only in-page anchors (#section); links to other pages (e.g. /guides/) are skipped.
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__links a[href^="#"]'));
const spy = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.toggle('is-current', a.hash === `#${en.target.id}`));
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
navLinks.forEach((a) => {
  const target = document.querySelector(a.hash);
  if (target) spy.observe(target);
});

/* ---------------- Sticky mobile CTA ---------------- */
const sticky = document.querySelector<HTMLElement>('[data-sticky-cta]')!;
const heroEl = document.getElementById('top')!;
const contactEl = document.getElementById('contact')!;
let heroVisible = true;
let contactVisible = false;
const updateSticky = () => {
  const show = !heroVisible && !contactVisible;
  sticky.classList.toggle('is-visible', show);
  sticky.setAttribute('aria-hidden', String(!show));
  sticky.querySelector('a')!.tabIndex = show ? 0 : -1;
};
new IntersectionObserver(([e]) => {
  heroVisible = e.isIntersecting;
  updateSticky();
}).observe(heroEl);
new IntersectionObserver(([e]) => {
  contactVisible = e.isIntersecting;
  updateSticky();
}).observe(contactEl);

/* ---------------- Calendly (booking) ---------------- */
const CALENDLY_URL = 'https://calendly.com/tdicquemare/30min';
type CalendlyApi = { initPopupWidget: (opts: { url: string }) => void };
let calendlyLoading: Promise<CalendlyApi> | null = null;

/** Loads Calendly's widget only when someone actually wants to book (no third-party cookies before). */
function loadCalendly(): Promise<CalendlyApi> {
  const w = window as unknown as { Calendly?: CalendlyApi };
  if (w.Calendly) return Promise.resolve(w.Calendly);
  calendlyLoading ??= new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = 'https://assets.calendly.com/assets/external/widget.js';
    js.async = true;
    js.onload = () => (w.Calendly ? resolve(w.Calendly) : reject(new Error('Calendly unavailable')));
    js.onerror = () => reject(new Error('Calendly failed to load'));
    document.head.appendChild(js);
  });
  return calendlyLoading;
}

/** Calendly URL, pre-filled with what the visitor already typed in the contact form. */
function calendlyUrl(): string {
  const url = new URL(CALENDLY_URL);
  const f = document.querySelector<HTMLFormElement>('[data-form]');
  if (f) {
    const name = (f.elements.namedItem('name') as HTMLInputElement | null)?.value.trim();
    const email = (f.elements.namedItem('email') as HTMLInputElement | null)?.value.trim();
    if (name) url.searchParams.set('name', name);
    if (email) url.searchParams.set('email', email);
  }
  return url.toString();
}

document.querySelectorAll<HTMLElement>('[data-calendly]').forEach((el) =>
  el.addEventListener('click', (e) => {
    // Let modified clicks (new tab, etc.) behave like normal links.
    const me = e as MouseEvent;
    track('RDV', 'Clic Calendly', ctaPlace(el));
    if (me.metaKey || me.ctrlKey || me.shiftKey || me.button === 1) return;
    e.preventDefault();
    loadCalendly()
      .then((c) => c.initPopupWidget({ url: calendlyUrl() }))
      .catch(() => window.open(calendlyUrl(), '_blank', 'noopener'));
  }),
);

/* ---------------- Contact form ---------------- */
// Messages follow the page language (/ = French, /en/ = English).
const EN_PAGE = document.documentElement.lang === 'en';
const MSG = EN_PAGE
  ? { missing: 'Please enter your name, a valid email and a message.', short: 'Your message is a bit short: tell me a little more about your project.', sending: 'Sending…', sent: 'Thank you! Your request has been sent, I will get back to you quickly.', fallback: 'Automatic sending did not work: your email app will open with your request pre-filled.' }
  : { missing: 'Merci de renseigner votre nom, un email valide et un message.', short: 'Votre message est un peu court : dites-m’en un peu plus sur votre projet.', sending: 'Envoi en cours…', sent: 'Merci ! Votre demande est bien envoyée, je vous réponds rapidement.', fallback: 'L’envoi automatique n’a pas fonctionné : votre application mail va s’ouvrir avec votre demande pré-remplie.' };
const EMAIL = 'tdicquemare@gmail.com';
const form = document.querySelector<HTMLFormElement>('[data-form]')!;
const status = form.querySelector<HTMLElement>('[data-form-status]')!;
const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
const tsInput = form.querySelector<HTMLInputElement>('[data-form-ts]');
if (tsInput) tsInput.value = String(Date.now());

// Offer CTAs preselect the project type.
document.querySelectorAll<HTMLAnchorElement>('[data-project-type]').forEach((a) =>
  a.addEventListener('click', () => {
    const input = form.querySelector<HTMLInputElement>(`input[name="type"][value="${a.dataset.projectType}"]`);
    if (input) input.checked = true;
  }),
);

function setStatus(text: string, kind: 'error' | 'success' | '' = '') {
  status.textContent = text;
  status.classList.toggle('is-error', kind === 'error');
  status.classList.toggle('is-success', kind === 'success');
}

/** Last resort if the server can't send: open the visitor's mail app, pre-filled. */
function mailtoFallback(data: FormData) {
  const lines = [
    `Type de projet : ${data.get('type')}`,
    `Nom : ${data.get('name')}`,
    `Email : ${data.get('email')}`,
    data.get('company') ? `Entreprise / app : ${data.get('company')}` : '',
    '',
    String(data.get('message') || ''),
  ];
  const subject = `Projet d'app — ${data.get('type')} — ${data.get('name')}`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const message = String(data.get('message') || '').trim();
  if (!name || !email || !message || !form.querySelector<HTMLInputElement>('input[name="email"]')!.checkValidity()) {
    setStatus(MSG.missing, 'error');
    return;
  }
  if (message.length < 10) {
    setStatus(MSG.short, 'error');
    return;
  }

  submitBtn.disabled = true;
  setStatus(MSG.sending);
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (res.ok && json?.ok) {
      track('Formulaire', 'Envoyé', String(data.get('type') || 'non précisé'));
      form.reset();
      if (tsInput) tsInput.value = String(Date.now());
      setStatus(MSG.sent, 'success');
      return;
    }
    if (json?.error) {
      setStatus(json.error, 'error');
      return;
    }
    throw new Error('Unexpected response');
  } catch {
    // Server unreachable or not able to send (e.g. local preview without PHP).
    setStatus(MSG.fallback, 'error');
    track('Formulaire', 'Échec envoi (repli mailto)');
    mailtoFallback(data);
  } finally {
    submitBtn.disabled = false;
  }
});

/* ---------------- CV language ---------------- */
// English by default; French CV for visitors whose browser prefers French.
const primaryLang = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
const prefersFrench = primaryLang.startsWith('fr');
if (prefersFrench) {
  document.querySelectorAll<HTMLAnchorElement>('a[data-cv]').forEach((a) => {
    a.href = '/cv/Tiago_Dicquemare_CV_FR.pdf';
    a.hreflang = 'fr';
  });
}
