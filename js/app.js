/* 網站主程式 / main app: routing, rendering, language
 * 網址 / routes:  #/ 課程總覽 hub · #/<課程>/<年份>[/works|artists|visit|archive|about|<作品id>]
 * 舊網址 #/2026/... 會自動轉到 #/iipt/2026/...  (old links keep working)
 */
(function () {
  const DB = window.IIPT.data;
  const COURSES = window.IIPT_COURSES
    .map(c => ({ ...c, years: c.years.filter(y => DB[c.id] && DB[c.id][y]) }))
    .filter(c => c.years.length);
  const CM = Object.fromEntries(COURSES.map(c => [c.id, c]));
  const BASE = JSON.parse(JSON.stringify(I18N));
  const app = document.getElementById('app');
  const detail = document.getElementById('detail');
  let pref = localStorage.getItem('iipt-lang2') || 'both'; // both | zh | en（使用者選擇 / user choice）
  let lang = pref; // 實際顯示語言；單語課程固定 / effective language; fixed for single-language courses
  let filter = 'all', cdTimer = null, cur = null, ctx = null;

  const tl = (lg, k, vars) => { let s = (I18N[lg][k] ?? k); if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]); return s; };
  const T = (k, vars) => tl(lang === 'en' ? 'en' : 'zh', k, vars);
  const L = o => (o && typeof o === 'object') ? (o[lang === 'en' ? 'en' : 'zh'] ?? o.zh ?? o.en) : (o ?? '');
  const other = () => lang === 'en' ? 'zh' : 'en';
  // 中英對照：中文在上、英文在下 / bilingual: Chinese first, English under it
  const TB = (k, vars) => lang === 'both' ? `${tl('zh', k, vars)}<span class="en2" lang="en">${tl('en', k, vars)}</span>` : T(k, vars);
  const LB = o => { if (lang !== 'both' || !o || typeof o !== 'object' || o.zh === o.en) return esc(L(o)); return `${esc(o.zh)}<span class="en2" lang="en">${esc(o.en)}</span>`; };
  const altTitle = w => lang === 'both' || only(ctx && ctx.c) || w.title.zh === w.title.en ? '' : esc(w.title[other()]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const paras = s => esc(s).split(/\n\s*\n/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
  // 只有中文的課程 / courses shown in one language only (langs: ["zh"])
  const only = c => !!(c && c.langs && c.langs.length === 1);
  // 不公開個別作品的課程 / courses whose individual works are hidden (hideWorks: true)
  const hid = c => !!(c && c.hideWorks);
  const shown = (c, d) => hid(c) ? [] : d.works;
  const LBx = (o, c) => only(c) ? esc(o[c.langs[0]] ?? o.zh) : LB(o);
  const TBx = (k, c, vars) => only(c) ? tl(c.langs[0], k, vars) : TB(k, vars);
  const pad = n => String(n).padStart(2, '0');
  const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600); };
  window.IIPT.toast = toast; window.IIPT.T = k => T(k);

  // 課程情境：介面文字、主色、粒子顏色 / course context: UI strings, colours, particles
  function setCtx(c, d) {
    for (const lg of ['zh', 'en']) {
      const o = lg === 'zh' ? 'en' : 'zh', B = BASE[lg];
      Object.keys(I18N[lg]).forEach(k => delete I18N[lg][k]);
      Object.assign(I18N[lg], B, c ? {
        course: c.name[lg], courseEn: c.name[o], brand: c.name[lg], brandShort: c.short,
        showcase: c.showcase[lg], aboutText: c.about[lg], footer: B.uni + '・' + c.name[lg]
      } : { course: B.hubTitle, courseEn: B.hubEn, brand: B.hubTitle, brandShort: B.hubShort, footer: B.uni + '・' + B.hubTitle },
      (d && d.ui && d.ui[lg]) || {});
    }
    const th = c ? c.theme : null, root = document.documentElement.style;
    ['c1', 'c2', 'c3'].forEach(k => th ? root.setProperty('--' + k, th[k]) : root.removeProperty('--' + k));
    FX.setPalette(th ? [th.c1, th.c2, th.c3, '#ffffff'] : null);
  }

  // 沒有圖片時的聲波封面 / generated waveform cover when a work has no image
  function cover(w, pre) {
    let seed = 0; for (const ch of w.id) seed = (seed * 31 + ch.charCodeAt(0)) % 997;
    const gid = pre + w.id, bars = [];
    for (let i = 0; i < 64; i++) {
      const h = 6 + 74 * (Math.sin(i * .35 + seed) * .5 + .5) * (Math.sin(i * .11 + seed * 2) * .5 + .5);
      bars.push(`<rect x="${i * 5}" y="${(120 - h / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.5"/>`);
    }
    return `<svg class="cover" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w.color}" stop-opacity=".5"/><stop offset=".75" stop-color="#05060a"/></linearGradient></defs>
      <rect width="320" height="200" fill="url(#${gid})"/>
      <g fill="${w.color}" opacity=".75">${bars.join('')}</g>
      <text x="304" y="62" text-anchor="end" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="54" fill="#fff" opacity=".9">${pad(w.order ?? w.group)}</text>
    </svg>`;
  }
  const visual = (w, pre) => w.image ? `<img src="${w.image}" alt="${esc(L(w.title))}" loading="lazy">` : cover(w, pre);
  const label = w => w.slot ? `${pad(w.order)} · ${w.slot.split('–')[0]}` : `G${pad(w.group)}`;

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
    const nav = document.getElementById('nav');
    let works;
    if (ctx.d) {
      const base = `#/${ctx.c.id}/${ctx.d.year}`;
      nav.innerHTML = (hid(ctx.c) ? '' : `<a href="${base}/works">${TB('navWorks')}</a><a href="${base}/artists">${TB('navArtists')}</a>`) + `<a href="${base}/visit">${TB('navVisit')}</a><a href="${base}/archive">${TB('navArchive')}</a><a href="${base}/about">${TB('navAbout')}</a>` +
        (COURSES.length > 1 ? `<a href="#/" class="all">${TB('allCourses')}</a>` : '');
      works = shown(ctx.c, ctx.d).map(w => [w, ctx.c]);
    } else {
      nav.innerHTML = COURSES.map(c => `<a href="#/${c.id}">${LBx(c.name, c)}</a>`).join('');
      works = COURSES.flatMap(c => shown(c, DB[c.id][c.years[0]]).map(w => [w, c]));
    }
    // 麵包屑：個人網站 › 所有課程 › 目前課程 / breadcrumb: personal site › all courses › this course
    document.getElementById('crumb').innerHTML = `<a href="https://cwcheng2009.github.io/#course">← <span class="cl">鄭建文 </span>ILAB<span class="cl"> 網站</span></a><i>›</i>` +
      (ctx.d ? `<a href="#/">${T('allCourses')}</a><i>›</i><b>${esc(ctx.c.name[only(ctx.c) ? ctx.c.langs[0] : (lang === 'en' ? 'en' : 'zh')])}</b>` : `<b>${T('allCourses')}</b>`);
    const items = !works.length && ctx.d ? `<span>${esc(ctx.c.name.zh)}</span><i>✦</i><span>${esc(L(ctx.d.theme))}</span><i>✦</i>`.repeat(3) : works.map(([w, c]) => `<span>${esc(w.title.zh)}${!only(c) && w.title.zh !== w.title.en ? ' · ' + esc(w.title.en) : ''}</span><i>✦</i>`).join('');
    document.getElementById('marquee').innerHTML = items + items;
  }

  function status(d, c) {
    const TB = (k, v) => TBx(k, c, v);
    const now = new Date(), s = new Date(d.event.start), e = new Date(d.event.end);
    if (now >= e) return TB('ended');
    if (now >= s) return TB('live');
    const days = Math.ceil((new Date(s.toDateString()) - new Date(now.toDateString())) / 864e5);
    return days <= 0 ? TB('today') : days === 1 ? TB('tomorrow') : TB('soonIn', { n: days });
  }

  // ---------- 課程總覽 / course hub ----------
  function hubPage() {
    const latestYear = Math.max(...COURSES.map(c => c.years[0]));
    return `
    <section class="hero hub" id="hero">
      <div class="kicker">NTUT · ${latestYear} · ${COURSES.length} ${lang === 'en' ? 'courses' : lang === 'both' ? '門課程 / courses' : '門課程'}</div>
      <h1><span class="scr">${T('hubTitle')}</span><span class="en">${T('hubEn')}</span></h1>
      <p class="sub" style="margin-top:22px">${TB('hubSub')}</p>
      <div class="cta"><a class="btn" href="#/courses">${TB('courses')} ↓</a></div>
      <div class="hint">${TB('scrollHint')}</div>
    </section>
    <section id="courses">
      <div class="kicker">${TB('coursesK')}</div>
      <h2 class="sec reveal">${TB('courses')}</h2>
      <div class="courses">
        ${COURSES.map(c => {
          const d = DB[c.id][c.years[0]], img = (d.posters && d.posters[0] && d.posters[0].src) || d.heroImage;
          return `<a class="course reveal" href="#/${c.id}/${d.year}" style="--c1:${c.theme.c1};--c2:${c.theme.c2}" data-color="${c.theme.c1}">
            <div class="cimg">${img ? `<img src="${img}" alt="${esc(L(c.name))}" loading="lazy">` : cover(d.works[0], 'h')}</div>
            <div class="cbody">
              <span class="kicker">${esc(c.short)} · ${d.year}</span>
              <h3>${LBx(c.name, c)}</h3>
              <p class="when">${LBx(d.event.dateText, c)}</p>
              <p class="where">${LBx(d.event.venue, c)}</p>
              <div class="cfoot"><span class="tag">${hid(c) ? LBx(c.showcase, c) : TBx('worksCount', c, { n: d.works.length })}</span><span class="cstat">${status(d, c)}</span><span class="go">→</span></div>
            </div>
          </a>`;
        }).join('')}
        <div class="course soon"><div class="cbody"><span class="kicker">+</span><h3>${TB('coming')}</h3><p class="where">${TB('comingSub')}</p></div></div>
      </div>
    </section>`;
  }

  // ---------- 年度頁 / year page ----------
  function yearPage(c, d) {
    const base = `#/${c.id}/${d.year}`;
    const H = hid(c), ev = d.event, artists = d.works.reduce((n, w) => n + w.members.length, 0);
    const mins = Math.round((new Date(ev.end) - new Date(ev.start)) / 60000);
    const tagKeys = [...new Set(d.works.flatMap(w => w.tags))];
    const isTouch = matchMedia('(hover:none)').matches;
    const both = (zh, en) => `${zh}<span class="en2" lang="en">${en}</span>`;
    const brk = o => (d.breaks || []).filter(b => b.after === o).map(b => `<div class="ros brk"><span class="rg">${esc(b.time)}</span><span class="rw">${LB(b.label)}</span><span class="rn"></span></div>`).join('');
    return `
    <section class="hero${d.heroImage ? ' has-art' : ''}" id="hero">
      ${d.heroImage ? `<div class="hero-art" aria-hidden="true"><img src="${d.heroImage}" alt=""></div>` : ''}
      <div class="kicker">${LB(d.edition)} · ${d.year} · ${LB(d.theme)}</div>
      <h1><span class="scr">${T('course')}</span><span class="en">${only(c) ? T('showcase') : `${T('courseEn')} — ${lang === 'both' ? I18N.zh.showcase + ' ' + I18N.en.showcase : T('showcase')}`}</span></h1>
      <div class="meta">
        <div><b>${TB('when')}</b>${LB(ev.dateText)}</div>
        <div><b>${TB('where')}</b>${LB(ev.venue)}</div>
      </div>
      <div id="cd"></div>
      <div class="cta">
        ${H ? `<a class="btn" href="${base}/visit">${TB('visit')} →</a>` : `<a class="btn" href="${base}/works">${TB('explore')} →</a>
        <a class="btn ghost" href="${base}/visit">${TB('visit')}</a>`}
      </div>
      <p class="sub" style="margin-top:22px;font-family:var(--mono);font-size:12px">↳ ${isTouch ? TB('touchHint') : TB('mouseHint')}</p>
      <div class="hint">${TB('scrollHint')}</div>
    </section>

    <section id="about" class="reveal">
      <div class="kicker">00 / ${TB('about')}</div>
      <h2 class="sec">${LB(d.theme)}</h2>
      <p class="sub" style="font-size:18px;color:var(--fg)">${LB(d.intro)}</p>
      <p class="sub">${TB('aboutText')}</p>
      <div class="stats"${H ? ' style="max-width:260px;grid-template-columns:1fr"' : ''}>
        ${H ? '' : `<div><b data-count="${d.works.length}">0</b><span>${TB('statWorks')}</span></div>
        <div><b data-count="${artists}">0</b><span>${TB('statArtists')}</span></div>`}
        <div><b data-count="${mins}">0</b><span>${TB('statMins')}</span></div>
      </div>
    </section>

    ${H ? '' : `<section id="works">
      <div class="kicker">01 / ${TB('works')}</div>
      <h2 class="sec reveal">${T('works')} <span style="color:var(--dim)">${pad(d.works.length)}</span>${lang === 'both' ? `<span class="en2" lang="en">${I18N.en.works}</span>` : ''}</h2>
      <p class="sub">${TB('worksSub')}</p>
      ${d.promo ? `<div id="trailer" class="trailer"><iframe src="https://www.youtube-nocookie.com/embed/${d.promo.youtube}?rel=0&playsinline=1" title="${esc(T('trailerK'))}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>
      <div class="kicker" style="margin-top:10px">▶ ${TB('trailerK')}</div>` : ''}
      <div class="filters">
        <button data-f="all" class="${filter === 'all' ? 'on' : ''}">${TB('all')}</button>
        ${tagKeys.map(k => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${LB(d.tags[k])}</button>`).join('')}
      </div>
      <div class="grid">
        ${d.works.map(w => `
        <a class="card reveal" href="${base}/${w.id}" data-tags="${w.tags.join(' ')}" style="--accent:${w.color}" data-color="${w.color}">
          <div class="img">${visual(w, 'c')}</div>
          <span class="no">${label(w)}</span>
          <span class="sig"><i></i><i></i><i></i><i></i></span>
          <div class="body">
            <h3><span class="t">${esc(L(w.title))}</span>${lang === 'both' && w.title.zh !== w.title.en ? `<span class="en2" lang="en">${esc(w.title.en)}</span>` : ''}</h3>
            <div class="alt">${altTitle(w)}</div>
            <div class="who">${w.members.map(m => LB(m)).join(' · ')}</div>
            <div class="tags">${w.tags.map(t => `<span class="tag">${LB(d.tags[t])}</span>`).join('')}</div>
          </div>
          <span class="glare"></span>
        </a>`).join('')}
      </div>
    </section>

    <section id="artists" class="reveal">
      <div class="kicker">${TB('artistsK')}</div>
      <h2 class="sec">${T('artistsH')}${lang === 'both' ? `<span class="en2" lang="en">${I18N.en.artistsH}</span>` : ''}</h2>
      <p class="sub">${TB('artistsSub', { n: artists, g: d.works.length })}</p>
      <div class="roster">
        ${d.works.map(w => `<a class="ros" href="${base}/${w.id}" style="--accent:${w.color}">
          <span class="rg">${w.slot ? `${pad(w.order)}<small>${esc(w.slot)}</small>` : `G${pad(w.group)}`}</span>
          <span class="rw">${esc(L(w.title))}${lang === 'both' && w.title.zh !== w.title.en ? `<small>${esc(w.title.en)}</small>` : ''}${w.slot ? `<small>${TB('group', { n: w.group })}</small>` : ''}</span>
          <span class="rn">${w.members.map(m => `<b>${LB(m)}</b>`).join('')}</span>
        </a>${w.order ? brk(w.order) : ''}`).join('')}
      </div>
    </section>`}

    <section id="visit" class="reveal">
      <div class="kicker">03 / ${TB('visit')}</div>
      <h2 class="sec">${TB('visit')}</h2>
      <div class="visit">
        <div class="panel">
          <div class="k">${TB('when')}</div><p>${LB(ev.dateText)}</p>
          <div class="k">${TB('where')}</div><p>${LB(ev.venue)}</p>
          ${ev.free ? `<p style="font-size:15px;color:var(--c1);font-weight:400">${LB(ev.free)}</p>` : ''}
          <div class="cta">
            <a class="btn" href="${ev.map}" target="_blank" rel="noopener">${TB('openMap')} ↗</a>
            <a class="btn ghost" href="#" id="ics">${TB('addCal')} ＋</a>
          </div>
        </div>
        <div class="panel"><div class="radar"><b>${esc(ev.radar || 'NTUT').replace(/\n/g, '<br>')}</b></div></div>
      </div>
      ${d.posters ? `<div class="kicker" style="margin-top:50px">${TB('postersK')}</div>
      <div class="posters">${(lang === 'en' ? [...d.posters].reverse() : d.posters).map(p => `<figure class="poster">
        <a href="${p.src}" target="_blank" rel="noopener"><img src="${p.src}" alt="${esc(L(p.label))}" loading="lazy"></a>
        <figcaption><span>${LB(p.label)}</span><a href="${p.src}" download class="dl">↓ ${TB('download')}</a></figcaption></figure>`).join('')}</div>` : ''}
    </section>

    ${archiveBlock(c)}`;
  }

  function archiveBlock(c) {
    const next = Math.max(...c.years) + 1, others = COURSES.filter(x => x !== c);
    return `<section id="archive" class="reveal">
      <div class="kicker">04 / ${TB('archive')}</div>
      <h2 class="sec">${TB('archive')}</h2>
      <p class="sub">${TB('archiveSub')}</p>
      <div class="years">
        ${c.years.map(y => `<a class="yearcard" href="#/${c.id}/${y}"><b>${y}</b><span>${hid(c) ? '' : TB('worksCount', { n: DB[c.id][y].works.length }) + ' · '}${LB(DB[c.id][y].theme)}</span></a>`).join('')}
        <div class="yearcard soon"><b>${next}</b><span>coming soon</span></div>
      </div>
      ${others.length ? `<div class="kicker" style="margin-top:50px">${TB('otherCourses')}</div>
      <div class="years">${others.map(o => `<a class="yearcard" href="#/${o.id}" style="--c1:${o.theme.c1}"><b style="font-size:28px;color:${o.theme.c1}">${esc(o.short)}</b><span>${LBx(o.name, o)}</span></a>`).join('')}
        <a class="yearcard" href="#/"><b style="font-size:28px">☰</b><span>${TB('allCourses')}</span></a></div>` : ''}
    </section>`;
  }

  // ---------- 作品頁 / work detail ----------
  function workPage(c, d, w) {
    const base = `#/${c.id}/${d.year}`;
    const i = d.works.indexOf(w), prev = d.works[(i - 1 + d.works.length) % d.works.length], next = d.works[(i + 1) % d.works.length];
    const initials = m => [...L(m)][0].toUpperCase();
    const desc = !w.desc ? `<p class="sub" style="margin-top:28px">${TB('noDesc')}</p>`
      : lang === 'both' ? `<div class="d-desc bi" style="margin-top:28px"><div lang="zh-Hant"><span class="lbl">中文</span>${paras(w.desc.zh)}</div><div lang="en"><span class="lbl">English</span>${paras(w.desc.en)}</div></div>`
      : `<div class="d-desc" style="margin-top:28px">${paras(L(w.desc))}</div>`;
    return `<div class="d-wrap" style="--accent:${w.color}">
      <div class="d-top">
        <a class="chip" href="${base}/works">← ${TB('back')}</a>
        <span class="kicker">${esc(c.short)} · ${d.year} · ${TB('group', { n: w.group })}</span>
      </div>
      <div class="d-hero" id="dHero">${w.image ? `<img src="${w.image}" alt="${esc(L(w.title))}">` : cover(w, 'd')}</div>
      <div class="d-grid">
        <div>
          <h1 class="d-title scr">${esc(L(w.title))}</h1>${lang === 'both' && w.title.zh !== w.title.en ? `<div class="d-title-en">${esc(w.title.en)}</div>` : ''}
          <div class="d-alt">${altTitle(w) ? altTitle(w) + ' — ' : ''}${LB(w.sub)}</div>
          ${desc}
          <div class="video">${w.video
            ? `<iframe src="https://drive.google.com/file/d/${w.video}/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="${esc(T('watch'))}"></iframe>`
            : `<div class="ph">▶ ${TB('noVideo')}</div>`}</div>
        </div>
        <aside class="d-side">
          <div class="blk"><h4>${TB('members')}</h4>
            ${w.members.map((m, k) => `<div class="person"><span class="avatar" style="background:hsl(${(w.group * 47 + k * 60) % 360} 90% 65%)">${esc(initials(m))}</span><span>${LB(m)}</span></div>`).join('')}
          </div>
          ${w.slot ? `<div class="blk"><h4>${TB('slot')}</h4><div style="font-family:var(--mono);font-size:20px">#${pad(w.order)} · ${esc(w.slot)}</div></div>` : ''}
          <div class="blk"><h4>${TB('interaction')}</h4><div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">${w.tags.map(t => `<span class="tag">${LB(d.tags[t])}</span>`).join('')}</div></div>
          ${w.tech && w.tech.length ? `<div class="blk"><h4>${TB('tech')}</h4><div style="display:flex;gap:6px;flex-wrap:wrap">${w.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>` : ''}
          <div class="blk"><h4>${TB('when')} / ${TB('where')}</h4><div>${LB(d.event.dateText)}<br><span style="color:var(--dim)">${LB(d.event.venue)}</span></div></div>
        </aside>
      </div>
      <div class="d-nav">
        <a class="btn ghost" href="${base}/${prev.id}">← ${LB(prev.title)}</a>
        <span class="kbd">← →  ESC</span>
        <a class="btn ghost" href="${base}/${next.id}">${LB(next.title)} →</a>
      </div>
    </div>`;
  }

  // ---------- 互動綁定 / interactions ----------
  function tilt(sel, onEnter) {
    app.querySelectorAll(sel).forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = `rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg) translateZ(10px)`;
        c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%');
      });
      c.addEventListener('pointerenter', () => { FX.setTint(c.dataset.color); onEnter && onEnter(c); });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; FX.setTint(null); });
    });
  }

  function bindYear(c, d) {
    tilt('.card', el => scramble(el.querySelector('h3 .t')));
    // 篩選 / filters
    app.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', e => {
      e.preventDefault(); filter = b.dataset.f;
      app.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
      app.querySelectorAll('.card').forEach(c => c.classList.toggle('hide', filter !== 'all' && !c.dataset.tags.split(' ').includes(filter)));
      FX.SFX.chord();
    }));
    if (!d.tags[filter]) filter = 'all';
    app.querySelectorAll('.filters button.on').forEach(b => b.click());
    // 行事曆 / calendar file
    const ics = document.getElementById('ics');
    if (ics) ics.addEventListener('click', e => {
      e.preventDefault();
      const f = s => new Date(s).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NTUT//Course Showcase//EN', 'BEGIN:VEVENT', `UID:${c.id}-${d.year}@showcase`,
        'DTSTAMP:' + f(Date.now()), 'DTSTART:' + f(d.event.start), 'DTEND:' + f(d.event.end),
        'SUMMARY:' + T('course') + ' ' + T('showcase') + ' ' + d.year, 'LOCATION:' + L(d.event.venue), 'URL:' + location.href.split('#')[0] + `#/${c.id}/${d.year}`,
        'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `${c.id}-${d.year}.ics`; a.click();
    });
    countdown(d);
  }

  function countdown(d) {
    clearInterval(cdTimer);
    const el = document.getElementById('cd'); if (!el || !d) return;
    const s = new Date(d.event.start), e = new Date(d.event.end);
    const tick = () => {
      const now = new Date();
      if (now >= e) { el.innerHTML = `<div class="cd-label">${TB('ended')}</div>`; clearInterval(cdTimer); return; }
      if (now >= s) { el.innerHTML = `<div class="live">${TB('live')}</div>`; return; }
      let ms = s - now; const D = Math.floor(ms / 864e5); ms -= D * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5;
      const m = Math.floor(ms / 6e4); const sec = Math.floor((ms - m * 6e4) / 1000);
      el.innerHTML = `<div class="cd-label">${TB('countdownTo')}</div><div class="cd">
        <div><b>${pad(D)}</b><small>${TB('days')}</small></div><div><b>${pad(h)}</b><small>${TB('hours')}</small></div>
        <div><b>${pad(m)}</b><small>${TB('mins')}</small></div><div><b>${pad(sec)}</b><small>${TB('secs')}</small></div></div>`;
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
  function heroText(text) {
    heroObs && heroObs.disconnect();
    const hero = document.getElementById('hero'); if (!hero || !text) { FX.clearText(); return; }
    const small = innerWidth < 700;
    heroObs = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio > .45) FX.setText(text, small ? { h: .3, maxW: .9, x: .5, y: .26 } : { h: .42, maxW: .4, x: .77, y: .4 });
      else FX.clearText();
    }, { threshold: [0, .45, 1] });
    heroObs.observe(hero);
  }

  // ---------- 路由 / router ----------
  function parse() {
    let parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    // 舊網址相容 / legacy #/2026/... and #/archive
    if (/^\d{4}$/.test(parts[0]) || parts[0] === 'archive') {
      parts = parts[0] === 'archive' ? ['iipt', String(CM.iipt.years[0]), 'archive'] : ['iipt', ...parts];
      history.replaceState(null, '', '#/' + parts.join('/'));
    }
    const c = CM[parts[0]];
    if (!c) return { hub: true, sub: parts[0] };
    const hasYear = /^\d{4}$/.test(parts[1]) && DB[c.id][+parts[1]];
    const d = DB[c.id][hasYear ? +parts[1] : c.years[0]];
    return { c, d, sub: hasYear ? parts[2] : parts[1] };
  }

  function route() {
    const r = parse(); ctx = r;
    // 隱藏作品的課程：作品、演出者與作品頁的網址都回到課程頁 / hidden works: old work/artist links land on the course page
    if (r.c && hid(r.c) && r.sub && (r.sub === 'works' || r.sub === 'artists' || r.d.works.some(w => w.id === r.sub))) {
      history.replaceState(null, '', `#/${r.c.id}/${r.d.year}`); r.sub = undefined;
    }
    const key = r.hub ? 'hub' : r.c.id + '/' + r.d.year;
    const work = r.d && shown(r.c, r.d).find(w => w.id === r.sub);

    if (cur !== key) {
      lang = only(r.c) ? r.c.langs[0] : pref;
      document.getElementById('langBtn').hidden = only(r.c);
      cur = key; setCtx(r.c, r.d); applyStatic();
      if (r.hub) { app.innerHTML = hubPage(); tilt('.course'); countdown(null); }
      else { app.innerHTML = yearPage(r.c, r.d); bindYear(r.c, r.d); }
      app.querySelectorAll('.reveal').forEach(el => io.observe(el)); app.querySelectorAll('.scr').forEach(scramble);
      heroText(r.hub ? 'NTUT' : r.d.heroImage ? null : String(r.d.year));
    }
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === location.hash));

    if (work) {
      detail.innerHTML = workPage(r.c, r.d, work); detail.hidden = false; detail.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      detail.querySelectorAll('.scr').forEach(scramble);
      FX.setTint(work.color); FX.burst(innerWidth / 2, innerHeight / 2, work.color); FX.SFX.setChord((work.order || work.group) - 1); FX.SFX.chord();
      document.title = `${L(work.title)} | ${T('course')} ${r.d.year}`;
      const hero = document.getElementById('dHero'), img = hero.querySelector('img');
      if (img) hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); img.style.transform = `translate(${((e.clientX - b.left) / b.width - .5) * -3}%,${((e.clientY - b.top) / b.height - .5) * -3}%) scale(1.02)`; });
    } else {
      if (!detail.hidden) { detail.hidden = true; detail.innerHTML = ''; document.body.style.overflow = ''; FX.setTint(null); }
      document.title = r.hub ? `${I18N.zh.hubTitle} | ${I18N.en.hubTitle} · NTUT` : `${T('course')} ${T('showcase')} ${r.d.year}${only(r.c) ? '' : ' | ' + I18N.en.course}`;
      const target = r.sub && document.getElementById(r.sub);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 30);
      else if (!r.sub) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  addEventListener('hashchange', route);
  addEventListener('keydown', e => {
    if (detail.hidden || !ctx || !ctx.d) return;
    const { c, d } = ctx, base = `#/${c.id}/${d.year}`;
    const i = d.works.findIndex(w => w.id === ctx.sub);
    if (e.key === 'Escape') location.hash = `${base}/works`;
    if (e.key === 'ArrowRight') location.hash = `${base}/${d.works[(i + 1) % d.works.length].id}`;
    if (e.key === 'ArrowLeft') location.hash = `${base}/${d.works[(i - 1 + d.works.length) % d.works.length].id}`;
  });
  detail.addEventListener('click', e => { if (e.target === detail && ctx.d) location.hash = `#/${ctx.c.id}/${ctx.d.year}/works`; });

  document.getElementById('langBtn').addEventListener('click', () => {
    pref = lang = { both: 'zh', zh: 'en', en: 'both' }[pref]; localStorage.setItem('iipt-lang2', pref);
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
    const head = ['> NTUT/SHOW v' + new Date().getFullYear() + '.12', '> init sensors ........ [ OK ]', '> camera / mic / hands  [ OK ]'];
    const body = ctx.d
      ? hid(ctx.c) ? ['> ' + ctx.c.name.zh + ' :: ready_'] : ['> loading ' + ctx.d.works.length + ' works ....... [ OK ]', ...ctx.d.works.map(w => '  · ' + (w.order ? pad(w.order) : 'G' + w.group) + '  ' + (only(ctx.c) ? w.title.zh : w.title.en)), '> ' + ctx.c.name.zh + ' :: ready_']
      : ['> loading ' + COURSES.length + ' courses ..... [ OK ]', ...COURSES.map(c => '  · ' + c.short + '  ' + c.name.en), '> 課程期末展演 :: ready_'];
    const lines = [...head, ...body, ''];
    let i = 0; const go = () => { pre.textContent += lines[i++] + '\n'; if (i < lines.length) setTimeout(go, 70); else setTimeout(() => { b.classList.add('done'); setTimeout(() => b.remove(), 700); }, 350); };
    b.addEventListener('click', () => { b.classList.add('done'); setTimeout(() => b.remove(), 600); });
    go();
  }

  route(); boot();
})();
