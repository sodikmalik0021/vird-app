/* Книжный вид: 604 страницы по 15 строк. Основной вид: настоящий шрифт мединского мусхафа издания 1441 года с цветами таджвида
   (комплекс короля Фахда, раздаёт Quran Foundation). У каждой страницы свой шрифт, знаки в нём идут подряд с U+FC41.
   q/m4.json: [сура, первый аят, строки]; строка: -N заголовок суры N, 0 басмала, иначе сколько знаков у каждого аята, минус значит «аят продолжится».
   Запасной вид, когда шрифт не загрузился: текст из q/ar.json и места разрыва строк из q/mushaf.json. */
Object.assign(TX, {
  q_view: ['Вид', 'Көрүнүш', 'Кўриниш', 'View', 'العرض'], q_vlist: ['Списком', 'Тизме', 'Рўйхат', 'List', 'قائمة'], q_vbook: ['Книгой', 'Китеп', 'Китоб', 'Book', 'مصحف'],
  q_juz: ['Джуз {n}', '{n}-пара', '{n}-жуз', 'Juz {n}', 'الجزء {n}'],
  q_rept: ['Повторять для заучивания', 'Жаттоо үчүн кайталоо', 'Ёдлаш учун такрорлаш', 'Repeat to memorise', 'تكرار للحفظ'],
  q_repn: ['Сколько раз', 'Канча жолу', 'Неча марта', 'How many times', 'كم مرة'], q_repi: ['Без остановки', 'Токтобой', 'Тўхтовсиз', 'Non-stop', 'بلا توقف'],
  q_taj: ['Цвета таджвида', 'Таджвид түстөрү', 'Тажвид ранглари', 'Tajweed colours', 'ألوان التجويد'], q_leg: ['Что значат цвета', 'Түстөр эмнени билдирет', 'Ранглар маъноси', 'What the colours mean', 'معاني الألوان'], q_pap: ['Цвет страницы', 'Барактын түсү', 'Саҳифа ранги', 'Page colour', 'لون الصفحة'],
  j0: ['Не читается', 'Окулбайт', 'Ўқилмайди', 'Silent letter', 'حرف لا يُنطق'], j1: ['Мадд, 2 счёта', 'Мадд, 2 саноо', 'Мад, 2 ҳаракат', 'Madd, 2 counts', 'مد حركتان'], j2: ['Мадд, 2, 4 или 6 счётов', 'Мадд, 2, 4 же 6 саноо', 'Мад, 2, 4 ёки 6 ҳаракат', 'Madd, 2, 4 or 6 counts', 'مد ٢ أو ٤ أو ٦ حركات'], j3: ['Мадд, 4 или 5 счётов', 'Мадд, 4 же 5 саноо', 'Мад, 4 ёки 5 ҳаракат', 'Madd, 4 or 5 counts', 'مد ٤ أو ٥ حركات'], j4: ['Мадд, 6 счётов', 'Мадд, 6 саноо', 'Мад, 6 ҳаракат', 'Madd, 6 counts', 'مد ٦ حركات'], j5: ['Гунна и ихфа', 'Гунна жана ихфа', 'Ғунна ва ихфо', 'Ghunnah and ikhfa', 'الغنة والإخفاء'], j6: ['Калькаля', 'Калкала', 'Қалқала', 'Qalqalah', 'القلقلة'], j7: ['Тафхим, твёрдо', 'Тафхим, жоон', 'Тафхим, йўғон', 'Tafkhim, heavy', 'التفخيم'],
  q_left: ['осталось {n}', '{n} калды', '{n} қолди', '{n} left', 'متبقٍ {n}']
});
const MB = { cur: 0, w: 0, tk: {}, f: {}, p: {} };
const mtok = (s, a) => MB.tk[s + ':' + a] ??= Q.ar[s - 1][a - 1].split(' ').filter(Boolean), mjuz = (s, a) => Q.m.j[s - 1][a - 1], mpage = (s, a) => (MB.pg ??= mpages())[s - 1][a - 1];
/* в издании 1441 года несколько аятов стоят на соседней странице, поэтому страницы считаем по самой разметке */
function mpages() { const r = Q.m.s.map(() => []); Q.m4.forEach(([s, a, L], i) => { for (const l of L) if (Array.isArray(l)) for (const n of l) { r[s - 1][a - 1] ??= i + 1; if (n > 0) [s, a] = nextA(s, a) || [s, a]; } }); return r; }
const mfirst = p => Q.m4[p - 1], nextA = (s, a) => a < Q.m.s[s - 1][2] ? [s, a + 1] : s < 114 ? [s + 1, 1] : null;
/* ---------- шрифт ---------- */
const FQ = 'https://verses.quran.foundation/fonts/quran/', JC = { light: ['#A5A5A5', '#CE9E00', '#FF7B00', '#F40000', '#B50000', '#09B000', '#2FADFF', '#3F48E6'], dark: ['#999999', '#FFC1E0', '#FF8E3B', '#FF5E8E', '#E30000', '#26B55D', '#00DEFF', '#3C84D5'], sepia: ['#ABABAB', '#C09725', '#E67B00', '#FF0000', '#B7001C', '#09B000', '#00B4E0', '#134FE1'] };
let mst = null; const mface = (n, u) => MB.p[n] ??= new FontFace(n, `url(${FQ}${u}) format("woff2")`).load().then(f => { document.fonts.add(f); }).catch(e => { delete MB.p[n]; throw e; });
function pfont(p) {
  if (!MB.p['qp' + p]) { if (!mst) { mst = document.createElement('style'); document.head.append(mst); } for (const [k, b, c] of [['light', 0, '#000'], ['dark', 1, '#fff'], ['sepia', 2, '#1a1408']]) for (const x of [`--q${k}{font-family:qp${p};base-palette:${b}}`, `--q${k}n{font-family:qp${p};base-palette:${b};override-colors:${[1, 2, 3, 4, 5, 6, 7, 8, 9, 15].map(i => i + ' ' + c).join(',')}}`]) try { mst.sheet.insertRule('@font-palette-values ' + x, mst.sheet.cssRules.length); } catch { } }
  return mface('qp' + p, `hafs/v4/colrv1/woff2/p${p}.woff2`);
}
function mneed(p) {
  if (MB.f[p]) return; MB.f[p] = 'w'; const set = r => { if (MB.f[p] === r) return; MB.f[p] = r; mredraw(p); if (r === 'no') { if (!Q.mb) qget('mushaf').then(x => { Q.mb = x; mredraw(p); }).catch(() => { }); setTimeout(() => { if (MB.f[p] === 'no') delete MB.f[p]; }, 20000); } };
  Promise.all([pfont(p), pfont(1), mface('qsn', 'surah-names/v1/sura_names.woff2')]).then(() => set('ok'), () => set('no')); setTimeout(() => { if (MB.f[p] === 'w') set('no'); }, 9000);
}
function mredraw(p) { const e = $('#mb')?.children[p - 1]; if (!e?.firstChild) return; e.innerHTML = mhtml(p); mfit(e); mhot(); }
/* ---------- рамка суры ---------- */
const mrose = (x, y, R) => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 0C${-R * .42} ${-R * .45} ${-R * .3} ${-R * .95} 0 ${-R}C${R * .3} ${-R * .95} ${R * .42} ${-R * .45} 0 0Z" fill="var(--f2)" stroke="var(--f3)" stroke-width="1.6"/><path transform="rotate(${i * 45 + 22.5})" d="M0 0L${-R * .13} ${-R * .6}L0 ${-R * .86}L${R * .13} ${-R * .6}Z" fill="var(--f1)"/>`).join('')}<circle r="${R * .27}" fill="var(--f3)"/><circle r="${R * .13}" fill="var(--f2)"/></g>`;
const mvine = x => `<g transform="translate(${x} 60)" fill="none" stroke="var(--f3)" stroke-width="3" stroke-linecap="round">${['1 1', '1 -1', '-1 1', '-1 -1'].map(k => `<g transform="scale(${k})"><path d="M-44 0C-70 -4 -74 -44 -112 -40C-138 -37 -140 -12 -122 -10C-108 -9 -106 -26 -118 -27"/><path d="M-74 -22C-60 -46 -34 -48 -14 -44"/><path d="M-14 -44c-10-8-22-7-26 0 6 6 18 6 26 0zM-112 -40c10-8 24-6 28 2-8 6-20 6-28-2z" fill="var(--f4)" stroke="none"/></g>`).join('')}</g>`;
const mframe = `<svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><rect x="3" y="3" width="994" height="114" rx="5" fill="var(--f1)" stroke="var(--f3)" stroke-width="4"/>${mvine(170)}${mvine(830)}${mrose(170, 60, 44)}${mrose(830, 60, 44)}<path d="M318 60C344 57 350 13 392 13H608C650 13 656 57 682 60C656 63 650 107 608 107H392C350 107 344 63 318 60Z" fill="var(--bg)" stroke="var(--f3)" stroke-width="4"/><rect x="9" y="9" width="982" height="102" rx="2" fill="none" stroke="var(--f3)" stroke-width="1.6" opacity=".7"/></svg>`, mpgno = `<svg viewBox="0 0 40 40" width="26" height="26" aria-hidden="true">${mrose(20, 20, 18)}</svg>`;
function mcolor(p) {
  const st = qset(), B = bms(), run = n => { let x = ''; for (let i = 0; i < n; i++) x += String.fromCharCode(c++); return x; }; let c = 0xfc41, [s, a, L] = Q.m4[p - 1];
  return `<div class="mq${p < 3 ? ' p12' : ''}" style="font-family:qp${p};font-palette:--q${PAPER[st.paper][1]}${st.taj === false ? 'n' : ''}">${L.map(l => l === 0 ? `<div class="ql bs" style="font-family:qp1">${String.fromCharCode(0xfc41, 0xfc42, 0xfc43, 0xfc44)}</div>` : typeof l === 'number' ? `<div class="mhd" role="heading" aria-level="2" aria-label="${esc(sn(-l))}">${mframe}<span>${p3(-l)}</span></div>` : `<div class="ql"><span>${l.map(n => { const k = s + ':' + a, h = `<span class="mw${B[k] > 0 ? ' b' : ''}" data-v="${k}" data-a="bay|${s}|${a}">${run(Math.abs(n))}</span>`; if (n > 0) [s, a] = nextA(s, a) || [s, a]; return h; }).join('')}</span></div>`).join('')}</div>`;
}
/* ---------- запасной вид ---------- */
const mcor = '<svg viewBox="0 0 54 40" aria-hidden="true"><path d="M2 20C10 6 20 4 27 20 20 36 10 34 2 20Z"/><path d="M27 20C31 10 39 8 46 20 39 32 31 30 27 20Z"/><circle cx="14" cy="20" r="4"/><circle cx="37" cy="20" r="2.6"/><path d="M46 20h7M27 3v34" stroke-dasharray="1.5 3"/></svg>';
function mline(p, i) {
  const L = Q.mb[p - 1], l = L[i]; if (l === 0) return `<p class="ml c">${Q.ar[0][0]}</p>`; if (!Array.isArray(l)) return `<div class="mh">${mcor}<span><b>سورة ${Q.m.s[l - 1][0]}</b></span>${mcor}</div>`;
  let e = null; for (let q = p, k = i + 1; !e && q <= 604; q++, k = 0) e = Q.mb[q - 1].slice(k).find(Array.isArray) || null;
  const o = []; let [s, a, w] = l, B = bms();
  for (; ;) { const T = mtok(s, a), same = e && e[0] === s && e[1] === a, x = T.slice(w, same ? e[2] : T.length).join(' '); o.push(`<span class="mw" data-v="${s}:${a}" data-a="bay|${s}|${a}">${x}${same ? '' : ` <span class="an${B[s + ':' + a] > 0 ? ' b' : ''}">${arn(a)}</span>`}</span>`); if (same) break; const n = nextA(s, a); if (!n || (e && n[0] === e[0] && n[1] === e[1] && e[2] === 0)) break;[s, a] = n; w = 0; }
  return `<p class="ml">${o.join(' ')}</p>`;
}
const mtext = p => `<div class="mpb${p < 3 ? ' p12' : ''}" lang="ar">${Q.mb[p - 1].map((_, i) => mline(p, i)).join('')}</div>`;
function mhtml(p) { const f = mfirst(p), r = readP().includes(p), k = MB.f[p]; if (!k) mneed(p); return `<div class="mpt"><span>${sn(f[0])}</span><span>${t('q_juz', { n: mjuz(f[0], f[1]) })}</span></div>${k === 'ok' ? mcolor(p) : k === 'no' && Q.mb ? mtext(p) : `<div class="mq" style="justify-content:center">${loadr}</div>`}<div class="mpn"><span></span><b class="num pno">${mpgno}${p}</b><button class="chip" data-a="qpage|${p}" ${r ? 'disabled' : ''}>${ic('check', 15, 2.4)}${t(r ? 'q_readd' : 'q_read')}</button></div>`; }
const mview = (st, top) => `<div class="rd bk${st.night ? ' night' : ''}${Q.au ? ' pl' : ''} pp-${PAPER[st.paper][1]}" style="--bg:${qbg()}">${top}<div id="mb" dir="rtl">${'<section class="mp"></section>'.repeat(604)}</div><div id="pb">${pbar()}</div></div>`;
/* размер букв один на всю страницу: самая длинная строка входит целиком, остальные растягиваются пробелами */
function mfit(sec) {
  const q = sec.querySelector('.mq'), ls0 = q ? [...q.querySelectorAll('.ql:not(.bs)>span')] : []; if (ls0.length) {
    const W = q.clientWidth, H = q.clientHeight, lh = H / (q.classList.contains('p12') ? 11 : 15); if (!W || !H) return; q.style.fontSize = '40px'; q.style.setProperty('--lh', lh.toFixed(2) + 'px');
    const m = Math.max(...ls0.map(e => e.getBoundingClientRect().width)); q.style.fontSize = Math.min(W / m * 40, lh / 1.72).toFixed(2) + 'px'; return;
  }
  const b = sec.querySelector('.mpb'); if (!b) return; const W = b.clientWidth - 16, H = b.clientHeight, ls = [...b.querySelectorAll('.ml')], n = b.classList.contains('p12') ? 11 : 15, R = 40; if (!W || !H) return;
  b.style.setProperty('--fs', R + 'px'); ls.forEach(e => { e.style.wordSpacing = ''; }); const sp = R * .2, m = ls.map(e => { const r = document.createRange(); r.selectNodeContents(e); return { e, w: r.getBoundingClientRect().width, g: (e.textContent.trim().match(/ /g) || []).length }; });
  const tx = m.filter(x => !x.e.classList.contains('c')), f = Math.min(H / n / 1.72, R * W / Math.max(...tx.map(x => x.w - x.g * sp)));
  b.style.setProperty('--fs', f.toFixed(2) + 'px'); b.style.setProperty('--lh', (H / n).toFixed(2) + 'px');
  tx.forEach(x => { const w = x.w * f / R, d = W - w; if (x.g && (d < 0 || w > W * .6)) x.e.style.wordSpacing = (d / x.g).toFixed(3) + 'px'; });
  /* вторая примерка: на разных телефонах округление разное, а последнее слово резать нельзя */
  tx.forEach(x => { if (!x.g || !x.e.style.wordSpacing) return; const r = document.createRange(); r.selectNodeContents(x.e); const d = W - r.getBoundingClientRect().width; if (Math.abs(d) > .5) x.e.style.wordSpacing = (parseFloat(x.e.style.wordSpacing) + d / x.g).toFixed(3) + 'px'; });
}
function mfill(force) {
  const b = $('#mb'); if (!b) return; const c = MB.cur; [...b.children].forEach((e, i) => { const p = i + 1, nr = Math.abs(p - c) <= 2; if (nr && (force || !e.firstChild)) { e.innerHTML = mhtml(p); mfit(e); } else if (!nr && e.firstChild) e.textContent = ''; }); mhot();
}
function mhead() { const f = mfirst(MB.cur), h = $('#qtt'), q = $('#qpos'); if (h) h.textContent = sn(f[0]); if (q) q.textContent = `${t('q_page', { n: MB.cur })}, ${t('q_juz', { n: mjuz(f[0], f[1]) })}`; }
function mset(p) { if (p === MB.cur) return; MB.cur = p; mfill(); mhead(); const f = mfirst(p); Q.s = f[0]; Q.lk = f[0] + ':' + f[1]; Q.go = f[1]; if (Q.ready) { clearTimeout(Q.lt); Q.lt = setTimeout(() => { if (S.scr === 'read' || S.scr === 'quran' || S.scr === 'today') kvset('last', { s: f[0], a: f[1] }); }, 900); } }
function mscroll(p, smooth) { const b = $('#mb'); if (!b) return; b.scrollTo({ left: -(p - 1) * b.clientWidth, behavior: smooth && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant' }); }
function mopen(s, a) { const p = mpage(s, a); MB.cur = 0; MB.w = $('#mb')?.clientWidth || 0; mscroll(p); mset(p); if (a > 1) { const e = document.querySelectorAll(`#mb [data-v="${s}:${a}"]`); e.forEach(x => x.classList.add('fl')); setTimeout(() => e.forEach(x => x.classList.remove('fl')), 1600); } }
/* экран нарисован заново: вернуть ту же страницу */
function mback() { const b = $('#mb'), p = MB.cur; if (!b || !p || !Q.ready) return; MB.w = b.clientWidth; mscroll(p); mfill(true); mhead(); }
/* подсветка читаемого аята; страница перелистывается сама */
function mhot(sc) { document.querySelectorAll('#mb .mw.on').forEach(e => e.classList.remove('on')); if (Q.au) { const p = mpage(Q.as, Q.on); if (sc && Math.abs(p - MB.cur) === 1) mscroll(p, true); else if (sc && p !== MB.cur) { mscroll(p); mset(p); } document.querySelectorAll(`#mb [data-v="${Q.as}:${Q.on}"]`).forEach(e => e.classList.add('on')); } const b = $('#pb'); if (b) { const h = pbar(); if (b.innerHTML !== h) b.innerHTML = h; const r = b.parentNode; /* пока открыт плеер, страница целиком стоит над ним */ if (r.classList.contains('pl') !== !!Q.au) { r.classList.toggle('pl', !!Q.au); [...$('#mb').children].forEach(e => { if (e.firstChild) mfit(e); }); } } }
let msc = 0; document.addEventListener('scroll', e => { if (e.target.id !== 'mb' || msc) return; msc = requestAnimationFrame(() => { msc = 0; const b = $('#mb'); if (!b || b.clientWidth !== MB.w) return; mset(Math.max(1, Math.min(604, Math.round(-b.scrollLeft / MB.w) + 1))); }); }, true);
addEventListener('resize', () => { const b = $('#mb'); if (!b) return; const p = MB.cur; setTimeout(() => { if (!$('#mb')) return; MB.w = b.clientWidth; mscroll(p); [...b.children].forEach(e => { if (e.firstChild) mfit(e); }); }, 60); });
SH.legend = () => h2(t('q_leg')) + JC[PAPER[qset().paper][1]].map((c, i) => `<div class="li" style="padding:0 4px;min-height:52px"><span style="width:22px;height:22px;border-radius:50%;background:${c};flex:none"></span><span class="g t17m">${t('j' + i)}</span></div>`).join('') + `<p class="t13 sec" style="margin:12px 4px 0">${t('q_src', { v: QTR.map(x => x[2] + ' ' + x[3]).join(', ') })}</p>`;
SH.qrept = () => h2(t('q_rept'), t('q_repn')) + `<div class="chips">${[3, 5, 7, 10, 20].map(n => `<button class="chip" style="min-width:56px" data-a="qrep|${n}">${n}</button>`).join('')}<button class="chip" data-a="qrep|1000000">${t('q_repi')}</button></div>`;
SH.qtrv = () => { const s = Q.s, n = S.sa, st = qset(), ks = st.tr.length ? st.tr : [LG === 'ar' || LG === 'en' ? 'english_saheeh' : 'russian_rwwad'], miss = ks.find(k => !Q.tr[k]); if (miss) { qget(miss).then(x => { Q.tr[miss] = x.s; if (S.sheet === 'qtrv') rs(); }).catch(() => { closes(); toast(t('q_load'), 5000); }); return h2(`${sn(s)}, ${s}:${n}`) + loadr; }
  return h2(`${sn(s)}, ${s}:${n}`) + `<p class="ar" lang="ar" dir="rtl" style="--as:26px">${Q.ar[s - 1][n - 1]}</p>` + ks.map(k => { const z = TT(k, s, n), l = QTR.find(q => q[0] === k); return `<p class="t13 sec" style="margin:12px 4px 2px">${l[1]}, ${l[2]}</p><p style="margin:0 4px;line-height:1.55;white-space:pre-line">${esc(z[0])}</p>${z[1] ? `<details class="fn" style="margin:6px 4px"><summary>${t('q_notes')}</summary><p>${esc(z[1])}</p></details>` : ''}`; }).join(''); };
Object.assign(A, {
  qpaper: i => { qs({ paper: +i }); rs(); keepPos(); }, qtaj: () => { qs({ taj: qset().taj === false }); rs(); keepPos(); },
  qlst: () => { if (S.stack.at(-1) === 'quran') history.back(); else { S.scr = 'quran'; render(); enter('quran'); } },
  bay: (s, a) => { Q.s = +s; open('ayah', +a); }, qrept: n => open('qrept', +n), qtrv: n => open('qtrv', +n),
  qrep: k => { const n = S.sa; closes(); qplay(Q.s, n, +k); },
  qbook: i => { const v = i === undefined || typeof i === 'object' ? !qset().book : +i, had = S.sheet; if (!!qset().book === !!v) return; const L = Q.au ? [Q.as, Q.on] : (Q.lk || Q.s + ':' + (Q.go || 1)).split(':').map(Number); qs({ book: v ? 1 : 0 }); Q.s = L[0]; Q.go = L[1]; Q.lk = ''; Q.ready = false; if (had) closes(); render(); qshow(); }
});
