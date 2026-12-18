/* 網站主程式 / main app: routing, rendering, language */
(function () {
  const Y = window.IIPT.years;
  const YEARS = window.IIPT_YEARS.filter(y => Y[y]);
  const app = document.getElementById('app');
  const detail = document.getElementById('detail');
  let lang = localStorage.getItem('iipt-lang2') || 'both'; // both | zh | en
  let filter = 'all', cdTimer = null, cur = null;

  const tl = (lg, k, vars) => { let s = (I18N[lg][k] ?? k); if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };
  const T = (k, vars) => tl(lang === 'en' ? 'en' : 'zh', k, vars);
  const L = o => (o && typeof o === 'object') ? (o[lang === 'en' ? 'en' : 'zh'] ?? o.zh ?? o.en) : (o ?? '');
  const other = () => lang === 'en' ? 'zh' : 'en';
  // 中英對照：中文在上、英文在下 / bilingual: Chinese first, English under it
  const TB = (k, vars) => lang === 'both' ? `${tl('zh', k, vars)}<span class="en2" lang="en">${tl('en', k, vars)}</span>` : T(k, vars);
  const LB = o => { if (lang !== 'both' || !o || typeof o !== 'object' || o.zh === o.en) return esc(L(o)); return `${esc(o.zh)}<span class="en2" lang="en">${esc(o.en)}</span>`; };
  const altTitle = w => lang === 'both' ? '' : esc(w.title[other()]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const paras = s => esc(s).split(/\n\s*\n/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
  const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600); };
  window.IIPT.toast = toast; window.IIPT.T = k => T(k);

  // 亂碼解碼效果 / text scramble
  const GLYPHS = '!<>-_\\/[]{}—=+*^?#░▒▓01';
  function scramble(el) {
    const final = el.dataset.text || el.textContent; el.dataset.text = final;
    let f = 0; const len = final.length;
    cancelAnimationFrame(el._raf);
    const step = () => {
      f++;
      el.textContent = [...final].map((ch, i) => (i < f / 2 || ch === ' ') ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join('');
      if (f / 2 < len) el._raf = requestAnimationFrame(step);
    };
    step();
  }

  function applyStatic() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.body.classList.toggle('lang-zh', lang !== 'en'); document.body.classList.toggle('lang-both', lang === 'both');
    document.querySelectorAll('[data-i18n]').forEach(el => el.innerHTML = (el.closest('.tools,.brand') ? T(el.dataset.i18n) : TB(el.dataset.i18n)));
    const [a, b, c] = document.querySelectorAll('#langBtn span');
    a.classList.toggle('on', lang === 'both'); b.classList.toggle('on', lang === 'zh'); c.classList.toggle('on', lang === 'en');
    document.getElementById('yearNow').textContent = '© ' + new Date().getFullYear();
    const latest = Y[YEARS[0]];
    document.getElementById('nav').innerHTML =
      `<a href="#/${latest.year}/works">${TB('navWorks')}</a><a href="#/${latest.year}/artists">${TB('navArtists')}</a><a href="#/${latest.year}/visit">${TB('navVisit')}</a><a href="#/archive">${TB('navArchive')}</a><a href="#/${latest.year}/about">${TB('navAbout')}</a>`;
    const items = latest.works.map(w => `<span>${esc(w.title.zh)}${w.title.zh !== w.title.en ? ' · ' + esc(w.title.en) : ''}</span><i>✦</i>`).join('');
    document.getElementById('marquee').innerHTML = items + items;
  }

  // ---------- 年度頁 / year page ----------
  function yearPage(d) {
    const ev = d.event, artists = d.works.reduce((n, w) => n + w.members.length, 0);
    const mins = Math.round((new Date(ev.end) - new Date(ev.start)) / 60000);
    const tagKeys = [...new Set(d.works.flatMap(w => w.tags))];
    const isTouch = matchMedia('(hover:none)').matches;
    return `
    <section class="hero" id="hero">
      <div class="kicker">${LB((d.edition))} · ${d.year} · ${LB((d.theme))}</div>
      <h1><span class="scr">${T('course')}</span><span class="en">${T('courseEn')} — ${lang === 'both' ? '期末成果展 Final Showcase' : T('showcase')}</span></h1>
      <div class="meta">
        <div><b>${TB('when')}</b>${LB((ev.dateText))}</div>
        <div><b>${TB('where')}</b>${LB((ev.venue))}</div>
      </div>
      <div id="cd"></div>
      <div class="cta">
        <a class="btn" href="#/${d.year}/works">${TB('explore')} →</a>
        <a class="btn ghost" href="#/${d.year}/visit">${TB('visit')}</a>
      </div>
      <p class="sub" style="margin-top:22px;font-family:var(--mono);font-size:12px">↳ ${isTouch ? TB('touchHint') : TB('mouseHint')}</p>
      <div class="hint">${TB('scrollHint')}</div>
    </section>

    <section id="about" class="reveal">
      <div class="kicker">00 / ${TB('about')}</div>
      <h2 class="sec">${LB((d.theme))}</h2>
      <p class="sub" style="font-size:18px;color:var(--fg)">${LB((d.intro))}</p>
      <p class="sub">${TB('aboutText')}</p>
      <div class="stats">
        <div><b data-count="${d.works.length}">0</b><span>${TB('statWorks')}</span></div>
        <div><b data-count="${artists}">0</b><span>${TB('statArtists')}</span></div>
        <div><b data-count="${mins}">0</b><span>${TB('statMins')}</span></div>
      </div>
    </section>

    <section id="works">
      <div class="kicker">01 / ${TB('works')}</div>
      <h2 class="sec reveal">${T('works')} <span style="color:var(--dim)">${String(d.works.length).padStart(2, '0')}</span>${lang === 'both' ? `<span class="en2" lang="en">${I18N.en.works}</span>` : ''}</h2>
      <p class="sub">${TB('worksSub')}</p>
      ${d.promo ? `<div id="trailer" class="trailer"><iframe src="https://www.youtube-nocookie.com/embed/${d.promo.youtube}?rel=0&playsinline=1" title="${esc(T('trailerK'))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
      <div class="kicker" style="margin-top:10px">▶ ${TB('trailerK')}</div>` : ''}
      <div class="filters">
        <button data-f="all" class="${filter === 'all' ? 'on' : ''}">${TB('all')}</button>
        ${tagKeys.map(k => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${LB((d.tags[k]))}</button>`).join('')}
      </div>
      <div class="grid">
        ${d.works.map(w => `
        <a class="card reveal" href="#/${d.year}/${w.id}" data-tags="${w.tags.join(' ')}" style="--accent:${w.color}" data-color="${w.color}">
          <div class="img"><img src="${w.image}" alt="${esc(L(w.title))}" loading="lazy"></div>
          <span class="no">G${String(w.group).padStart(2, '0')}</span>
          <span class="sig"><i></i><i></i><i></i><i></i></span>
          <div class="body">
            <h3><span class="t">${esc(L(w.title))}</span>${lang === 'both' && w.title.zh !== w.title.en ? `<span class="en2" lang="en">${esc(w.title.en)}</span>` : ''}</h3>
            <div class="alt">${altTitle(w)}</div>
            <div class="who">${w.members.map(m => LB((m))).join(' · ')}</div>
            <div class="tags">${w.tags.map(t => `<span class="tag">${LB((d.tags[t]))}</span>`).join('')}</div>
          </div>
          <span class="glare"></span>
        </a>`).join('')}
      </div>
    </section>

    <section id="artists" class="reveal">
      <div class="kicker">${TB('artistsK')}</div>
      <h2 class="sec">${T('artistsH')}${lang === 'both' ? `<span class="en2" lang="en">${I18N.en.artistsH}</span>` : ''}</h2>
      <p class="sub">${TB('artistsSub', { n: artists })}</p>
      <div class="roster">
        ${d.works.map(w => `<a class="ros" href="#/${d.year}/${w.id}" style="--accent:${w.color}">
          <span class="rg">G${String(w.group).padStart(2, '0')}</span>
          <span class="rw">${esc(L(w.title))}${lang === 'both' && w.title.zh !== w.title.en ? `<small>${esc(w.title.en)}</small>` : ''}</span>
          <span class="rn">${w.members.map(m => `<b>${LB(m)}</b>`).join('')}</span>
        </a>`).join('')}
      </div>
    </section>

    <section id="visit" class="reveal">
      <div class="kicker">03 / ${TB('visit')}</div>
      <h2 class="sec">${TB('visit')}</h2>
      <div class="visit">
        <div class="panel">
          <div class="k">${TB('when')}</div><p>${LB((ev.dateText))}</p>
          <div class="k">${TB('where')}</div><p>${LB((ev.venue))}</p>
          <p style="font-size:15px;color:var(--c1);font-weight:400">${LB((ev.free))}</p>
          <div class="cta">
            <a class="btn" href="${ev.map}" target="_blank" rel="noopener">${TB('openMap')} ↗</a>
            <a class="btn ghost" href="#" id="ics">${TB('addCal')} ＋</a>
          </div>
        </div>
        <div class="panel"><div class="radar"><b>NTUT<br>光華館 400</b></div></div>
      </div>
      ${d.posters ? `<div class="kicker" style="margin-top:50px">${TB('postersK')}</div>
      <div class="posters">${(lang === 'en' ? [...d.posters].reverse() : d.posters).map(p => `<figure class="poster">
        <a href="${p.src}" target="_blank" rel="noopener"><img src="${p.src}" alt="${esc(L(p.label))}" loading="lazy"></a>
        <figcaption><span>${LB(p.label)}</span><a href="${p.src}" download class="dl">↓ ${TB('download')}</a></figcaption></figure>`).join('')}</div>` : ''}
    </section>

    ${archiveBlock()}`;
  }

  function archiveBlock() {
    const next = Math.max(...YEARS) + 1;
    return `<section id="archive" class="reveal">
      <div class="kicker">04 / ${TB('archive')}</div>
      <h2 class="sec">${TB('archive')}</h2>
      <p class="sub">${TB('archiveSub')}</p>
      <div class="years">
        ${YEARS.map(y => `<a class="yearcard" href="#/${y}"><b>${y}</b><span>${TB('worksCount', { n: Y[y].works.length })} · ${LB((Y[y].theme))}</span></a>`).join('')}
        <div class="yearcard soon"><b>${next}</b><span>coming soon</span></div>
      </div>
    </section>`;
  }

  // ---------- 作品頁 / work detail ----------
  function workPage(d, w) {
    const i = d.works.indexOf(w), prev = d.works[(i - 1 + d.works.length) % d.works.length], next = d.works[(i + 1) % d.works.length];
    const initials = m => [...L(m)][0].toUpperCase();
    return `<div class="d-wrap" style="--accent:${w.color}">
      <div class="d-top">
        <a class="chip" href="#/${d.year}/works">← ${TB('back')}</a>
        <span class="kicker">${d.year} · ${TB('group', { n: w.group })}</span>
      </div>
      <div class="d-hero" id="dHero"><img src="${w.image}" alt="${esc(L(w.title))}"></div>
      <div class="d-grid">
        <div>
          <h1 class="d-title scr">${esc(L(w.title))}</h1>${lang === 'both' && w.title.zh !== w.title.en ? `<div class="d-title-en">${esc(w.title.en)}</div>` : ''}
          <div class="d-alt">${altTitle(w) ? altTitle(w) + ' — ' : ''}${LB((w.sub))}</div>
          ${lang === 'both' ? `<div class="d-desc bi" style="margin-top:28px"><div lang="zh-Hant"><span class="lbl">中文</span>${paras(w.desc.zh)}</div><div lang="en"><span class="lbl">English</span>${paras(w.desc.en)}</div></div>` : `<div class="d-desc" style="margin-top:28px">${paras(L(w.desc))}</div>`}
          <div class="video">${w.video
            ? `<iframe src="https://drive.google.com/file/d/${w.video}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="${esc(T('watch'))}"></iframe>`
            : `<div class="ph">▶ ${TB('noVideo')}</div>`}</div>
        </div>
        <aside class="d-side">
          <div class="blk"><h4>${TB('members')}</h4>
            ${w.members.map((m, k) => `<div class="person"><span class="avatar" style="background:hsl(${(w.group * 47 + k * 60) % 360} 90% 65%)">${esc(initials(m))}</span><span>${LB((m))}</span></div>`).join('')}
          </div>
          <div class="blk"><h4>${TB('interaction')}</h4><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">${w.tags.map(t => `<span class="tag">${LB((d.tags[t]))}</span>`).join('')}</div></div>
          <div class="blk"><h4>${TB('tech')}</h4><div style="display:flex;gap:6px;flex-wrap:wrap">${w.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
          <div class="blk"><h4>${TB('when')} / ${TB('where')}</h4><div>${LB((d.event.dateText))}<br><span style="color:var(--dim)">${LB((d.event.venue))}</span></div></div>
        </aside>
      </div>
      <div class="d-nav">
        <a class="btn ghost" href="#/${d.year}/${prev.id}">← ${LB((prev.title))}</a>
        <span class="kbd">← →  ESC</span>
        <a class="btn ghost" href="#/${d.year}/${next.id}">${LB((next.title))} →</a>
      </div>
    </div>`;
  }

  // ---------- 互動綁定 / interactions ----------
  function bindYear(d) {
    // 卡片 3D 傾斜 / tilt cards
    app.querySelectorAll('.card').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = `rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg) translateZ(10px)`;
        c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%');
      });
      c.addEventListener('pointerenter', () => { FX.setTint(c.dataset.color); scramble(c.querySelector('h3 .t')); });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; FX.setTint(null); });
    });
    // 篩選 / filters
    app.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', e => {
      e.preventDefault(); filter = b.dataset.f;
      app.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
      app.querySelectorAll('.card').forEach(c => c.classList.toggle('hide', filter !== 'all' && !c.dataset.tags.split(' ').includes(filter)));
      FX.SFX.chord();
    }));
    app.querySelectorAll('.filters button.on').forEach(b => b.click());
    // 行事曆 / calendar file
    const ics = document.getElementById('ics');
    if (ics) ics.addEventListener('click', e => {
      e.preventDefault();
      const f = s => new Date(s).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IIPT//Showcase//EN', 'BEGIN:VEVENT', 'UID:iipt-' + d.year + '@showcase',
        'DTSTAMP:' + f(Date.now()), 'DTSTART:' + f(d.event.start), 'DTEND:' + f(d.event.end),
        'SUMMARY:' + T('course') + ' ' + T('showcase') + ' ' + d.year, 'LOCATION:' + L(d.event.venue), 'URL:' + location.href.split('#')[0],
        'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `iipt-${d.year}.ics`; a.click();
    });
    countdown(d);
  }

  function countdown(d) {
    clearInterval(cdTimer);
    const el = document.getElementById('cd'); if (!el) return;
    const s = new Date(d.event.start), e = new Date(d.event.end);
    const tick = () => {
      const now = new Date();
      if (now >= e) { el.innerHTML = `<div class="cd-label">${TB('ended')}</div>`; clearInterval(cdTimer); return; }
      if (now >= s) { el.innerHTML = `<div class="live">${TB('live')}</div>`; return; }
      let ms = s - now; const D = Math.floor(ms / 864e5); ms -= D * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5;
      const m = Math.floor(ms / 6e4); const sec = Math.floor((ms - m * 6e4) / 1000);
      const p = n => String(n).padStart(2, '0');
      el.innerHTML = `<div class="cd-label">${TB('countdownTo')}</div><div class="cd">
        <div><b>${p(D)}</b><small>${TB('days')}</small></div><div><b>${p(h)}</b><small>${TB('hours')}</small></div>
        <div><b>${p(m)}</b><small>${TB('mins')}</small></div><div><b>${p(sec)}</b><small>${TB('secs')}</small></div></div>`;
    };
    tick(); cdTimer = setInterval(tick, 1000);
  }

  // 捲動顯現與數字跳動 / reveal on scroll + count up
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(b => {
      const n = +b.dataset.count, t0 = performance.now();
      const f = t => { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
    io.unobserve(e.target);
  }), { threshold: .12 });

  // 粒子組字只在首屏 / particle text only while hero is visible
  let heroObs = null;
  function heroText(d) {
    heroObs && heroObs.disconnect();
    const hero = document.getElementById('hero'); if (!hero) { FX.clearText(); return; }
    const small = innerWidth < 700;
    heroObs = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio > .45) FX.setText(String(d.year), small ? { h: .3, maxW: .9, x: .5, y: .26 } : { h: .42, maxW: .4, x: .77, y: .4 });
      else FX.clearText();
    }, { threshold: [0, .45, 1] });
    heroObs.observe(hero);
  }

  // ---------- 路由 / router ----------
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const year = /^\d{4}$/.test(parts[0]) ? +parts[0] : YEARS[0];
    const d = Y[year] || Y[YEARS[0]];
    const sub = parts[0] === 'archive' ? 'archive' : parts[1];
    const work = d.works.find(w => w.id === sub);

    if (cur !== d.year) { cur = d.year; app.innerHTML = yearPage(d); bindYear(d); app.querySelectorAll('.reveal').forEach(el => io.observe(el)); app.querySelectorAll('.scr').forEach(scramble); heroText(d); }
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === location.hash));

    if (work) {
      detail.innerHTML = workPage(d, work); detail.hidden = false; detail.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      detail.querySelectorAll('.scr').forEach(scramble);
      FX.setTint(work.color); FX.burst(innerWidth / 2, innerHeight / 2, work.color); FX.SFX.setChord(work.group - 1); FX.SFX.chord();
      document.title = `${L(work.title)} | ${T('course')} ${d.year}`;
      const hero = document.getElementById('dHero'), img = hero.querySelector('img');
      hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); img.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * -3}%,${((e.clientY - r.top) / r.height - .5) * -3}%) scale(1.02)`; });
    } else {
      if (!detail.hidden) { detail.hidden = true; detail.innerHTML = ''; document.body.style.overflow = ''; FX.setTint(null); }
      document.title = `${T('course')} ${T('showcase')} ${d.year} | Interactive Installation & Performance Technology`;
      const target = sub && document.getElementById(sub);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 30);
      else if (!sub && !route.fromDetail) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  addEventListener('hashchange', route);
  addEventListener('keydown', e => {
    if (detail.hidden) return;
    const parts = location.hash.replace(/^#\/?/, '').split('/'); const d = Y[+parts[0]]; if (!d) return;
    const i = d.works.findIndex(w => w.id === parts[1]);
    if (e.key === 'Escape') location.hash = `#/${d.year}/works`;
    if (e.key === 'ArrowRight') location.hash = `#/${d.year}/${d.works[(i + 1) % d.works.length].id}`;
    if (e.key === 'ArrowLeft') location.hash = `#/${d.year}/${d.works[(i - 1 + d.works.length) % d.works.length].id}`;
  });
  detail.addEventListener('click', e => { if (e.target === detail) location.hash = `#/${cur}/works`; });

  document.getElementById('langBtn').addEventListener('click', () => {
    lang = { both: 'zh', zh: 'en', en: 'both' }[lang]; localStorage.setItem('iipt-lang2', lang); applyStatic();
    const y = window.scrollY; cur = null; route(); window.scrollTo(0, y);
  });
  const sb = document.getElementById('soundBtn');
  const showSound = on => { sb.setAttribute('aria-pressed', on); sb.querySelector('.ic').textContent = on ? '♪' : '✕'; };
  sb.addEventListener('click', e => { e.stopPropagation(); const on = !FX.SFX.on; FX.SFX.set(on); showSound(on); toast(on ? T('soundOn') : T('soundOff')); });
  addEventListener('iipt-sound', e => { showSound(e.detail); sb.classList.remove('hintpulse'); toast(e.detail ? T('soundOn') : T('soundMutedHint')); });
  sb.classList.add('hintpulse');
  sb.querySelector('.ic').textContent = localStorage.getItem('iipt-sound') === 'off' ? '✕' : '♪';

  // 開機畫面 / boot sequence (once per session)
  function boot() {
    const b = document.getElementById('boot'), pre = document.getElementById('bootText');
    if (sessionStorage.getItem('iipt-boot') || matchMedia('(prefers-reduced-motion: reduce)').matches) { b.remove(); return; }
    sessionStorage.setItem('iipt-boot', 1);
    const d = Y[YEARS[0]];
    const lines = ['> IIPT/OS v' + d.year + '.12', '> init sensors ........ [ OK ]', '> camera / mic / hands  [ OK ]',
      '> loading ' + d.works.length + ' works ....... [ OK ]', ...d.works.map(w => '  · G' + w.group + '  ' + w.title.en), '> 互動裝置與表演科技 :: ready_', ''];
    let i = 0; const go = () => { pre.textContent += lines[i++] + '\n'; if (i < lines.length) setTimeout(go, 70); else setTimeout(() => { b.classList.add('done'); setTimeout(() => b.remove(), 700); }, 350); };
    b.addEventListener('click', () => { b.classList.add('done'); setTimeout(() => b.remove(), 600); });
    go();
  }

  applyStatic(); route(); boot();
})();
