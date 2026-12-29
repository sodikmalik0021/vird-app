/* Книжный вид: 604 страницы по 15 строк, как в мединском мусхафе. В q/mushaf.json лежат только места разрыва строк,
   сам текст берётся из q/ar.json без изменений. Число в строке: 0 басмала, 1..114 заголовок суры. */
Object.assign(TX, {
  q_view: ['Вид', 'Көрүнүш', 'Кўриниш', 'View', 'العرض'], q_vlist: ['Списком', 'Тизме', 'Рўйхат', 'List', 'قائمة'], q_vbook: ['Книгой', 'Китеп', 'Китоб', 'Book', 'مصحف'],
  q_juz: ['Джуз {n}', '{n}-пара', '{n}-жуз', 'Juz {n}', 'الجزء {n}'],
  q_rept: ['Повторять для заучивания', 'Жаттоо үчүн кайталоо', 'Ёдлаш учун такрорлаш', 'Repeat to memorise', 'تكرار للحفظ'],
  q_repn: ['Сколько раз', 'Канча жолу', 'Неча марта', 'How many times', 'كم مرة'], q_repi: ['Без остановки', 'Токтобой', 'Тўхтовсиз', 'Non-stop', 'بلا توقف'],
  q_left: ['осталось {n}', '{n} калды', '{n} қолди', '{n} left', 'متبقٍ {n}']
});
const MB = { cur: 0, w: 0, tk: {} };
const mtok = (s, a) => MB.tk[s + ':' + a] ??= Q.ar[s - 1][a - 1].split(' ').filter(Boolean), mjuz = (s, a) => Q.m.j[s - 1][a - 1], mpage = (s, a) => Q.m.p[s - 1][a - 1];
const mfirst = p => Q.mb[p - 1].find(Array.isArray), nextA = (s, a) => a < Q.m.s[s - 1][2] ? [s, a + 1] : s < 114 ? [s + 1, 1] : null;
const mcor = '<svg viewBox="0 0 54 40" aria-hidden="true"><path d="M2 20C10 6 20 4 27 20 20 36 10 34 2 20Z"/><path d="M27 20C31 10 39 8 46 20 39 32 31 30 27 20Z"/><circle cx="14" cy="20" r="4"/><circle cx="37" cy="20" r="2.6"/><path d="M46 20h7M27 3v34" stroke-dasharray="1.5 3"/></svg>';
function mline(p, i) {
  const L = Q.mb[p - 1], l = L[i]; if (l === 0) return `<p class="ml c">${Q.ar[0][0]}</p>`; if (!Array.isArray(l)) return `<div class="mh">${mcor}<span><b>سورة ${Q.m.s[l - 1][0]}</b></span>${mcor}</div>`;
  let e = null; for (let q = p, k = i + 1; !e && q <= 604; q++, k = 0) e = Q.mb[q - 1].slice(k).find(Array.isArray) || null;
  const o = []; let [s, a, w] = l, B = bms();
  for (; ;) { const T = mtok(s, a), same = e && e[0] === s && e[1] === a, x = T.slice(w, same ? e[2] : T.length).join(' '); o.push(`<span class="mw" data-v="${s}:${a}" data-a="bay|${s}|${a}">${x}${same ? '' : ` <i class="me${a > 99 ? ' s' : ''}${B[s + ':' + a] > 0 ? ' b' : ''}">${arn(a)}</i>`}</span>`); if (same) break; const n = nextA(s, a); if (!n || (e && n[0] === e[0] && n[1] === e[1] && e[2] === 0)) break;[s, a] = n; w = 0; }
  return `<p class="ml">${o.join(' ')}</p>`;
}
function mhtml(p) { const f = mfirst(p), r = readP().includes(p), last = Q.mb[p - 1].findLast?.(Array.isArray) || f; return `<div class="mpt"><span lang="ar">سورة ${Q.m.s[f[0] - 1][0]}</span><span>${t('q_juz', { n: mjuz(f[0], f[1]) })}</span></div><div class="mpb${p < 3 ? ' p12' : ''}" lang="ar">${Q.mb[p - 1].map((_, i) => mline(p, i)).join('')}</div><div class="mpn"><span></span><b class="num">${p}</b><button class="chip" data-a="qpage|${p}" ${r ? 'disabled' : ''}>${ic('check', 15, 2.4)}${t(r ? 'q_readd' : 'q_read')}</button></div>`; }
const mview = (st, top) => `<div class="rd bk${st.night ? ' night' : ''}">${top}<div id="mb" dir="rtl">${'<section class="mp"></section>'.repeat(604)}</div><div id="pb">${pbar()}</div></div>`;
/* размер букв один на всю страницу: самая длинная строка входит целиком, остальные растягиваются пробелами */
function mfit(sec) {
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
function mhot(sc) { document.querySelectorAll('#mb .mw.on').forEach(e => e.classList.remove('on')); if (Q.au) { const p = mpage(Q.as, Q.on); if (sc && Math.abs(p - MB.cur) === 1) mscroll(p, true); else if (sc && p !== MB.cur) { mscroll(p); mset(p); } document.querySelectorAll(`#mb [data-v="${Q.as}:${Q.on}"]`).forEach(e => e.classList.add('on')); } const b = $('#pb'); if (b) { const h = pbar(); if (b.innerHTML !== h) b.innerHTML = h; } }
let msc = 0; document.addEventListener('scroll', e => { if (e.target.id !== 'mb' || msc) return; msc = requestAnimationFrame(() => { msc = 0; const b = $('#mb'); if (!b || b.clientWidth !== MB.w) return; mset(Math.max(1, Math.min(604, Math.round(-b.scrollLeft / MB.w) + 1))); }); }, true);
addEventListener('resize', () => { const b = $('#mb'); if (!b) return; const p = MB.cur; setTimeout(() => { if (!$('#mb')) return; MB.w = b.clientWidth; mscroll(p); [...b.children].forEach(e => { if (e.firstChild) mfit(e); }); }, 60); });
SH.qrept = () => h2(t('q_rept'), t('q_repn')) + `<div class="chips">${[3, 5, 7, 10, 20].map(n => `<button class="chip" style="min-width:56px" data-a="qrep|${n}">${n}</button>`).join('')}<button class="chip" data-a="qrep|1000000">${t('q_repi')}</button></div>`;
SH.qtrv = () => { const s = Q.s, n = S.sa, st = qset(), ks = st.tr.length ? st.tr : [LG === 'ar' || LG === 'en' ? 'english_saheeh' : 'russian_rwwad'], miss = ks.find(k => !Q.tr[k]); if (miss) { qget(miss).then(x => { Q.tr[miss] = x.s; if (S.sheet === 'qtrv') rs(); }).catch(() => { closes(); toast(t('q_load'), 5000); }); return h2(`${sn(s)}, ${s}:${n}`) + loadr; }
  return h2(`${sn(s)}, ${s}:${n}`) + `<p class="ar" lang="ar" dir="rtl" style="--as:26px">${Q.ar[s - 1][n - 1]}</p>` + ks.map(k => { const z = TT(k, s, n), l = QTR.find(q => q[0] === k); return `<p class="t13 sec" style="margin:12px 4px 2px">${l[1]}, ${l[2]}</p><p style="margin:0 4px;line-height:1.55;white-space:pre-line">${esc(z[0])}</p>${z[1] ? `<details class="fn" style="margin:6px 4px"><summary>${t('q_notes')}</summary><p>${esc(z[1])}</p></details>` : ''}`; }).join(''); };
Object.assign(A, {
  qlst: () => { if (S.stack.at(-1) === 'quran') history.back(); else { S.scr = 'quran'; render(); enter('quran'); } },
  bay: (s, a) => { Q.s = +s; open('ayah', +a); }, qrept: n => open('qrept', +n), qtrv: n => open('qtrv', +n),
  qrep: k => { const n = S.sa; closes(); Q.rep = { s: Q.s, a: n, n: +k }; qplay(Q.s, n); },
  qbook: i => { const v = i === undefined || typeof i === 'object' ? !qset().book : +i, had = S.sheet; if (!!qset().book === !!v) return; const L = Q.au ? [Q.as, Q.on] : (Q.lk || Q.s + ':' + (Q.go || 1)).split(':').map(Number); qs({ book: v ? 1 : 0 }); Q.s = L[0]; Q.go = L[1]; Q.lk = ''; Q.ready = false; if (had) closes(); render(); qshow(); }
});
