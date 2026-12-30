/* Perforce Delphix page: tab sets and the hero engine. Without JS every panel stays visible. */
(function(){
  const con = document.querySelector('.dx-console');
  if(con) engine(con);
  document.querySelectorAll('[data-dx-tabs]').forEach(root => {
    const list = root.querySelector('.dx-tablist');
    const tabs = [...list.children];
    const panes = tabs.map(t => document.getElementById(t.dataset.pane));
    list.setAttribute('role', 'tablist');
    list.hidden = false;
    if(list.classList.contains('dx-rail')){
      const wide = matchMedia('(min-width:901px)');
      const orient = () => list.setAttribute('aria-orientation', wide.matches ? 'vertical' : 'horizontal');
      orient(); wide.addEventListener('change', orient);
    }
    const pick = (i, focus) => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; panes[k].hidden = k !== i; });
      if(focus) tabs[i].focus();
      if(list.scrollWidth > list.clientWidth) list.scrollTo({left: tabs[i].offsetLeft - list.offsetLeft - 20, behavior: 'auto'});
    };
    tabs.forEach((t, i) => {
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-controls', panes[i].id);
      panes[i].setAttribute('role', 'tabpanel');
      panes[i].setAttribute('aria-labelledby', t.id);
      panes[i].tabIndex = 0;
      t.addEventListener('click', () => pick(i));
      t.addEventListener('keydown', e => {
        const n = tabs.length;
        const to = {ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1}[e.key];
        if(to === undefined) return;
        e.preventDefault(); pick((to + n) % n, true);
      });
    });
    pick(0);
  });
})();

/* Hero engine: a small model of copy-on-write. Every environment points at the golden copy's
   blocks and keeps its own history, so it can be damaged, rewound and refreshed alone.
   Buttons and the slider change the model; the canvas only draws it, and only while it moves. */
