(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Shared arrow-key, Home and End behaviour for both tab lists.
  function wireTabs(tabs, select) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (event) {
        var next;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus();
        select(tabs[next]);
      });
    });
  }
  function markTab(tabs, active) {
    tabs.forEach(function (item) {
      item.setAttribute('aria-selected', String(item === active));
      item.tabIndex = item === active ? 0 : -1;
    });
  }

  /* ── Timed demonstrations ──
     The markup is always the finished result. A run animates towards it with "backwards" fill,
     so finishing, stopping or failing part-way leaves the finished result on screen. */
  var EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
  var EASE_IN_OUT = 'cubic-bezier(.65,0,.35,1)';
  var ICONS = {
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    replay: '<path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500"/>'
  };

  var settleAll = [];

  function progress(time, start, length) { return Math.max(0, Math.min(1, (time - start) / length)); }
  function easeOut(p) { return 1 - Math.pow(1 - p, 4); }
  function easeInOut(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function setText(node, value) { if (node.textContent !== value) node.textContent = value; }

  // Counts up (or between two values) to the number already in the markup, then restores that exact text.
  // Each entry: node, start, length, format(value), and optionally from, value, linear.
  function makeCounters(list) {
    list.forEach(function (counter) {
      counter.final = counter.node.textContent;
      if (counter.value === undefined) counter.value = parseFloat(counter.final.replace(/,/g, ''));
      counter.from = counter.from || 0;
    });
    return {
      tick: function (time) {
        list.forEach(function (counter) {
          var p = progress(time, counter.start, counter.length);
          if (!counter.linear) p = easeOut(p);
          setText(counter.node, p === 1 ? counter.final : counter.format(counter.from + (counter.value - counter.from) * p));
        });
      },
      settle: function () { list.forEach(function (counter) { setText(counter.node, counter.final); }); }
    };
  }
  function commas(value) { return Math.round(value).toLocaleString('en-US'); }
  function whole(suffix) { return function (value) { return Math.round(value) + suffix; }; }

  // options: root, duration, build(add), tick(time), settle(); optional watch, button with restLabel and name,
  // and manual, which waits for play() instead of starting when scrolled into view.
  function createRun(options) {
    var root = options.root, button = options.button;
    var animations = [], master = null, frame = 0;
    var state = options.manual ? 'done' : 'waiting', onScreen = false, userPaused = false;

    function add(target, keyframes, start, length, extra) {
      var timing = { delay: start, duration: length, easing: EASE_OUT, fill: 'backwards' };
      Object.keys(extra || {}).forEach(function (key) { timing[key] = extra[key]; });
      var animation = target.animate(keyframes, timing);
      animation.pause();
      animations.push(animation);
    }
    function label() {
      if (!button) return;
      var paused = state === 'running' && userPaused;
      var text = state === 'done' ? options.restLabel : paused ? 'Resume' : 'Pause';
      var icon = state === 'done' ? 'replay' : paused ? 'play' : 'pause';
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[icon] + '</svg><span></span>';
      button.lastChild.textContent = text;
      button.setAttribute('aria-label', text + ': ' + options.name);
    }
    function loop() {
      if (!master) return;
      options.tick(Number(master.currentTime) || 0);
      if (master.playState === 'running') frame = requestAnimationFrame(loop);
    }
    function sync() {
      if (state !== 'running') return;
      var play = onScreen && !userPaused && !document.hidden;
      root.classList.toggle('is-paused', !play);
      animations.forEach(function (animation) {
        if (!play) { if (animation.playState === 'running') animation.pause(); }
        else if (animation.playState === 'paused') animation.play();
      });
      cancelAnimationFrame(frame);
      loop();
      label();
    }
    function clear() {
      cancelAnimationFrame(frame);
      animations.forEach(function (animation) { animation.onfinish = null; animation.cancel(); });
      animations = []; master = null;
    }
    function settle() {
      clear();
      state = 'done'; userPaused = false;
      root.classList.remove('is-running', 'is-paused');
      options.settle();
      label();
    }
    function prepare() {
      clear();
      add(root, [], 0, options.duration, { fill: 'none' });
      master = animations[0];
      master.onfinish = settle;
      options.build(add);
      options.tick(0);
    }
    function start() { state = 'running'; root.classList.add('is-running'); sync(); }

    function play() { prepare(); onScreen = true; start(); }

    if (button) button.hidden = false;
    if (button) button.addEventListener('click', function () {
      if (state === 'done') play();
      else if (state === 'waiting') { userPaused = false; onScreen = true; start(); }
      else { userPaused = !userPaused; sync(); }
    });
    if (!options.manual) prepare();
    label();
    new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      onScreen = entry.isIntersecting;
      // Start once half of it, or half a screen of it, is in view.
      if (state === 'waiting' && (entry.intersectionRatio >= .5 || entry.intersectionRect.height >= window.innerHeight * .5)) start();
      else sync();
    }, { threshold: [0, .1, .2, .3, .4, .5, .6] }).observe(options.watch || root);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('beforeprint', settle);
    settleAll.push(settle);
    return { play: play, settle: settle };
  }

  // Hero: export, transfer, rule matching, return, prioritised output.
  function heroRun(root) {
    var one = function (selector) { return root.querySelector(selector); };
    var all = function (selector) { return Array.from(root.querySelectorAll(selector)); };
    var status = one('.monitor-status span');
    var source = one('.batch-source'), engine = one('.batch-engine'), output = one('.batch-output');
    var links = all('.batch-transfer'), rows = all('.engine-rules>div'), results = all('.batch-output li');
    var record = all('.batch-result>:not(button)');
    var MATCH = 2300, STEP = 800, RETURN = 4650, OUTPUT = 5400, END = 7300;
    var counters = makeCounters(all('.batch-source dd').slice(0, 2).map(function (node, i) {
      return { node: node, start: 250 + i * 140, length: 900, format: i ? whole('k') : function (v) { return v.toFixed(2) + 'M'; } };
    }).concat({ node: one('.output-total strong'), start: OUTPUT + 100, length: 1000, format: commas },
      results.map(function (item, i) { return { node: item.querySelector('b'), start: OUTPUT + 450 + i * 180, length: 750, format: commas }; }),
      { node: one('.batch-engine>small'), start: MATCH, length: STEP * 3, linear: true, format: whole(' approved rule bundles applied') }));
    var badges = rows.map(function (row) { return row.querySelector('b'); });
    var statusFinal = status.textContent, badgeFinal = badges.map(function (badge) { return badge.textContent; });

    return createRun({
      root: root, button: one('.run-control'), restLabel: 'Replay', name: 'transaction monitoring demonstration', duration: END,
      build: function (add) {
        // Each stage waits dimmed, lights up while it works, then settles.
        [[source, 100, 1300], [engine, 2050, 2700], [output, OUTPUT - 100, 1500]].forEach(function (stage) {
          add(stage[0], [{ opacity: .4, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], stage[1], 600);
          add(stage[0], [{ borderColor: 'rgba(255,255,255,.12)' }, { borderColor: '#00B2FA', offset: .2 }, { borderColor: '#00B2FA', offset: .8 }, {}], stage[1], stage[2], { easing: 'linear' });
        });
        // 1. Prepare the file: its lines write, its totals count, then it is sealed.
        add(one('.batch-file svg path:last-child'), [{ strokeDasharray: 12, strokeDashoffset: 12 }, { strokeDasharray: 12, strokeDashoffset: 0 }], 200, 700, { easing: EASE_IN_OUT });
        add(one('.batch-file small'), [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], 850, 500, { easing: EASE_IN_OUT });
        add(all('.batch-source dd')[2], [{ opacity: 0 }, { opacity: 1 }], 650, 400);
        // 2 and 5. The connection draws first, then records travel along it.
        [1150, RETURN].forEach(function (at, i) {
          add(links[i], [{ opacity: .4 }, { opacity: 1 }], at, 400);
          add(links[i], [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], at, 450, { pseudoElement: '::before', easing: EASE_IN_OUT });
          add(links[i].querySelector('b'), [{ transform: 'translateY(-6px)', opacity: 0 }, { transform: 'none', opacity: 1 }], at + 150, 500);
          links[i].querySelectorAll('i').forEach(function (packet, n) {
            add(packet, [{ transform: 'none', opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { transform: 'translateY(36px)', opacity: 0 }], at + 300 + n * 170, 510, { fill: 'none', easing: 'linear', iterations: i ? 1 : 2 });
          });
        });
        // 3 and 4. Progress advances one rule at a time; each rule is read, then matched.
        var bar = [{ transform: 'scaleX(0)', easing: EASE_IN_OUT }, { transform: 'scaleX(.34)', offset: 1 / 3, easing: EASE_IN_OUT }, { transform: 'scaleX(.67)', offset: 2 / 3, easing: EASE_IN_OUT }, { transform: 'scaleX(1)' }];
        add(one('.engine-progress i'), bar, MATCH, STEP * 3, { easing: 'linear' });
        rows.forEach(function (row, i) {
          add(row, [{ opacity: .55 }, { opacity: 1 }], MATCH + i * STEP - 100, 250);
          add(row, [{ transform: 'translateX(-101%)' }, { transform: 'translateX(101%)' }], MATCH + i * STEP, 620, { pseudoElement: '::after', fill: 'none', easing: EASE_IN_OUT });
        });
        // 5. Results arrive in priority order.
        results.forEach(function (item, i) {
          add(item, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], OUTPUT + 400 + i * 180, 550);
          add(item.querySelector('i'), [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], OUTPUT + 500 + i * 180, 450);
        });
        record.forEach(function (node, i) {
          add(node, [{ opacity: .4, clipPath: i ? 'inset(0 100% 0 0)' : 'inset(0)' }, { opacity: 1, clipPath: 'inset(0)' }], OUTPUT + 1050 + i * 130, 600, { easing: EASE_IN_OUT });
        });
      },
      tick: function (time) {
        setText(status, time < 1150 ? 'Preparing' : time < MATCH - 100 ? 'Exporting' : time < RETURN + 100 ? 'Processing' : 'Prioritising');
        rows.forEach(function (row, i) {
          var at = MATCH + i * STEP;
          var state = time < at ? 'queued' : time < at + 620 ? 'checking' : time < at + 1300 ? 'matched' : '';
          if (row.getAttribute('data-state') !== state) row.setAttribute('data-state', state);
          setText(badges[i], state === 'queued' ? 'Queued' : state === 'checking' ? 'Checking' : badgeFinal[i]);
        });
        counters.tick(time);
      },
      settle: function () {
        setText(status, statusFinal);
        rows.forEach(function (row, i) { row.removeAttribute('data-state'); setText(badges[i], badgeFinal[i]); });
        counters.settle();
      }
    });
  }

  // Journey: the funds move first and each hop looks ordinary; then monitoring connects the evidence into one case.
  function journeyRun(root) {
    var svg = root.querySelector('svg');
    var all = function (selector) { return Array.from(root.querySelectorAll(selector)); };
    var caption = root.querySelector('figcaption em');
    var button = document.createElement('button');
    button.type = 'button'; button.className = 'run-control';
    caption.after(button); caption.hidden = true;
    var wide = window.getComputedStyle(svg).display !== 'none';
    var segments = all('.journey-paths>g'), signals = all('.journey-signal>g');
    var packets = all('.journey-packets circle');
    var labels = all('.journey-stage-labels text');
    var evidence = all('.journey-evidence text');
    var steps = all('.journey-list li'), connects = root.querySelector('.journey-connects');
    // When each hop starts, and how long the funds take to cross it.
    var hops = [[500, 800], [1650, 700], [2750, 700], [3700, 700]].map(function (time, i) {
      return { start: time[0], length: time[1], paths: Array.from(segments[i].children).map(function (path) { return { node: path, total: path.getTotalLength() }; }) };
    });
    var CONNECT = 4750, BEAT = 480, SIGNAL = CONNECT + BEAT * 4 + 100, CASE = SIGNAL + 750, END = CASE + 1100;
    var LIST_BEAT = 620;

    function buildWide(add) {
      var ghost = { opacity: .16 }, shown = { opacity: 1 };
      function arrive(nodes, at, gap) {
        nodes.forEach(function (node, i) {
          add(node, [{ opacity: .16, transform: 'scale(.88)' }, { opacity: 1, transform: 'none' }], at + i * (gap || 0), 520);
        });
      }
      function draw(group, at, length) {
        add(group, [{ clipPath: 'inset(-6px 100% -6px 0)' }, { clipPath: 'inset(-6px -1px -6px 0)' }], at, length, { easing: EASE_IN_OUT });
      }
      function notice(nodes, at) {
        nodes.forEach(function (node) {
          add(node, [{ transform: 'none' }, { transform: 'scale(1.12)', offset: .35 }, { transform: 'none' }], at, 620, { fill: 'none', easing: 'ease-in-out' });
        });
      }
      var at = [100, 1150, 2200, 3300, 4250, CASE];
      labels.forEach(function (node, i) { add(node, [{ opacity: .4 }, shown], at[i] - 50, 400); });
      all('.crime-journey .caption').forEach(function (node, i) { add(node, [{ opacity: 0 }, shown], at[i] + 200, 500); });
      arrive(all('.journey-origin>:not(.caption)'), at[0]);
      for (var i = 0; i < 4; i++) arrive([all('.journey-collection circle')[i], all('.journey-collection text')[i]], at[1] + i * 70);
      all('.journey-collection-values text').forEach(function (node, n) { add(node, [{ opacity: 0 }, shown], at[1] + 220 + n * 70, 400); });
      arrive(all('.journey-mules circle,.journey-mules text:nth-of-type(-n+2)'), at[2]);
      all('.journey-mules rect,.journey-mules .swap,.journey-mules text:nth-of-type(3),.journey-mules .shared-device').forEach(function (node) { add(node, [ghost, shown], at[2] + 250, 450); });
      arrive(all('.journey-layering>:not(.caption)'), at[3]);
      arrive(all('.journey-exit>:not(.caption)'), at[4]);
      hops.forEach(function (hop, n) { draw(segments[n], hop.start, hop.length); });

      // Monitoring reads the finished path one signal at a time.
      add(evidence[0], [{ opacity: .4 }, shown], CONNECT - 250, 400);
      evidence.slice(1, 5).forEach(function (node, n) {
        add(node, [{ opacity: .35 }, { opacity: 1, fill: '#3C48CF', offset: .3 }, { opacity: 1, fill: '#3C48CF', offset: .75 }, {}], CONNECT + n * BEAT, 1100, { easing: 'ease-out' });
      });
      notice(all('.journey-collection-values text'), CONNECT);
      segments.slice(1, 4).forEach(function (group) {
        add(group, [{ opacity: 1 }, { opacity: .25, offset: .4 }, { opacity: 1 }], CONNECT + BEAT, 620, { fill: 'none', easing: 'ease-in-out' });
      });
      notice(all('.journey-mules rect,.journey-mules .swap,.journey-mules text:nth-of-type(3)'), CONNECT + BEAT * 2);
      notice(all('.journey-layering circle,.journey-exit rect'), CONNECT + BEAT * 3);
      // The separate hops become one line, and the line becomes a case.
      var share = [0, .24, .42, .62, .84];
      signals.forEach(function (group, n) { draw(group, SIGNAL + share[n] * 900, 260); });
      draw(segments[4], SIGNAL + 620, 300);
      arrive(all('.journey-case>:not(path)'), CASE);
      add(root.querySelector('.journey-case path'), [{ strokeDasharray: 40, strokeDashoffset: 40 }, { strokeDasharray: 40, strokeDashoffset: 0 }], CASE + 300, 500, { easing: EASE_IN_OUT });
      add(evidence[5], [{ opacity: .35 }, shown], CASE, 400);
    }

    function buildList(add) {
      steps.forEach(function (step, i) {
        var at = 100 + i * LIST_BEAT + (i === 5 ? LIST_BEAT : 0);
        add(step, [{ opacity: .3 }, { opacity: 1 }], at, 450);
        add(step, [{ transform: 'scale(.8)' }, { transform: 'none' }], at, 500, { pseudoElement: '::before' });
        if (i < 5) add(step, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], at + 200, LIST_BEAT - 100, { pseudoElement: '::after', easing: EASE_IN_OUT });
      });
      add(connects, [{ opacity: .3 }, { opacity: 1 }], 100 + LIST_BEAT * 5, 450);
    }

    function hidePackets() { packets.forEach(function (packet) { packet.style.opacity = 0; }); }
    var run = createRun({
      root: root, watch: root.querySelector('.crime-journey-body'), button: button, restLabel: caption.textContent.replace(/\s*→$/, ''), name: 'mule-network journey',
      get duration() { return wide ? END : LIST_BEAT * 7 + 400; },
      build: function (add) { (wide ? buildWide : buildList)(add); },
      tick: function (time) {
        if (!wide) return;
        var hop = hops.filter(function (item) { return time >= item.start && time < item.start + item.length; })[0];
        packets.forEach(function (packet, i) {
          var path = hop && hop.paths[i];
          if (!path) { packet.style.opacity = 0; return; }
          var p = progress(time, hop.start, hop.length);
          var point = path.node.getPointAtLength(path.total * easeInOut(p));
          packet.setAttribute('cx', point.x); packet.setAttribute('cy', point.y);
          packet.style.opacity = Math.min(1, p * 8, (1 - p) * 8);
        });
      },
      settle: hidePackets
    });
    // The diagram becomes a list on narrow screens; finish rather than animate the hidden one.
    window.addEventListener('resize', function () {
      var now = window.getComputedStyle(svg).display !== 'none';
      if (now !== wide) { wide = now; run.settle(); }
    });
  }

  // Impact figures: every number starts at its "before" value and moves to its "after" value.
  function impactFigures(root) {
    var figures = Array.from(root.querySelectorAll('strong')).map(function (node) {
      var parts = node.textContent.split(' → ');
      var number = function (text) { return parseFloat(text.replace('−', '-').replace(/[,%]/g, '')); };
      if (parts.length === 1) return { node: node, value: number(parts[0]), start: 150, length: 1300, format: function (v) { return (Math.round(v) ? '−' : '') + Math.abs(Math.round(v)) + '%'; } };
      var percent = parts[0].indexOf('%') > 0;
      return { node: node, from: number(parts[0]), value: number(parts[1]), start: 150, length: 1300, format: function (v) { return parts[0] + ' → ' + (percent ? Math.round(v) + '%' : commas(v)); } };
    });
    var counters = makeCounters(figures);
    createRun({ root: root, duration: 1500, build: function () {}, tick: counters.tick, settle: counters.settle });
  }

  // Impact chart: both bars grow along one shared scale at one speed, so the shorter bar simply stops sooner.
  function impactChart(root) {
    var LENGTH = 1200, bars = root.querySelector('.impact-bars');
    var rows = Array.from(root.querySelectorAll('.impact-row')).map(function (row) {
      var value = row.querySelector('.bar-meta b');
      return { fill: row.querySelector('.impact-fill'), node: value, final: value.textContent, value: parseFloat(value.textContent.replace(/,/g, '')) };
    });
    var scale = Math.max(rows[0].value, rows[1].value);
    // The rows are a live region: stay quiet while the numbers count.
    bars.setAttribute('aria-live', 'off');
    return createRun({
      root: root, duration: LENGTH + 200,
      build: function (add) {
        rows.forEach(function (row) {
          var share = row.value / scale, frames = [];
          for (var i = 0; i <= 40; i++) frames.push({ transform: 'scaleX(' + Math.min(1, easeInOut(i / 40) / share) + ')' });
          add(row.fill, frames, 100, LENGTH, { easing: 'linear' });
        });
        add(root.querySelector('.chart-note'), [{ opacity: 0 }, { opacity: 1 }], LENGTH - 300, 450);
      },
      tick: function (time) {
        var reached = easeInOut(progress(time, 100, LENGTH)) * scale;
        rows.forEach(function (row) { setText(row.node, reached >= row.value ? row.final : commas(reached) + ' alerts'); });
      },
      settle: function () {
        rows.forEach(function (row) { setText(row.node, row.final); });
        bars.setAttribute('aria-live', 'polite');
      }
    });
  }

  // Sandbox: each view opens the way its own work happens.
  var SANDBOX_VIEWS = {
    // The proposed figures begin at the current ones and move to the forecast.
    configuration: function (view) {
      var cards = view.querySelectorAll('.sandbox-compare article'), pairs = [];
      var numbers = function (card) { return Array.from(card.querySelectorAll('strong,dd')); };
      numbers(cards[1]).forEach(function (node, i) {
        var from = numbers(cards[0])[i].textContent;
        pairs.push({ node: node, from: parseFloat(from.replace(/,/g, '')), start: 250, length: 1000, format: i === 1 ? whole('%') : commas });
      });
      return { duration: 1500, counters: pairs, build: function (add) {
        var fill = cards[1].querySelector('.sandbox-bar i');
        add(view.querySelector('.compare-arrow'), [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], 100, 500, { composite: 'replace' });
        add(fill, [{ transform: 'scaleX(' + 100 / parseFloat(fill.style.width) + ')' }, { transform: 'none' }], 250, 1000);
        add(cards[1], [{ borderColor: 'rgba(255,255,255,.12)' }, {}], 250, 700);
        evidence(add, view, 850);
      } };
    },
    // The replay runs through the period, then reports that it is complete.
    replay: function (view) {
      var metrics = view.querySelectorAll('.replay-metrics strong');
      var formats = [function (v) { return v.toFixed(1) + 'M'; }, whole('k'), whole('%')];
      return { duration: 2500, statusAt: 1750, working: 'Replaying',
        counters: Array.from(metrics).map(function (node, i) { return { node: node, start: 100, length: 1650, linear: true, format: formats[i] }; }),
        build: function (add) {
          view.querySelectorAll('.replay-current,.replay-proposed').forEach(function (line) {
            add(line, [{ clipPath: 'inset(-6px 100% -6px 0)' }, { clipPath: 'inset(-6px -4px -6px 0)' }], 100, 1650, { easing: 'linear' });
          });
          evidence(add, view, 1750);
        } };
    },
    // Three separate rules slide together until their shared alerts show.
    overlap: function (view) {
      var from = ['translate(-14px,-8px)', 'translate(14px,-8px)', 'translate(0,16px)'];
      return { duration: 1900,
        // The figure shares its node with a caption, so count in its own text node.
        counters: [{ node: view.querySelector('.overlap-map strong').firstChild, start: 550, length: 800, format: whole('%') }],
        build: function (add) {
          view.querySelectorAll('.overlap-map>i').forEach(function (circle, i) { add(circle, [{ opacity: .2, transform: from[i] }, { opacity: 1, transform: 'none' }], i * 90, 800); });
          view.querySelectorAll('.overlap-rules article').forEach(function (rule, i) { add(rule, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 200 + i * 110, 500); });
          add(view.querySelector('.overlap-recommendation'), [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 1150, 550);
        } };
    },
    // The record fills in order and stops at the approval still outstanding.
    approval: function (view) {
      return { duration: 2500, build: function (add) {
        view.querySelectorAll('.approval-timeline li').forEach(function (item, i) {
          var at = 80 + i * 330, mark = item.querySelector('i'), tick = mark.querySelector('path');
          add(item, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], at, 500);
          add(mark, [{ transform: 'scale(.6)' }, { transform: 'none' }], at, 450);
          if (tick) add(tick, [{ strokeDasharray: 24, strokeDashoffset: 24 }, { strokeDasharray: 24, strokeDashoffset: 0 }], at + 120, 380, { easing: EASE_IN_OUT });
          if (item.nextElementSibling) add(item, [{ transform: 'scaleY(0)' }, { transform: 'none' }], at + 200, 350, { pseudoElement: '::before', easing: EASE_IN_OUT });
          else add(mark, [{ boxShadow: '0 0 0 0 rgba(245,158,11,.5)' }, { boxShadow: '0 0 0 9px rgba(245,158,11,0)' }], at + 300, 1000, { fill: 'none' });
        });
      } };
    }
  };
  function evidence(add, view, at) {
    view.querySelectorAll('.sandbox-audit>*').forEach(function (node, i) {
      add(node, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], at + Math.floor(i / 2) * 110, 450);
    });
  }
  function sandboxRun(view, manual) {
    var plan = SANDBOX_VIEWS[view.dataset.sandboxView](view);
    var counters = makeCounters(plan.counters || []);
    var status = plan.working && view.querySelector('.status-complete');
    var finished = status && status.textContent;
    return createRun({
      root: view, watch: view.closest('.sandbox-ui'), manual: manual, duration: plan.duration, build: plan.build,
      tick: function (time) {
        counters.tick(time);
        if (!status) return;
        var working = time < plan.statusAt;
        status.classList.toggle('is-working', working);
        setText(status, working ? plan.working : finished);
      },
      settle: function () {
        counters.settle();
        if (status) { status.classList.remove('is-working'); setText(status, finished); }
      }
    });
  }

  // Moves the selected-tab background from the old choice to the new one.
  function glide(from, to) {
    if (!canAnimate() || !from || from === to) return;
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    to.animate([{ transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + a.width / b.width + ',' + a.height / b.height + ')' }, { transform: 'none' }], { duration: 320, easing: EASE_OUT, pseudoElement: '::before' });
  }
  // Brings in replaced content; the text itself changes at once, so nothing waits on the motion.
  function refresh(nodes, gap) {
    if (!canAnimate()) return;
    Array.from(nodes).forEach(function (node, i) {
      node.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: i * (gap || 0), easing: EASE_OUT, fill: 'backwards' });
    });
  }
  function canAnimate() { return !reduceMotion && 'IntersectionObserver' in window && !!Element.prototype.animate; }

  var chartRun = null;
  if (canAnimate()) {
    [['.kyt-monitor', heroRun], ['.crime-journey', journeyRun], ['.impact-metrics', impactFigures]].forEach(function (run) {
      var root = document.querySelector(run[0]);
      if (root) run[1](root);
    });
    chartRun = impactChart(document.querySelector('.impact-visual'));
  }
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', function (event) {
    reduceMotion = event.matches;
    if (reduceMotion) settleAll.forEach(function (settle) { settle(); });
  });
  document.body.classList.add('kyt-ready');

  var impactModes = {
    volume: {
      title: 'Alert volume before and after calibration', before: '491,144 alerts', after: '45,580 alerts',
      beforeWidth: '100%', afterWidth: '9.3%', note: 'Bars share one scale. The after volume is 9.3% of the original—not visually re-scaled.'
    },
    quality: {
      title: 'Share of alerts worth investigating', before: '17% true positive', after: '35% true positive',
      beforeWidth: '17%', afterWidth: '35%', note: 'The productive share of the queue increased from 17% to 35% in the reference deployment.'
    }
  };
  // Sets the true width at once and stretches from wherever the bar is now, so quick toggles never jump.
  function resizeBar(bar, width) {
    var now = bar.getBoundingClientRect().width;
    bar.getAnimations().forEach(function (animation) { animation.cancel(); });
    bar.style.width = width;
    if (canAnimate()) bar.animate([{ transform: 'scaleX(' + now / bar.getBoundingClientRect().width + ')' }, { transform: 'none' }], { duration: 650, easing: EASE_IN_OUT });
  }
  document.querySelectorAll('[data-impact-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      var state = impactModes[button.dataset.impactMode];
      var previous = document.querySelector('[data-impact-mode].active');
      if (previous === button) return;
      if (chartRun) chartRun.settle();
      glide(previous, button);
      document.querySelectorAll('[data-impact-mode]').forEach(function (item) {
        var active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.getElementById('impact-chart-title').textContent = state.title;
      document.querySelector('[data-before-value]').textContent = state.before;
      document.querySelector('[data-after-value]').textContent = state.after;
      resizeBar(document.querySelector('[data-before-bar]'), state.beforeWidth);
      resizeBar(document.querySelector('[data-after-bar]'), state.afterWidth);
      document.querySelector('[data-impact-note]').textContent = state.note;
      refresh(document.querySelectorAll('#impact-chart-title,[data-before-value],[data-after-value],[data-impact-note]'), 40);
    });
  });

  var thresholdRange = document.getElementById('threshold-range');
  var thresholdOutput = document.getElementById('threshold-output');
  var thresholdMode = 'uniform';
  var traderValues = [21000, 24600, 22800, 27300, 17400, 25200, 22200];
  var employeeValues = [3300, 2400, 4200, 3000, 7800, 2700, 3600];

  function countAbove(values, threshold) {
    return values.filter(function (value) { return value >= threshold; }).length;
  }

  // Lights the part of each bar that rises above the line; a bar that alerts always shows at least a sliver.
  function lightBars(customer, values, threshold) {
    document.querySelectorAll('[data-customer="' + customer + '"] .mini-bars i').forEach(function (bar, i) {
      var over = values[i] >= threshold ? Math.max(4, (values[i] - threshold) / values[i] * 100) : 0;
      bar.style.setProperty('--over', over + '%');
    });
  }
  // Changes a count, with a small nudge in the direction it moved.
  function showCount(node, count) {
    var before = parseInt(node.textContent, 10);
    if (before === count) return;
    node.textContent = count + (count === 1 ? ' alert' : ' alerts');
    if (canAnimate()) node.animate([{ transform: 'translateY(' + (count > before ? 5 : -5) + 'px)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: EASE_OUT });
  }

  function updateThresholds() {
    var uniform = thresholdMode === 'uniform';
    var threshold = Number(thresholdRange.value);
    var traderThreshold = uniform ? threshold : 28000;
    var employeeThreshold = uniform ? threshold : 5000;
    document.querySelector('[data-customer="trader"] .threshold-marker').style.bottom = Math.min(traderThreshold / 30000 * 100, 96) + '%';
    document.querySelector('[data-customer="employee"] .threshold-marker').style.bottom = Math.min(employeeThreshold / 30000 * 100, 96) + '%';
    thresholdRange.disabled = !uniform;
    document.getElementById('threshold-label-text').textContent = uniform ? 'Institution-wide threshold' : 'Cluster thresholds';
    thresholdOutput.textContent = uniform ? '$' + threshold.toLocaleString('en-US') : '$28k / $5k';

    var traderAlerts = countAbove(traderValues, traderThreshold);
    var employeeAlerts = countAbove(employeeValues, employeeThreshold);
    lightBars('trader', traderValues, traderThreshold);
    lightBars('employee', employeeValues, employeeThreshold);
    showCount(document.querySelector('[data-trader-result]'), traderAlerts);
    showCount(document.querySelector('[data-employee-result]'), employeeAlerts);
    // Every sentence follows from the counts above, so the words hold at each slider position.
    setText(document.querySelector('[data-trader-copy]'), !uniform ? 'Ordinary activity fits its behavioural group.'
      : traderAlerts > 1 ? 'Legitimate activity repeatedly enters the queue.' : 'Legitimate activity still enters the queue.');
    setText(document.querySelector('[data-employee-copy]'), !uniform ? 'The change is visible against a quieter baseline.'
      : employeeAlerts ? 'The material change crosses the global line.' : 'A material change remains below the global line.');
    setText(document.querySelector('[data-risk-state]'), !uniform ? 'Cluster-sensitive thresholds reduce noise while revealing meaningful change.'
      : employeeAlerts ? 'Catching the change means flooding the queue with noise.'
      : traderAlerts > 1 ? 'One threshold creates noise and a blind spot at the same time.' : 'A higher line cuts noise but keeps the blind spot.');
    // The slider speaks the outcome along with its value, since the charts are visual.
    var spoken = function (count) { return count + (count === 1 ? ' alert' : ' alerts'); };
    thresholdRange.setAttribute('aria-valuetext', '$' + threshold.toLocaleString('en-US') + ': Market trader ' + spoken(traderAlerts) + ', Salaried employee ' + spoken(employeeAlerts));
  }
  if (thresholdRange) {
    var thresholdLab = thresholdRange.closest('.threshold-lab');
    thresholdRange.addEventListener('input', function () { thresholdLab.classList.add('is-dragging'); updateThresholds(); });
    thresholdRange.addEventListener('change', function () { thresholdLab.classList.remove('is-dragging'); });
    document.querySelectorAll('[data-threshold-mode]').forEach(function (button) {
      button.addEventListener('click', function () {
        glide(document.querySelector('[data-threshold-mode].active'), button);
        thresholdLab.classList.remove('is-dragging');
        thresholdMode = button.dataset.thresholdMode;
        document.querySelectorAll('[data-threshold-mode]').forEach(function (item) {
          var active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        updateThresholds();
      });
    });
    updateThresholds();
  }

  var ruleBundles = {
    structuring: [
      { name: 'Structured cash deposits', summary: 'Repeated deposits beneath a review threshold.', description: 'Detect repeated cash deposits beneath a reporting or review threshold within a defined period.', window: '7 days', measure: 'Cumulative cash value', applied: 'Behavioural Cluster B', output: 'Create case' },
      { name: 'Cash-in, rapid cash-out', summary: 'Cash is followed by fast outgoing movement.', description: 'Identify accounts where a high proportion of deposited cash leaves within a short period.', window: '48 hours', measure: 'Cash-to-outflow ratio', applied: 'Cash-intensive clusters', output: 'Create case + link analysis' },
      { name: 'Related-account deposits', summary: 'Cash activity distributed across connected accounts.', description: 'Aggregate deposits across accounts connected by ownership, device or known relationship.', window: '14 days', measure: 'Network cash value', applied: 'Linked account group', output: 'Create network case' }
    ],
    velocity: [
      { name: 'Rapid movement after credit', summary: 'Incoming funds leave unusually quickly.', description: 'Detect when a material share of incoming value exits the account inside the configured window.', window: '24 hours', measure: 'Percentage of funds transferred', applied: 'Behavioural Cluster B', output: 'Create case + link analysis' },
      { name: 'Beneficiary velocity', summary: 'Unusual growth in distinct beneficiaries.', description: 'Compare beneficiary count and transaction frequency with the customer’s behavioural baseline.', window: '30 days', measure: 'Distinct beneficiaries', applied: 'All customer clusters', output: 'Create alert' },
      { name: 'Transaction burst', summary: 'Concentrated activity in a short period.', description: 'Identify a burst of transactions that is inconsistent with the customer’s normal timing and frequency.', window: '2 hours', measure: 'Count and aggregate value', applied: 'Selected products', output: 'Create alert' }
    ],
    counterparty: [
      { name: 'New high-value beneficiary', summary: 'Material payment to a new relationship.', description: 'Detect high-value activity involving a beneficiary not previously observed for the customer.', window: '90-day lookback', measure: 'Value to new beneficiary', applied: 'Risk-rated clusters', output: 'Create case' },
      { name: 'Geographic risk concentration', summary: 'Activity concentrates in configured markets.', description: 'Measure the frequency and value of activity involving institution-defined elevated-risk jurisdictions.', window: '30 days', measure: 'Country exposure', applied: 'Cross-border products', output: 'Create alert' },
      { name: 'Counterparty concentration', summary: 'Unexpected dependence on one recipient.', description: 'Identify material concentration of outgoing value to a counterparty outside the customer’s normal profile.', window: '30 days', measure: 'Share of outgoing value', applied: 'Business clusters', output: 'Create case' }
    ],
    behaviour: [
      { name: 'Dormant account reactivation', summary: 'Inactive account returns with material activity.', description: 'Detect renewed activity after a configured period of dormancy, weighted by value and channel.', window: '180-day lookback', measure: 'Dormancy + new activity', applied: 'Dormant accounts', output: 'Create case' },
      { name: 'Material baseline deviation', summary: 'Value or frequency changes unexpectedly.', description: 'Compare recent activity with the behavioural range expected for the customer’s assigned cluster.', window: '30 days', measure: 'Deviation from peer baseline', applied: 'All customer clusters', output: 'Create alert' },
      { name: 'Unexpected channel change', summary: 'Activity shifts to an unfamiliar channel.', description: 'Detect a material change in the channels, transaction types or timing used by the customer.', window: '14 days', measure: 'Channel-mix change', applied: 'Selected portfolios', output: 'Create alert' }
    ],
    network: [
      { name: 'Shared device network', summary: 'Multiple accounts use common device signals.', description: 'Connect accounts using the same device or network identifiers and evaluate their combined activity.', window: '30 days', measure: 'Shared identifiers', applied: 'Linked account group', output: 'Create network case' },
      { name: 'Fan-in and fan-out', summary: 'Many senders converge before funds disperse.', description: 'Identify collection accounts receiving from many sources and rapidly distributing funds onward.', window: '72 hours', measure: 'Network direction and velocity', applied: 'All accounts', output: 'Create network case' },
      { name: 'Circular movement', summary: 'Funds return through connected accounts.', description: 'Surface repeated circular flows that are only observable across the relationship network.', window: '14 days', measure: 'Closed transaction paths', applied: 'Linked account group', output: 'Escalate network' }
    ],
    custom: [
      { name: 'Institution-authored scenario', summary: 'Translate internal policy into a governed rule.', description: 'Configure a named scenario using the institution’s data, risk assessment and approval process.', window: 'Institution defined', measure: 'Configurable parameters', applied: 'Selected portfolio', output: 'Configurable workflow' },
      { name: 'Market-specific reporting rule', summary: 'Reflect local reporting and risk requirements.', description: 'Tailor thresholds, reference periods and outputs for the institution’s market and licence.', window: 'Market defined', measure: 'Local scenario criteria', applied: 'Market portfolio', output: 'Regulatory workflow' },
      { name: 'Portfolio-specific calibration', summary: 'Tune one scenario for different populations.', description: 'Apply different approved parameters to products or behavioural clusters without losing rule lineage.', window: 'Scenario defined', measure: 'Cluster-sensitive threshold', applied: 'Selected cluster', output: 'Create alert or case' }
    ]
  };
  var ruleList = document.getElementById('rule-list');
  var detailParts = document.querySelectorAll('#rule-name,#rule-description,#rule-window,#rule-measure,#rule-applied,#rule-output');

  function showRule(rule, selectedButton) {
    ruleList.querySelectorAll('.rule-option').forEach(function (item) { 
      item.classList.toggle('active', item === selectedButton);
      item.setAttribute('aria-pressed', String(item === selectedButton));
    });
    document.getElementById('rule-name').textContent = rule.name;
    document.getElementById('rule-description').textContent = rule.description;
    document.getElementById('rule-window').textContent = rule.window;
    document.getElementById('rule-measure').textContent = rule.measure;
    document.getElementById('rule-applied').textContent = rule.applied;
    document.getElementById('rule-output').textContent = rule.output;
  }

  function renderBundle(key) {
    ruleList.innerHTML = '';
    ruleBundles[key].forEach(function (rule, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'rule-option' + (index === 0 ? ' active' : '');
      var name = document.createElement('b');
      var summary = document.createElement('span');
      name.textContent = rule.name;
      summary.textContent = rule.summary;
      button.append(name, summary);
      button.addEventListener('click', function () {
        if (button.classList.contains('active')) return;
        showRule(rule, button);
        refresh(detailParts, 25);
      });
      ruleList.appendChild(button);
    });
    showRule(ruleBundles[key][0], ruleList.firstElementChild);
  }
  if (ruleList) {
    var ruleTabs = Array.from(document.querySelectorAll('[data-rule-tab]'));
    wireTabs(ruleTabs, function (tab) {
      var previous = ruleTabs.filter(function (item) { return item.getAttribute('aria-selected') === 'true'; })[0];
      if (previous === tab) return;
      markTab(ruleTabs, tab);
      glide(previous, tab);
      document.getElementById('rule-panel').setAttribute('aria-labelledby', tab.id);
      renderBundle(tab.dataset.ruleTab);
      refresh(ruleList.children, 50);
      refresh(detailParts, 25);
    });
    renderBundle('structuring');
  }

  var sandboxTabs = Array.from(document.querySelectorAll('[data-sandbox-tab]'));
  var sandboxViews = Array.from(document.querySelectorAll('[data-sandbox-view]'));
  var sandboxMain = document.querySelector('.sandbox-main');
  var sandboxRuns = {};
  if (canAnimate()) sandboxViews.forEach(function (view, index) { sandboxRuns[view.dataset.sandboxView] = sandboxRun(view, index > 0); });
  function selectSandboxView(tab) {
    var target = tab.dataset.sandboxTab;
    var previous = sandboxTabs.filter(function (item) { return item.getAttribute('aria-selected') === 'true'; })[0];
    if (previous === tab) return;
    var height = sandboxMain.getBoundingClientRect().height;
    markTab(sandboxTabs, tab);
    glide(previous, tab);
    if (sandboxRuns[previous.dataset.sandboxTab]) sandboxRuns[previous.dataset.sandboxTab].settle();
    sandboxViews.forEach(function (view) {
      var active = view.dataset.sandboxView === target;
      view.hidden = !active;
      view.classList.toggle('active', active);
      if (active) refresh([view.querySelector('.sandbox-head')]);
    });
    if (!sandboxRuns[target] || reduceMotion) return;
    sandboxRuns[target].play();
    sandboxMain.getAnimations().forEach(function (animation) { animation.cancel(); });
    var next = sandboxMain.getBoundingClientRect().height;
    if (Math.abs(next - height) > 1) sandboxMain.animate([{ height: height + 'px', overflow: 'hidden' }, { height: next + 'px', overflow: 'hidden' }], { duration: 360, easing: EASE_OUT });
  }
  wireTabs(sandboxTabs, selectSandboxView);

  // Network: read every account, find what three of them share, close the loop, then open one case.
  var networkPanel = document.querySelector('.network-panel');
  if (networkPanel && canAnimate()) networkRun(networkPanel);
  function networkRun(panel) {
    var READ = 1300, LINKS = [1400, 2000, 2600], LOOP = 3050, LASSO = 3500, FOUND = 4000, END = 4500;
    var status = panel.querySelector('.network-scan-status span');
    var summary = document.querySelectorAll('.network-summary>*');
    var finals = [status].concat(Array.from(summary)).map(function (node) { return node.textContent; });
    var drawings = Array.from(panel.querySelectorAll('svg[class^="net-"]'));
    var shown = function () { return drawings.filter(function (svg) { return window.getComputedStyle(svg).display !== 'none'; })[0]; };
    var current = shown(), edges = [];
    var run = createRun({
      root: panel, button: panel.querySelector('.run-control'), restLabel: 'Replay', name: 'network investigation', duration: END,
      build: function (add) {
        current = shown();
        var one = function (selector) { return current.querySelector(selector); };
        var height = current.viewBox.baseVal.height;
        edges = ['ab', 'bc', 'ca'].map(function (key) {
          var path = one('.edge-' + key);
          return { node: path, total: path.getTotalLength() };
        });
        add(one('.network-scan-line'), [{ transform: 'none', opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .92 }, { transform: 'translateY(' + height + 'px)', opacity: 0 }], 0, READ, { fill: 'none', easing: 'linear' });
        current.querySelectorAll('.net-account').forEach(function (account) {
          var circle = account.querySelector('circle');
          var read = READ * account.transform.baseVal.getItem(0).matrix.f / height;
          if (account.classList.contains('linked')) add(circle, [{ fill: '#141a58', stroke: 'rgba(255,255,255,.4)' }, {}], LINKS[0] + 100, 450);
          add(circle, [{ stroke: '#00B2FA', transform: 'scale(1.05)' }, { stroke: 'rgba(255,255,255,.4)', transform: 'none' }], read, 600, { fill: 'none' });
        });
        // Each shared signal appears just before the link it explains; the third link closes the circle.
        current.querySelectorAll('.network-signals>g').forEach(function (signal, i) { add(signal, [{ opacity: 0 }, { opacity: 1 }], LINKS[i] - 50, 350); });
        edges.forEach(function (edge, i) {
          add(edge.node, [{ strokeDasharray: edge.total, strokeDashoffset: edge.total }, { strokeDasharray: edge.total, strokeDashoffset: 0 }], LINKS[i] + 100, 450, { easing: EASE_IN_OUT });
        });
        add(one('.network-lasso path'), [{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], LASSO, 600);
        add(one('.network-lasso text'), [{ opacity: 0 }, { opacity: 1 }], FOUND - 100, 400);
      },
      tick: function (time) {
        setText(status, time === 0 ? 'Relationship scan ready' : time < FOUND ? 'Scanning relationship signals…' : finals[0]);
        setText(summary[0], time < FOUND ? 'Scanning 6 individual accounts' : finals[1]);
        setText(summary[1], time < FOUND ? 'Comparing devices, counterparties and fund movement' : finals[2]);
        // One payment goes all the way round and returns to where it began.
        var p = progress(time, LOOP, 1200) * 3, courier = current.querySelector('.network-courier');
        var edge = edges[Math.min(2, Math.floor(p))];
        var point = edge.node.getPointAtLength(edge.total * (p === 3 ? 1 : p % 1));
        courier.setAttribute('cx', point.x); courier.setAttribute('cy', point.y);
        courier.style.opacity = p > 0 && p < 3 ? 1 : 0;
      },
      settle: function () {
        [status].concat(Array.from(summary)).forEach(function (node, i) { setText(node, finals[i]); });
        drawings.forEach(function (svg) { svg.querySelector('.network-courier').style.opacity = 0; });
      }
    });
    window.addEventListener('resize', function () { if (shown() !== current) { current = shown(); run.settle(); } });
  }
})();
