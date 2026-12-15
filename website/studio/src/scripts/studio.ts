// Studio site behaviour: nav (scroll state, mobile menu, current section), Calendly popup, contact form, Matomo events.
// Same patterns as the freelance site (src/scripts/site.ts), without the travelling phone.
import { STUDIO } from '../data/studio';

type Paq = unknown[][];
function track(category: string, action: string, name?: string) {
  const paq = ((window as unknown as { _paq?: Paq })._paq ||= []);
  paq.push(name ? ['trackEvent', category, action, name] : ['trackEvent', category, action]);
}
const placeOf = (el: Element) => el.closest('section[id]')?.id || (el.closest('header') ? 'nav' : el.closest('footer') ? 'footer' : 'page');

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
}
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mobileMenu.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__links a[href^="#"]'));
const spy = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-current', a.hash === `#${en.target.id}`));
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
navLinks.forEach((a) => {
  const target = document.querySelector(a.hash);
  if (target) spy.observe(target);
});

/* ---------------- Reading depth & clicks ---------------- */
const seen = new Set<string>();
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      const id = (en.target as HTMLElement).dataset.section!;
      if (en.isIntersecting && !seen.has(id)) {
        seen.add(id);
        track('Lecture', 'Section vue', id);
      }
    }
  },
  { threshold: 0.3 },
);
document.querySelectorAll('section[data-section]').forEach((s) => sectionObserver.observe(s));
document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"], a[href^="tel:"]').forEach((a) =>
  a.addEventListener('click', () => track('Contact', a.href.startsWith('tel:') ? 'Clic téléphone' : 'Clic email', placeOf(a))),
);
document.querySelectorAll<HTMLAnchorElement>('a[href*="tiago.dicquemare-solution.fr"]').forEach((a) =>
  a.addEventListener('click', () => track('Navigation', 'Vers le site freelance', placeOf(a))),
);
document.querySelectorAll<HTMLAnchorElement>('a[href="#contact"]').forEach((a) =>
  a.addEventListener('click', () => track('CTA', 'Demander un devis', placeOf(a))),
);

/* ---------------- Calendly ---------------- */
type CalendlyApi = { initPopupWidget: (opts: { url: string }) => void };
let calendlyLoading: Promise<CalendlyApi> | null = null;

/** Loads Calendly only when someone actually wants to book (no third-party cookies before). */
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

const form = document.querySelector<HTMLFormElement>('[data-form]');

function calendlyUrl(): string {
  const url = new URL(STUDIO.calendly);
  if (form) {
    const name = (form.elements.namedItem('name') as HTMLInputElement | null)?.value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement | null)?.value.trim();
    if (name) url.searchParams.set('name', name);
    if (email) url.searchParams.set('email', email);
  }
  return url.toString();
}

document.querySelectorAll<HTMLElement>('[data-calendly]').forEach((el) =>
  el.addEventListener('click', (e) => {
    const me = e as MouseEvent;
    track('RDV', 'Clic Calendly', placeOf(el));
    if (me.metaKey || me.ctrlKey || me.shiftKey || me.button === 1) return;
    e.preventDefault();
    loadCalendly()
      .then((c) => c.initPopupWidget({ url: calendlyUrl() }))
      .catch(() => window.open(calendlyUrl(), '_blank', 'noopener'));
  }),
);
window.addEventListener('message', (e) => {
  if (e.origin === 'https://calendly.com' && (e.data as { event?: string })?.event === 'calendly.event_scheduled') track('RDV', 'Rendez-vous réservé');
});

/* ---------------- Contact form ---------------- */
const MSG = {
  missing: 'Merci de renseigner votre nom, un e-mail valide et un message.',
  short: 'Votre message est un peu court : dites-nous en un peu plus sur votre projet.',
  sending: 'Envoi en cours…',
  sent: 'Merci ! Votre demande est bien envoyée, nous vous répondons sous 24 h ouvrées.',
  fallback: 'L’envoi automatique n’a pas fonctionné : votre application mail va s’ouvrir avec votre demande pré-remplie.',
};

if (form) {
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

  const setStatus = (text: string, kind: 'error' | 'success' | '' = '') => {
    status.textContent = text;
    status.classList.toggle('is-error', kind === 'error');
    status.classList.toggle('is-success', kind === 'success');
  };

  const mailtoFallback = (data: FormData) => {
    const lines = [
      `Type de projet : ${data.get('type')}`,
      `Nom : ${data.get('name')}`,
      `E-mail : ${data.get('email')}`,
      data.get('company') ? `Entreprise : ${data.get('company')}` : '',
      '',
      String(data.get('message') || ''),
    ];
    const subject = `[Studio] Projet d'app — ${data.get('type')} — ${data.get('name')}`;
    window.location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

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
      setStatus(MSG.fallback, 'error');
      track('Formulaire', 'Échec envoi (repli mailto)');
      mailtoFallback(data);
    } finally {
      submitBtn.disabled = false;
    }
  });
}
