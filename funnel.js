/* =========================================================
   AI la lucru: shared funnel logic.
   Everything that talks to the outside world (email tool, payments,
   ANAF lookup, booking) is a STUB here: it only logs an event and
   stores data in this browser, so the flow can be clicked through.
   ========================================================= */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- One place for the facts the pages repeat ---------- */
  const COHORT = {
    name: 'Grupa din februarie',
    price: 2190, rate: 1095, rates: 2,
    seatsTotal: 20,
    seatsLeft: null,            // set to the real number once sales start; null hides the counter
    closeISO: '2027-01-31T23:59:00+02:00',
    closeLabel: 'duminică, 31 ianuarie, la 23:59',
    bonus: {                    // PROPOSAL awaiting the owners' OK: set enabled to false to hide it everywhere
      enabled: false,            // owners replaced the early-bird bonus with direct support from day one
      untilISO: '2027-01-17T23:59:00+02:00',
      untilLabel: 'duminică, 17 ianuarie',
      text: 'o sesiune individuală de 30 de minute cu unul dintre noi, despre proiectul tău final',
    },
    // Tuesday + Thursday, 19:00–20:30 Bucharest (EET, UTC+2 until 28 March 2027)
    sessions: ['2027-02-02', '2027-02-04', '2027-02-09', '2027-02-11', '2027-02-16', '2027-02-18', '2027-02-23', '2027-02-25', '2027-03-02', '2027-03-04'],
    claudePro: 'inclus în preț, 2 luni',
    refund: 'Ca persoană fizică, ai dreptul legal să te retragi în 14 zile de la înscriere, fără să spui de ce.',
  };

  const PROFS = {
    avocat: { label: 'Avocat', of: 'avocat', plural: 'avocați' },
    contabil: { label: 'Contabil', of: 'contabil', plural: 'contabili' },
    marketing: { label: 'Marketing', of: 'marketing', plural: 'oameni de marketing' },
    antreprenor: { label: 'Antreprenor', of: 'antreprenor', plural: 'antreprenori' },
    hr: { label: 'HR', of: 'HR', plural: 'oameni de HR' },
    vanzari: { label: 'Vânzări', of: 'vânzări', plural: 'oameni de vânzări' },
    manager: { label: 'Manager', of: 'manager', plural: 'manageri' },
    consultant: { label: 'Consultant', of: 'consultant', plural: 'consultanți' },
    achizitii: { label: 'Achiziții', of: 'achiziții', plural: 'oameni de achiziții' },
    financiar: { label: 'Financiar', of: 'analist financiar', plural: 'oameni din financiar' },
    imobiliare: { label: 'Imobiliare', of: 'agent imobiliar', plural: 'agenți imobiliari' },
    profesor: { label: 'Profesor', of: 'profesor', plural: 'profesori' },
    altceva: { label: 'Altceva', of: 'birou', plural: 'profesioniști' },
  };

  /* ---------- Tracking stub: swap for GA4 / Meta Pixel + CAPI later ---------- */
  function track(event, data) {
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, data || {}));
    try { console.debug('[funnel]', event, data || {}); } catch (e) {}
  }

  /* ---------- Local storage (stands in for the email tool and the payment provider) ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('ai-la-lucru-' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('ai-la-lucru-' + k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- Small helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lei = n => n.toLocaleString('ro-RO').replace(/\s/g, '.') + ' lei';
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  // Romanian CUI/CIF: 2–10 digits, last one a check digit (key 753217532); an optional RO prefix is ignored
  const cuiOk = v => { const d = String(v).trim().replace(/^RO/i, '').trim(); if (!/^\d{2,10}$/.test(d)) return false; const body = d.slice(0, -1).padStart(9, '0'), key = '753217532'; let s = 0; for (let i = 0; i < 9; i++) s += +body[i] * +key[i]; const c = (s * 10) % 11 % 10; return c === +d.slice(-1); };
  const bonusOpen = () => COHORT.bonus.enabled && Date.now() < Date.parse(COHORT.bonus.untilISO);
  const enrollOpen = () => Date.now() < Date.parse(COHORT.closeISO);

  let toastEl;
  const mkToast = () => { if (!toastEl && document.body) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mkToast); else mkToast();
  function toast(msg) {
    mkToast();
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  async function copy(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg || 'Copiat.'); }
    catch (e) { toast('Nu am putut copia. Selectează textul și copiază-l manual.'); }
  }

  /* Calendar file with all ten sessions (real, works today) */
  function ics() {
    const pad = n => String(n).padStart(2, '0');
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ev = COHORT.sessions.map((d, i) => {
      const [y, m, day] = d.split('-').map(Number);
      const start = `${y}${pad(m)}${pad(day)}T170000Z`, end = `${y}${pad(m)}${pad(day)}T183000Z`; // 19:00–20:30 EET
      return ['BEGIN:VEVENT', `UID:ai-la-lucru-feb27-${i + 1}@ailalucru`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, `DTEND:${end}`,
        `SUMMARY:AI la lucru: sesiunea ${i + 1} din 10`, 'DESCRIPTION:Sesiune live. Linkul de Zoom vine pe e-mail cu o zi înainte.',
        'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:AI la lucru începe în 30 de minute', 'END:VALARM', 'END:VEVENT'].join('\r\n');
    });
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AI la lucru//Grupa februarie 2027//RO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...ev, 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'ai-la-lucru-sesiuni.ics';
    document.body.appendChild(a); a.click(); a.remove();
    track('calendar_download');
  }

  /* Reveal on scroll, same feel as the landing page */
  function reveal(selectors) {
    if (reduced() || !('IntersectionObserver' in window)) return;
    const items = [];
    selectors.forEach(sel => $$(sel).forEach(el => { if (el.closest('[data-reveal]')) return; el.dataset.reveal = ''; el.style.setProperty('--i', Math.min(4, [...el.parentElement.children].indexOf(el))); items.push(el); }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    items.forEach(el => io.observe(el));
  }

  window.Funnel = { COHORT, PROFS, track, store, $, $$, reduced, lei, emailOk, cuiOk, bonusOpen, enrollOpen, toast, copy, ics, reveal };
})();
