const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// The cover's p is a street lamp: click it to switch the light
const lamp = document.querySelector('.bigp');
if (lamp) {
  const sw = document.createElement('button');
  sw.type = 'button';
  sw.className = 'lamp';
  sw.setAttribute('aria-label', 'Lamp');
  sw.setAttribute('aria-pressed', 'true');
  lamp.replaceWith(sw);
  sw.append(lamp);
  sw.addEventListener('click', () => {
    const off = lamp.closest('.hero').classList.toggle('off');
    sw.setAttribute('aria-pressed', !off);
  });
}

// Positive / negative comparison (02)
const compare = document.querySelector('.compare');
if (compare) {
  const range = compare.querySelector('input');
  const set = () => compare.style.setProperty('--p', range.value + '%');
  range.addEventListener('input', set);
  set();
}

// Turn the relief around (14 [B]). Without JS both sides are shown.
const turn = document.querySelector('.turn');
if (turn) {
  const btn = document.querySelector('.turn-btn');
  const [front, back] = $$('img', turn);
  const show = on => {
    turn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on);
    front.setAttribute('aria-hidden', on);
    back.setAttribute('aria-hidden', !on);
  };
  turn.classList.add('live');
  btn.hidden = false;
  btn.addEventListener('click', () => show(btn.getAttribute('aria-pressed') !== 'true'));
  show(false);
}

// Stage tracking on the three-stage page
const stages = $$('.stage[id]');
if (stages.length) {
  const links = $$('.abc a, .sec a[href^="geometry"]');
  const update = () => {
    const cur = stages.filter(s => s.getBoundingClientRect().top < innerHeight * .5).pop() || stages[0];
    document.body.dataset.stage = cur.id;
    links.forEach(a => {
      if (a.hash === '#' + cur.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

// Click a photo to enlarge it (11). Without JS the link opens the image file.
const zooms = $$('a.zoom');
if (zooms.length && window.HTMLDialogElement) {
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', 'Enlarged photo');
  box.innerHTML = '<button type="button" class="v-close">Close</button><img alt=""><div><button type="button" class="v-prev">Previous</button><p aria-live="polite"></p><button type="button" class="v-next">Next</button></div>';
  document.body.append(box);
  const big = box.querySelector('img');
  let at = 0;
  const show = i => {
    at = (i + zooms.length) % zooms.length;
    const small = zooms[at].querySelector('img');
    const w = small.getAttribute('width'), h = small.getAttribute('height');
    big.style.setProperty('--w', w);
    big.style.setProperty('--r', w / h);
    big.style.backgroundImage = `url("${small.currentSrc || small.src}")`;
    big.src = zooms[at].href;
    big.alt = small.alt;
    box.querySelector('p').textContent = zooms[at].closest('figure').querySelector('figcaption').textContent;
  };
  const grow = from => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const to = big.getBoundingClientRect();
    big.animate([{ transformOrigin: '0 0', transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.width / to.width})` },
      { transformOrigin: '0 0', transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
  };
  zooms.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const from = a.querySelector('img').getBoundingClientRect();
    show(i);
    box.showModal();
    grow(from);
  }));
  box.addEventListener('click', e => {
    if (e.target.matches('.v-prev')) show(at - 1);
    else if (e.target.matches('.v-next')) show(at + 1);
    else box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  box.addEventListener('close', () => zooms[at].focus());
}
