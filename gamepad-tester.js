/* Live browser Gamepad API tester for FirmshiftLabs (100% client-side, zero network). */
(function () {
  var BTN_LABELS = [
    'A', 'B', 'X', 'Y',
    'LB', 'RB', 'LT', 'RT',
    'View', 'Menu', 'L3', 'R3',
    'Up', 'Down', 'Left', 'Right',
    'Guide'
  ];

  var el = {
    status: document.getElementById('gt-status'),
    name: document.getElementById('gt-name'),
    hz: document.getElementById('gt-hz'),
    ms: document.getElementById('gt-ms'),
    btnReset: document.getElementById('gt-reset-trail'),
    btnVibe: document.getElementById('gt-vibe'),
    lsDot: document.getElementById('gt-ls-dot'),
    rsDot: document.getElementById('gt-rs-dot'),
    lsTrail: document.getElementById('gt-ls-trail'),
    rsTrail: document.getElementById('gt-rs-trail'),
    lsCoords: document.getElementById('gt-ls-coords'),
    rsCoords: document.getElementById('gt-rs-coords'),
    ltBar: document.getElementById('gt-lt-bar'),
    rtBar: document.getElementById('gt-rt-bar'),
    ltVal: document.getElementById('gt-lt-val'),
    rtVal: document.getElementById('gt-rt-val'),
    grid: document.getElementById('gt-buttons')
  };

  if (!el.grid) return;

  var btnNodes = [];
  for (var i = 0; i < BTN_LABELS.length; i++) {
    var d = document.createElement('div');
    d.className = 'gt-btn-pill';
    d.textContent = BTN_LABELS[i];
    el.grid.appendChild(d);
    btnNodes.push(d);
  }

  var rafId = null;
  var activeIndex = -1;
  var lastTs = 0;
  var deltas = [];
  var lsPts = [];
  var rsPts = [];
  var MAX_TRAIL = 120;

  function tr(key, fallback) {
    if (window.FirmshiftI18n && window.FirmshiftI18n.t) {
      return window.FirmshiftI18n.t(key) || fallback;
    }
    return fallback;
  }

  function formatStick(x, y) {
    return 'X: ' + x.toFixed(3) + '  Y: ' + y.toFixed(3);
  }

  function updateTrail(pts, poly, cx, cy) {
    if (pts.length > MAX_TRAIL) pts.shift();
    poly.setAttribute('points', pts.join(' '));
    var last = pts[pts.length - 1];
    if (!last) return;
    var xy = last.split(',');
    return [parseFloat(xy[0]), parseFloat(xy[1])];
  }

  function setIdle() {
    el.status.classList.remove('connected');
    el.status.textContent = tr('tester.idle', 'No controller detected');
    el.name.textContent = tr('tester.hint', 'Plug in a controller via USB or wireless and press any button.');
    el.hz.textContent = '0 Hz';
    el.ms.textContent = '0.0 ms';
    el.btnVibe.disabled = true;
    for (var i = 0; i < btnNodes.length; i++) {
      btnNodes[i].classList.remove('pressed');
    }
  }

  function findGamepad() {
    if (!navigator.getGamepads) return null;
    var pads = navigator.getGamepads();
    if (!pads) return null;
    if (activeIndex >= 0 && pads[activeIndex] && pads[activeIndex].connected) {
      return pads[activeIndex];
    }
    for (var i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        activeIndex = i;
        return pads[i];
      }
    }
    return null;
  }

  function tick() {
    if (document.hidden) {
      rafId = window.requestAnimationFrame(tick);
      return;
    }
    var gp = findGamepad();
    if (!gp) {
      activeIndex = -1;
      rafId = null;
      setIdle();
      return;
    }

    el.status.classList.add('connected');
    el.status.textContent = tr('tester.connected', 'Connected');
    el.name.textContent = gp.id;
    el.btnVibe.disabled = !(gp.vibrationActuator && typeof gp.vibrationActuator.playEffect === 'function');

    if (gp.timestamp && gp.timestamp !== lastTs) {
      if (lastTs > 0) {
        var dt = gp.timestamp - lastTs;
        if (dt > 0.2 && dt < 200) {
          deltas.push(dt);
          if (deltas.length > 40) deltas.shift();
          var sum = 0;
          for (var j = 0; j < deltas.length; j++) sum += deltas[j];
          var avg = sum / deltas.length;
          el.ms.textContent = avg.toFixed(1) + ' ms';
          el.hz.textContent = Math.round(1000 / avg) + ' Hz';
        }
      }
      lastTs = gp.timestamp;
    }

    var lx = gp.axes[0] || 0;
    var ly = gp.axes[1] || 0;
    var rx = gp.axes[2] || 0;
    var ry = gp.axes[3] || 0;

    var lxSvg = 80 + lx * 60;
    var lySvg = 80 + ly * 60;
    var rxSvg = 80 + rx * 60;
    var rySvg = 80 + ry * 60;

    el.lsDot.setAttribute('cx', lxSvg.toFixed(1));
    el.lsDot.setAttribute('cy', lySvg.toFixed(1));
    el.rsDot.setAttribute('cx', rxSvg.toFixed(1));
    el.rsDot.setAttribute('cy', rySvg.toFixed(1));

    var lKey = lxSvg.toFixed(1) + ',' + lySvg.toFixed(1);
    if (lsPts[lsPts.length - 1] !== lKey) {
      lsPts.push(lKey);
      updateTrail(lsPts, el.lsTrail);
    }
    var rKey = rxSvg.toFixed(1) + ',' + rySvg.toFixed(1);
    if (rsPts[rsPts.length - 1] !== rKey) {
      rsPts.push(rKey);
      updateTrail(rsPts, el.rsTrail);
    }

    el.lsCoords.textContent = formatStick(lx, ly);
    el.rsCoords.textContent = formatStick(rx, ry);

    var lt = gp.buttons[6] ? gp.buttons[6].value : 0;
    var rt = gp.buttons[7] ? gp.buttons[7].value : 0;
    el.ltBar.style.width = (lt * 100).toFixed(1) + '%';
    el.rtBar.style.width = (rt * 100).toFixed(1) + '%';
    el.ltVal.textContent = Math.round(lt * 100) + '%';
    el.rtVal.textContent = Math.round(rt * 100) + '%';

    for (var b = 0; b < btnNodes.length; b++) {
      var pressed = gp.buttons[b] ? (gp.buttons[b].pressed || gp.buttons[b].value > 0.15) : false;
      btnNodes[b].classList.toggle('pressed', pressed);
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener('gamepadconnected', function (e) {
    activeIndex = e.gamepad.index;
    lastTs = 0;
    deltas = [];
    startLoop();
  });

  window.addEventListener('gamepaddisconnected', function () {
    var next = findGamepad();
    if (!next) {
      activeIndex = -1;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      setIdle();
    }
  });

  if (el.btnReset) {
    el.btnReset.addEventListener('click', function () {
      lsPts = [];
      rsPts = [];
      el.lsTrail.setAttribute('points', '');
      el.rsTrail.setAttribute('points', '');
    });
  }

  if (el.btnVibe) {
    el.btnVibe.addEventListener('click', function () {
      var gp = findGamepad();
      if (!gp || !gp.vibrationActuator || typeof gp.vibrationActuator.playEffect !== 'function') return;
      gp.vibrationActuator.playEffect('dual-rumble', {
        startDelay: 0,
        duration: 280,
        weakMagnitude: 0.7,
        strongMagnitude: 0.7
      }).catch(function () {});
    });
  }

  window.FirmshiftTester = {
    refreshLabels: function () {
      if (activeIndex < 0) setIdle();
      else el.status.textContent = tr('tester.connected', 'Connected');
    }
  };

  setIdle();
  if (findGamepad()) startLoop();
})();
