const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Works filter
const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.work').forEach(w => { w.hidden = b.dataset.f !== 'all' && w.dataset.cat !== b.dataset.f; });
  });
}

// Positive / negative comparison
const compare = document.querySelector('.compare');
if (compare) {
  const range = compare.querySelector('input');
  const set = () => compare.style.setProperty('--p', range.value + '%');
  range.addEventListener('input', set);
  set();
}

// Stage tracking on the project page
const stages = $$('.stage');
if (stages.length) {
  const update = () => {
    const cur = stages.filter(s => s.getBoundingClientRect().top < innerHeight * .5).pop();
    document.body.dataset.stage = cur ? cur.id : 'a';
    $$('.rail nav a').forEach(a => {
      if (cur && a.hash === '#' + cur.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