function engine(con){
  const N = 12, SPAN = 158, CAP = 9;
  const map = con.querySelector('.dx-map'), grid = con.querySelector('.dx-grid'), wires = map.querySelector('.dx-wires');
  const rows = [...con.querySelectorAll('.dx-env')], note = con.querySelector('.dx-op-note');
  const ops = Object.fromEntries([...con.querySelectorAll('.dx-op')].map(b => [b.dataset.op, b]));
  const range = con.querySelector('#dx-range'), clock = con.querySelector('output');
  const ticks = con.querySelector('.dx-ticks'), who = con.querySelector('.dx-time label b');
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d');
  if(!g) return;
  canvas.className = 'dx-fx'; canvas.setAttribute('aria-hidden', 'true'); map.append(canvas);
  const calm = matchMedia('(prefers-reduced-motion:reduce)');

  /* Each value on screen is a spring, so any action can interrupt any other. */
  const spring = v => ({x: v, v: 0, to: v});
  const cell = on => ({fill: spring(on), bad: spring(0), gen: 0, fresh: spring(0)});
  const gold = Array.from({length: N}, () => cell(1));
  const envs = rows.map((el, i) => ({el, i, name: el.querySelector('b').textContent, cells: Array.from({length: N}, () => cell(1)), hits: [], t: 0, start: 542, state: 'Created', move: null}));
  let sel = envs[1], packets = [], geo = null, raf = 0, last = 0, seen = true;

  const time = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m) % 60).padStart(2, '0')}`;
  const damaged = e => e.hits.filter(h => h.at <= e.t).length;
  const say = (lead, rest) => { const s = document.createElement('strong'); s.textContent = lead; note.replaceChildren(s, ' ' + rest); };

  function paint(e){
    const n = damaged(e);
    e.cells.forEach((c, k) => { const h = e.hits.find(x => x.k === k); c.bad.to = h && h.at <= e.t ? 1 : 0; });
    const word = n ? 'Corrupted' : e.state;
    e.el.querySelector('.st').textContent = word;
    e.el.classList.toggle('bad', n > 0);
    e.el.setAttribute('aria-label', `Run a bad script on ${e.name}. Status: ${word.toLowerCase()}`);
    if(e !== sel) return;
    range.value = e.t; range.disabled = !e.hits.length;
    range.setAttribute('aria-valuetext', `${time(e.start + e.t)}, ${n ? `${n} corrupted block${n > 1 ? 's' : ''}` : 'clean'}`);
    clock.textContent = time(e.start + e.t);
    ops.rollback.classList.toggle('next', n > 0);
  }
  function choose(e){
    sel = e; who.textContent = e.name;
    rows.forEach(r => r.classList.toggle('on', r === e.el));
    ticks.replaceChildren(...e.hits.map(h => { const i = document.createElement('i'); i.style.left = `calc(10px + ${h.at / SPAN} * (100% - 20px))`; return i; }));
    paint(e);
  }
  /* Move an environment along its own history. */
  function travel(e, to, ms){
    if(calm.matches){ e.t = to; e.move = null; paint(e); wake(); return; }
    e.move = {from: e.t, to, ms, at: performance.now()}; wake();
  }
  function send(e, cells, wait = 0){
    if(calm.matches){ cells.forEach(k => { land(e, k); }); wake(); return; }
    const now = performance.now();
    /* one moving block delivers two, so the wire stays readable */
    for(let n = 0; n < cells.length; n += 2) packets.push({e, k: cells.slice(n, n + 2), at: now + wait + n * 55, ms: 560});
    wake();
  }
  function land(e, k){
    const c = e.cells[k]; c.fill.to = 1;
    if(c.gen !== gold[k].gen){ c.gen = gold[k].gen; }
    c.fresh.x = 1; c.fresh.to = 0;
  }
  function reset(e, state){ packets = packets.filter(p => p.e !== e); e.hits = []; e.t = 0; e.move = null; e.state = state; }
  const all = [...Array(N).keys()];

  const act = {
    damage(e){
      if(!e.hits.length || !damaged(e)) { e.hits = []; e.t = 0; }
      else e.t = SPAN;
      if(packets.some(p => p.e === e)){ packets = packets.filter(p => p.e !== e); all.forEach(k => land(e, k)); }
      const free = all.filter(k => !e.hits.some(h => h.k === k)).sort(() => Math.random() - .5);
      const add = free.slice(0, Math.min(e.hits.length ? 2 : 5, CAP - e.hits.length));
      const first = !e.hits.length;
      add.forEach((k, n) => e.hits.push({k, at: first ? Math.round(SPAN * (.45 + .55 * (n + 1) / add.length)) : SPAN}));
      choose(e); travel(e, SPAN, 900);
      say(`Bad script on ${e.name}.`, `${e.hits.length} blocks corrupted by ${time(e.start + SPAN)}. Press Rollback, or drag the timeline.`);
    },
    rollback(e){
      if(!e.hits.length || !(damaged(e) || e.move)) return say(`${e.name} is clean.`, 'Choose an environment to run a bad script on it first.');
      e.state = 'Restored'; travel(e, 0, 1100);
      say(`${e.name} is back to ${time(e.start)}.`, 'No other environment was touched. Average rollback: 2m\u00a047s.');
    },
    refresh(e){
      const next = e.hits.length ? e.start + SPAN + 1 : e.start + 60;
      const changed = all.slice().sort(() => Math.random() - .5).slice(0, 4);
      changed.forEach(k => { gold[k].gen++; gold[k].fresh.x = 1; gold[k].fresh.to = 0; });
      reset(e, 'Current'); e.start = next;
      const stale = all.filter(k => e.cells[k].gen !== gold[k].gen || e.cells[k].fill.to === 0 || e.cells[k].bad.to);
      choose(e); send(e, stale, 260);
      say(`${e.name} now matches production.`, 'The others keep their own copy. Average refresh: 3m\u00a025s.');
    },
    provision(e){
      reset(e, 'Created'); e.start = 542;
      if(!calm.matches) e.cells.forEach(c => { c.fill.x = c.fill.to = 0; c.fill.v = 0; c.bad.x = c.bad.v = 0; });
      choose(e); send(e, all);
      say(`New ${e.name} from the golden copy.`, 'It shares the same blocks. Average provision: 2m\u00a055s.');
    }
  };
  rows.forEach((r, i) => r.addEventListener('click', () => act.damage(envs[i])));
  Object.keys(ops).forEach(k => ops[k].addEventListener('click', () => act[k](sel)));
  range.addEventListener('input', () => { sel.move = null; sel.t = +range.value; if(!damaged(sel)) sel.state = 'Restored'; paint(sel); wake(); });
  range.addEventListener('change', () => { const n = damaged(sel); say(`${sel.name} at ${time(sel.start + sel.t)}.`, n ? `${n} corrupted block${n > 1 ? 's' : ''}.` : 'No corrupted blocks.'); });

  /* Drawing */
  function measure(){
    const m = map.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(m.width * d); canvas.height = Math.round(m.height * d); g.setTransform(d, 0, 0, d, 0, 0);
    const box = el => { const r = el.getBoundingClientRect(); return {x: r.left - m.left, y: r.top - m.top, w: r.width, h: r.height}; };
    const w = box(wires), q = box(grid);
    geo = {w: m.width, h: m.height, wire: w, q, rows: rows.map(r => ({s: box(r.querySelector('.dx-strip')), y: box(r).y + box(r).h / 2}))};
    wake();
  }
  function step(s, dt, k, d){
    if(calm.matches){ s.x = s.to; s.v = 0; return false; }
    /* fixed small steps keep the motion the same on slow screens */
    for(let left = dt; left > 0; left -= .008){ const h = Math.min(.008, left); s.v += (k * (s.to - s.x) - d * s.v) * h; s.x += s.v * h; }
    if(Math.abs(s.to - s.x) < .002 && Math.abs(s.v) < .02){ s.x = s.to; s.v = 0; return false; }
    return true;
  }
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const SKY = [0, 130, 196], WHITE = [214, 244, 255], RED = [255, 98, 98], OLD = [28, 62, 116];
  function block(x, y, w, h, c, newest){
    const f = Math.max(0, c.fill.x), b = Math.min(1, Math.max(0, c.bad.x));
    g.fillStyle = 'rgba(255,255,255,.07)'; g.beginPath(); g.roundRect(x, y, w, h, 2.5); g.fill();
    if(f < .01) return;
    let rgb = mix(newest ? SKY : OLD, WHITE, Math.max(0, c.fresh.x) * .9); rgb = mix(rgb, RED, b);
    /* overshoot of the spring gives the block its weight */
    const z = Math.min(1.25, f) * (1 + Math.min(.35, Math.abs(c.bad.v) * .025)), jolt = c.bad.to ? c.bad.v * .12 : 0;
    const W = w * z, H = h * z;
    g.fillStyle = `rgb(${rgb.map(Math.round)})`; g.beginPath(); g.roundRect(x + (w - W) / 2, y + (h - H) / 2 - jolt, W, H, 2.5); g.fill();
  }
  function along(wire, y, t){
    const u = 1 - t, y0 = wire.y + wire.h / 2;
    return [wire.x + wire.w * (3 * u * u * t * .6 + 3 * u * t * t * .4 + t * t * t), y0 * (u * u * u + 3 * u * u * t) + y * (3 * u * t * t + t * t * t)];
  }
  function draw(now){
    g.clearRect(0, 0, geo.w, geo.h);
    const {q, wire} = geo, cw = q.w / 4, ch = q.h / 3;
    gold.forEach((c, k) => block(q.x + (k % 4) * cw + 1.5, q.y + Math.floor(k / 4) * ch + 1.5, cw - 3, ch - 3, c, true));
    envs.forEach((e, i) => { const {s} = geo.rows[i], p = s.w / N; e.cells.forEach((c, k) => block(s.x + k * p + 1, s.y, p - 2, s.h, c, c.gen === gold[k].gen)); });
    packets.forEach(p => {
      const t = (now - p.at) / p.ms; if(t < 0) return;
      const y = geo.rows[p.e.i].y;
      for(let n = 5; n >= 0; n--){
        const [px, py] = along(wire, y, Math.max(0, ease(t) - n * .045)), z = n ? 3 - n * .35 : 5.5;
        g.fillStyle = n ? `rgba(0,178,250,${.7 - n * .11})` : '#d6f4ff'; g.beginPath(); g.roundRect(px - z / 2, py - z / 2, z, z, 1.5); g.fill();
      }
    });
  }
  const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  function frame(now){
    raf = 0; const dt = Math.min(.1, Math.max(0, now - last) / 1000); last = now;
    let busy = false;
    envs.forEach(e => {
      if(!e.move) return;
      const t = Math.min(1, (now - e.move.at) / e.move.ms);
      e.t = e.move.from + (e.move.to - e.move.from) * (1 - (1 - Math.max(0, t)) ** 3);
      if(t >= 1){ e.t = e.move.to; e.move = null; } else busy = true;
      paint(e);
    });
    packets = packets.filter(p => { if(now - p.at < p.ms) return true; p.k.forEach(k => land(p.e, k)); return false; });
    [gold, ...envs.map(e => e.cells)].forEach(set => set.forEach(c => {
      if(step(c.fill, dt, 420, 24)) busy = true;
      if(step(c.bad, dt, 520, 26)) busy = true;
      if(step(c.fresh, dt, 36, 12)) busy = true;
    }));
    draw(now);
    if((busy || packets.length) && seen) raf = requestAnimationFrame(frame);
  }
  function wake(){ if(!raf && seen && geo){ last = performance.now(); raf = requestAnimationFrame(frame); } }

  new ResizeObserver(measure).observe(map);
  document.fonts?.ready.then(measure);
  new IntersectionObserver(([x]) => { seen = x.isIntersecting; wake(); }).observe(con);
  measure(); con.classList.add('live'); choose(sel);
  /* Opening: the golden copy fills all six environments. */
  if(!calm.matches) envs.forEach(e => { e.cells.forEach(c => { c.fill.x = c.fill.to = 0; }); send(e, all, 250 + e.i * 110); });
}
