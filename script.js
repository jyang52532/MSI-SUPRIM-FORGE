'use strict';

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
    const delay = Math.min(siblings.indexOf(entry.target) * 80, 400);
    setTimeout(() => entry.target.classList.add('visible'), delay);
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
document.querySelectorAll('.hero .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 150 + i * 115);
});

const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    setTimeout(() => { el.style.width = (el.dataset.w || 70) + '%'; }, 280);
    barObs.unobserve(el);
  });
}, { threshold: 0.35 });

document.querySelectorAll('.perf-fill').forEach(el => barObs.observe(el));

document.querySelectorAll('.part-card').forEach(card => {
  card.addEventListener('click', () => {
    const isOpen = card.classList.contains('open');
    document.querySelectorAll('.part-card.open').forEach(c => c.classList.remove('open'));
    if (!isOpen) card.classList.add('open');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 72, behavior: 'smooth' });
  });
});

const heroBg = document.querySelector('.hero__bg img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    if (scrollY > window.innerHeight) return;
    heroBg.style.transform = `translateY(${scrollY * 0.08}px)`;
  }, { passive: true });
}

const statBandObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.stat-item').forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(12px)';
      setTimeout(() => {
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        item.style.opacity = '1';
        item.style.transform = 'none';
      }, i * 100);
    });
    statBandObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });
document.querySelectorAll('.stat-band').forEach(el => statBandObs.observe(el));


document.querySelectorAll('.workload__fill').forEach(el => barObs.observe(el));

document.querySelectorAll('.perf-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.perf-tab').forEach(b => b.classList.remove('is-active'));
    document.querySelectorAll('.perf-panel').forEach(p => p.classList.remove('is-active'));
    btn.classList.add('is-active');
    const panel = document.getElementById(btn.dataset.perfTarget);
    if (!panel) return;
    panel.classList.add('is-active');
    panel.querySelectorAll('.perf-fill').forEach(el => {
      el.style.width = '0';
      barObs.observe(el);
    });
  });
});
