/* 粒子場、游標、音效 / particle field, cursor, sound */
(function () {
  const cv = document.getElementById('field');
  const ctx = cv.getContext('2d');
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, P = [], targets = null, ripples = [];
  const ptr = { x: -9999, y: -9999, vx: 0, vy: 0, down: false, active: false, hand: false };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEF_PAL = ['#3fffd2', '#ff4fa3', '#7da2ff', '#ffffff'];
  let palette = DEF_PAL;
  let tint = null;

  function resize() {
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(1800, Math.floor(W * H / 900));
    while (P.length < n) P.push(mk());
    P.length = n;
    if (targets && lastText) setText(lastText, lastOpts);
  }
  function mk() {
    return { x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: null, ty: null,
      c: palette[(Math.random() * palette.length) | 0], s: Math.random() * 1.6 + .4, ph: Math.random() * 6.28 };
  }

  // 以文字形成粒子目標 / sample text into particle targets
  let lastText = null, lastOpts = null;
  function setText(str, opts = {}) {
    lastText = str; lastOpts = opts;
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const o = off.getContext('2d');
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
    let fs = H * (opts.h || .5);
    o.font = `900 ${fs}px "Space Grotesk","Noto Sans TC",sans-serif`;
    const mw = W * (opts.maxW || .9), tw = o.measureText(str).width;
    if (tw > mw) { fs *= mw / tw; o.font = `900 ${fs}px "Space Grotesk","Noto Sans TC",sans-serif`; }
    o.fillText(str, W * (opts.x || .5), H * (opts.y || .42));
    const d = o.getImageData(0, 0, W, H).data, pts = [];
    const step = Math.max(4, Math.round(fs / 55));
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    pts.sort(() => Math.random() - .5);
    targets = pts;
    P.forEach((p, i) => { const t = pts[i]; if (t && i < pts.length) { p.tx = t[0]; p.ty = t[1]; } else { p.tx = p.ty = null; } });
  }
  function clearText() { targets = null; lastText = null; P.forEach(p => { p.tx = p.ty = null; }); }
  function burst(x, y, color) {
    ripples.push({ x, y, r: 0, a: 1, c: color || palette[0] });
    P.forEach(p => {
      const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1;
      if (d < 260) { const f = (260 - d) / 260 * 14; p.vx += dx / d * f; p.vy += dy / d * f; }
    });
  }

  let t = 0;
  function frame() {
    t += 1;
    ctx.fillStyle = 'rgba(5,6,10,.28)';
    ctx.fillRect(0, 0, W, H);
    const R = ptr.hand ? 170 : 120;
    for (const p of P) {
      if (p.tx != null) {
        p.vx += (p.tx - p.x) * .012; p.vy += (p.ty - p.y) * .012;
        p.vx *= .86; p.vy *= .86;
      } else {
        p.vx += Math.cos(p.ph + t * .004 + p.y * .003) * .03;
        p.vy += Math.sin(p.ph + t * .003 + p.x * .003) * .03;
        p.vx *= .97; p.vy *= .97;
      }
      if (ptr.active) {
        const dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, f = (R - d) / R;
          if (ptr.down) { p.vx -= dx / d * f * 1.6; p.vy -= dy / d * f * 1.6; }
          else { p.vx += dx / d * f * 2.2 + ptr.vx * .04 * f; p.vy += dy / d * f * 2.2 + ptr.vy * .04 * f; }
        }
      }
      p.x += p.vx; p.y += p.vy;
      if (p.tx == null) {
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
      }
      const sp = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
      ctx.fillStyle = tint && p.tx == null && p.c !== '#ffffff' ? tint : p.c;
      ctx.globalAlpha = p.tx != null ? .9 : .35 + sp * .6;
      const s = p.s * (1 + sp * 1.5);
      ctx.fillRect(p.x, p.y, s, s);
    }
    // 游標附近連線 / constellation lines near pointer
    if (ptr.active) {
      ctx.globalAlpha = 1; ctx.lineWidth = .6;
      const near = [];
      for (const p of P) { if (Math.abs(p.x - ptr.x) < 150 && Math.abs(p.y - ptr.y) < 150) { near.push(p); if (near.length > 60) break; } }
      for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
        const a = near[i], b = near[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 48) { ctx.strokeStyle = `rgba(63,255,210,${(1 - d / 48) * .5})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
    }
    ripples = ripples.filter(r => r.a > 0.02);
    for (const r of ripples) {
      r.r += 9; r.a *= .93;
      ctx.globalAlpha = r.a; ctx.strokeStyle = r.c; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 6.283); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ptr.vx *= .8; ptr.vy *= .8;
    requestAnimationFrame(frame);
  }

  // 游標 / custom cursor
  const cur = document.getElementById('cursor');
  function move(x, y, hand) {
    ptr.vx = x - ptr.x; ptr.vy = y - ptr.y;
    if (Math.abs(ptr.vx) > 200) ptr.vx = ptr.vy = 0;
    ptr.x = x; ptr.y = y; ptr.active = true; ptr.hand = !!hand;
    cur.style.transform = `translate(${x}px,${y}px)`;
    cur.classList.toggle('hand', !!hand);
    const el = document.elementFromPoint(x, y);
    const hot = el && el.closest('a,button,.card,[data-sfx]');
    cur.classList.toggle('hot', !!hot);
    if (hot && hot !== lastHot) { SFX.tick(); }
    SFX.steer(x / W, y / H, Math.hypot(ptr.vx, ptr.vy));
    lastHot = hot;
  }
  let lastHot = null;
  addEventListener('pointermove', e => { if (!ptr.handLock) move(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', e => { ptr.down = true; cur.classList.add('press'); });
  addEventListener('pointerup', e => { ptr.down = false; cur.classList.remove('press'); });
  addEventListener('click', e => { burst(e.clientX, e.clientY, tint || undefined); SFX.blip(); });
  addEventListener('pointerleave', () => { ptr.active = false; });
  addEventListener('resize', resize);

  // 音效：第一次點擊或按鍵後自動開啟（瀏覽器規定），可用右上角按鈕靜音
  // Sound: starts on the first click/key (browser rule); the top-right button mutes it
  const SFX = (() => {
    let ac = null, master = null, idle = null, pad = null, on = localStorage.getItem('iipt-sound') !== 'off', started = false;
    const scale = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880];
    function init() {
      if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = on ? 1 : 0;
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 8; comp.attack.value = .003; comp.release.value = .2;
      const out = ac.createGain(); out.gain.value = 2.2; // 壓縮後放大音量 / make-up gain after the compressor
      // 簡單回聲 / simple echo
      const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain();
      dl.delayTime.value = .28; fb.gain.value = .32; wet.gain.value = .35;
      idle = ac.createGain(); idle.gain.value = 1;
      master.connect(idle).connect(comp); comp.connect(out).connect(ac.destination);
      idle.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(comp); // 回聲也經過閒置淡出 / echo also goes through the idle fade
      // 環境長音：C 大調和弦的持續音墊，緩慢呼吸；濾波器跟著游標改變音色
      // Ambient drone: a sustained C-major pad that slowly breathes; its filter follows the pointer
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 4;
      const g = ac.createGain(); g.gain.value = 0;
      const voices = [[65.41, 'sine', .9], [98, 'sawtooth', .35], [98.4, 'sawtooth', .35], [130.81, 'sawtooth', .3], [131.3, 'sawtooth', .3],
        [164.81, 'triangle', .5], [196, 'triangle', .45], [261.63, 'triangle', .25]];
      const oscs = voices.map(([fr, type, lv]) => {
        const o = ac.createOscillator(), vg = ac.createGain(); o.type = type; o.frequency.value = fr; vg.gain.value = lv;
        o.connect(vg).connect(f); o.start(); return o;
      });
      // 緩慢呼吸的 LFO / slow LFO on the filter and volume
      const lfo = ac.createOscillator(), lfoAmt = ac.createGain(); lfo.frequency.value = .07; lfoAmt.gain.value = 450;
      lfo.connect(lfoAmt).connect(f.frequency); lfo.start();
      const trem = ac.createOscillator(), tremAmt = ac.createGain(); trem.frequency.value = .11; tremAmt.gain.value = .025;
      trem.connect(tremAmt).connect(g.gain); trem.start();
      // 高頻閃爍層 / high shimmer layer
      const sh = ac.createGain(); sh.gain.value = .03;
      [1046.5, 1568, 2093].forEach((fr, k) => {
        const o = ac.createOscillator(), a = ac.createGain(), m = ac.createOscillator(), ma = ac.createGain();
        o.frequency.value = fr; a.gain.value = 0; m.frequency.value = .13 + k * .07; ma.gain.value = .5;
        m.connect(ma).connect(a.gain); o.connect(a).connect(sh); o.start(); m.start();
      });
      sh.connect(master);
      f.connect(g).connect(master);
      g.gain.linearRampToValueAtTime(.11, ac.currentTime + 2);
      pad = { f, g, sh, oscs };
      // 和弦每 9 秒緩慢滑到下一個 / glide to the next chord every 9 s
      setInterval(() => setChord(chordIx + 1), 9000);
    }
    function tone(fr, d, type = 'sine', vol = .3, when = 0) {
      if (!on || !ac) return;
      const t = ac.currentTime + when, o = ac.createOscillator(), v = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(fr, t);
      v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + .01); v.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(v).connect(master); o.start(t); o.stop(t + d + .05);
    }
    const pick = () => scale[(Math.random() * scale.length) | 0];
    // 長音和弦進行 C → Am → F → G（與互動短音同調）/ drone progression, same key as the short tones
    const CHORDS = [
      [65.41, 98, 98.4, 130.81, 131.3, 164.81, 196, 246.94],
      [55, 82.41, 82.7, 110, 110.4, 130.81, 164.81, 196],
      [87.31, 130.81, 131.2, 174.61, 175.1, 220, 261.63, 329.63],
      [98, 146.83, 147.3, 196, 196.6, 246.94, 293.66, 329.63]
    ];
    let chordIx = 0;
    function setChord(i) {
      chordIx = ((i % CHORDS.length) + CHORDS.length) % CHORDS.length;
      if (!pad) return;
      const t = ac.currentTime;
      pad.oscs.forEach((o, k) => o.frequency.setTargetAtTime(CHORDS[chordIx][k], t, 1.2));
    }
    // 每次使用者操作都嘗試喚醒音訊（Safari 只接受 click / touchend / keydown 等事件）
    // Try to unlock audio on every user gesture; Safari only accepts some event types
    function first(e) {
      if (e && e.target && e.target.closest && e.target.closest('#soundBtn')) return;
      init();
      if (ac.state === 'suspended') ac.resume();
      if (started) return;
      started = true;
      // 播一個無聲的短音，讓 iOS / Safari 解鎖 / silent blip unlocks iOS & Safari
      const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0);
      if (on) { [0, 4, 7].forEach((k, n) => tone(scale[k % scale.length], .9, 'triangle', .35, n * .09 + .05)); }
      window.dispatchEvent(new CustomEvent('iipt-sound', { detail: on }));
    }
    // 閒置淡出：30 秒沒有操作，聲音慢慢淡出；一動就淡入
    // Idle fade: after 30 s with no input the sound fades out, and fades back in on any input
    const IDLE_MS = (+new URLSearchParams(location.search).get('idle') || 30) * 1000; // ?idle=秒數 可測試 / ?idle=seconds for testing
    let lastAct = Date.now(), faded = false;
    let lx = -1, ly = -1;
    function activity(e) {
      // 忽略極小的游標抖動 / ignore tiny pointer jitter
      if (e && e.type === 'pointermove') { if (Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly) < 3) return; lx = e.clientX; ly = e.clientY; }
      lastAct = Date.now();
      if (faded && idle) { faded = false; idle.gain.cancelScheduledValues(ac.currentTime); idle.gain.setTargetAtTime(1, ac.currentTime, .5); }
    }
    setInterval(() => {
      if (!idle || faded || Date.now() - lastAct < IDLE_MS) return;
      faded = true; idle.gain.cancelScheduledValues(ac.currentTime); idle.gain.setTargetAtTime(0, ac.currentTime, 1.5);
    }, 1000);
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev => addEventListener(ev, activity, { passive: true }));
    ['pointerdown', 'mousedown', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, first, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', () => { if (ac && !document.hidden && ac.state !== 'running' && started) ac.resume(); });
    return {
      set(v) {
        on = v; localStorage.setItem('iipt-sound', v ? 'on' : 'off'); init(); if (ac.state === 'suspended') ac.resume(); started = true;
        master.gain.setTargetAtTime(v ? 1 : 0, ac.currentTime, .05);
        if (v) tone(659.3, .4, 'triangle', .4);
      },
      get on() { return on; },
      get state() { return ac ? ac.state : 'none'; },
      get faded() { return faded; },
      setChord(i) { setChord(i); },
      tick() { tone(pick() * 2, .1, 'square', .14); },
      blip() { tone(pick(), .6, 'triangle', .5); tone(pick() * 2, .4, 'sine', .25, .05); },
      chord() { const r = (Math.random() * 5) | 0; [0, 2, 4].forEach((k, n) => tone(scale[r + k], 1.1, 'triangle', .32, n * .07)); },
      // 游標位置控制環境音音色 / pointer shapes the ambient tone
      steer(x, y, speed) {
        if (ptr.hand) activity();
        if (!pad || !on) return;
        const t = ac.currentTime;
        pad.f.frequency.setTargetAtTime(500 + x * 2800, t, .15);
        pad.f.Q.setTargetAtTime(2 + (1 - y) * 12, t, .2);
        pad.g.gain.setTargetAtTime(.11 + Math.min(.08, speed * .005), t, .3);
        pad.sh.gain.setTargetAtTime(.02 + (1 - y) * .05, t, .3);
      }
    };
  })();

  // 換課程時更換粒子顏色 / recolour particles per course
  function setPalette(pal) { palette = pal || DEF_PAL; P.forEach(p => { p.c = palette[(Math.random() * palette.length) | 0]; }); }
  window.FX = { setText, clearText, burst, move, ptr, SFX, setPalette, setTint(c) { tint = c; } };
  resize();
  if (!reduced) frame(); else { ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, W, H); }
})();
