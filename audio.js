/* Звук: два проигрывателя по очереди. Пока один читает, второй уже загрузил следующий аят, поэтому между аятами нет ожидания. */
function Duo(h) {
  const T = this, mk = () => { const e = new Audio(); e.preload = 'auto'; e.addEventListener('ended', () => { if (T.cur === e && !T.gone) T.step(); }); e.addEventListener('timeupdate', () => { if (T.cur === e) T.near(e); }); e.addEventListener('error', () => { if (T.cur === e && T.tr && e.getAttribute('src')) T.fail(); else e.bad = true; }); return e; };
  T.cur = mk(); T.sp = mk(); T.tr = T.nx = null; T.tm = 0; T.open = false;
  const src = (e, u) => { e.bad = false; e.u = u; e.src = u; };
  T.play = (tr, tap) => {
    clearTimeout(T.tm); T.tm = 0; T.gone = false; T.alt = false; const was = T.cur;
    if (T.sp.u === tr.u && !T.sp.bad) { T.cur = T.sp; T.sp = was; if (tap) was.pause(); if (T.cur.currentTime > 0) try { T.cur.currentTime = 0; } catch { } }
    else { was.pause(); src(was, tr.u); }
    T.tr = tr; const p = T.cur.play();
    /* телефон разрешает звук каждому проигрывателю отдельно и только по касанию: открываем второй сразу */
    if (tap && !T.open) { T.open = true; const s = T.sp; src(s, 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='); const q = s.play(); q?.then(() => { s.pause(); }).catch(() => { }).finally(() => T.prep()); }
    else setTimeout(T.prep, was === T.sp && !tap ? 400 : 0);
    p?.catch(e => { if (T.tr !== tr || e.name !== 'NotAllowedError') return; if (T.cur !== was && !T.once) { T.once = true; T.sp = T.cur; T.cur = was; src(was, tr.u); was.play().catch(() => h.stop()); } else h.stop(); });
  };
  T.prep = () => { if (!T.tr || T.gone) return; const n = h.next(); T.nx = n; if (n && T.sp.u !== n.u) { T.sp.pause(); src(T.sp, n.u); T.sp.load(); } };
  /* следующий аят начинается ровно там, где закончился голос, а не там, где закончился файл */
  T.near = e => { const left = e.duration - e.currentTime; if (!(left < .7) || T.tm || !T.nx || T.sp.u !== T.nx.u || T.sp.readyState < 3) return; T.tm = setTimeout(() => { if (T.cur === e && !e.paused) T.step(); else T.tm = 0; }, Math.max(0, (left - (T.tr.tail || .05)) * 1000)); };
  T.step = () => { const n = h.next(); if (n) { h.on(n); T.play(n); } else { T.gone = true; h.end(); } };
  T.fail = () => { if (T.tr.alt && !T.alt) { T.alt = true; src(T.cur, T.tr.alt); T.cur.play().catch(() => { }); } else h.err(); };
  T.pause = () => { clearTimeout(T.tm); T.tm = 0; T.cur.pause(); T.sp.pause(); };
  T.resume = () => T.cur.play();
  T.stop = () => { T.gone = true; T.tr = T.nx = null; clearTimeout(T.tm); for (const e of [T.cur, T.sp]) { e.pause(); e.removeAttribute('src'); e.u = ''; e.load(); } };
}
/* папки чтецов на everyayah.com и сколько секунд тишины в конце файла (измерено) */
const RD = { 'ar.alafasy': ['Alafasy_128kbps', .05, 'Alafasy_64kbps'], 'ar.husary': ['Husary_128kbps', .38, 'Husary_64kbps'], 'ar.abdurrahmaansudais': ['Abdurrahmaan_As-Sudais_192kbps', .05, 'Abdurrahmaan_As-Sudais_64kbps'], 'ar.mahermuaiqly': ['MaherAlMuaiqly128kbps', .05, 'Maher_AlMuaiqly_64kbps'], 'ar.muhammadayyoub': ['Muhammad_Ayyoub_128kbps', .15, 'Muhammad_Ayyoub_64kbps'], 'ar.shaatree': ['Abu_Bakr_Ash-Shaatree_128kbps', .05, 'Abu_Bakr_Ash-Shaatree_64kbps'] };
const p3 = n => String(n).padStart(3, '0'), recid = () => RD[qset().rec] ? qset().rec : 'ar.alafasy', got = r => LS.get('au', {})[r] || {};
const track = (s, a) => { const r = recid(), d = RD[r], f = p3(s) + p3(a) + '.mp3'; return { s, a, tail: d[1], u: got(r)[s] ? `au/${d[2]}/${f}` : `https://everyayah.com/data/${d[0]}/${f}`, alt: aurl(s, a) }; };

/* ---------- без интернета ---------- */
Object.assign(TX, {
  o_t: ['Без интернета', 'Интернетсиз', 'Интернетсиз', 'Offline', 'بدون إنترنت'],
  o_s: ['Скачай один раз, и читай и слушай где угодно. Лучше через Wi-Fi.', 'Бир жолу жүктөп алып, каалаган жерде окуп, угуңуз. Wi-Fi аркылуу жакшы.', 'Бир марта юклаб олинг, исталган жойда ўқинг ва тингланг. Wi-Fi орқали яхшироқ.', 'Download once, then read and listen anywhere. Wi-Fi is best.', 'نزّل مرة واحدة، ثم اقرأ واستمع في أي مكان. يُفضّل استخدام Wi-Fi.'],
  o_x: ['Коран и азкары', 'Куран жана азкарлар', 'Қуръон ва азкорлар', 'Quran and adhkar', 'القرآن والأذكار'],
  o_xs: ['Арабский текст, твой перевод, книжный вид, дуа', 'Арабча текст, котормоңуз, китеп көрүнүшү, дубалар', 'Арабча матн, таржимангиз, китоб кўриниши, дуолар', 'Arabic text, your translation, book view, duas', 'النص العربي وترجمتك وعرض المصحف والأدعية'],
  o_a: ['Звук Корана', 'Курандын үнү', 'Қуръон овози', 'Quran audio', 'صوت القرآن'],
  o_all: ['Скачать все суры', 'Бардык сүрөлөрдү жүктөө', 'Барча сураларни юклаш', 'Download all surahs', 'تنزيل كل السور'],
  o_stop: ['Остановить', 'Токтотуу', 'Тўхтатиш', 'Stop', 'إيقاف'],
  o_get: ['Скачать', 'Жүктөө', 'Юклаб олиш', 'Download', 'تنزيل'], o_ok: ['Скачано', 'Жүктөлдү', 'Юкланди', 'Downloaded', 'تم التنزيل'],
  o_del: ['Удалить', 'Өчүрүү', 'Ўчириш', 'Delete', 'حذف'],
  o_err: ['Не скачалось. Проверь интернет и место в телефоне.', 'Жүктөлгөн жок. Интернетти жана телефондогу орунду текшериңиз.', 'Юкланмади. Интернет ва телефондаги жойни текширинг.', 'Download failed. Check your internet and free space.', 'تعذر التنزيل. تحقق من الإنترنت والمساحة المتاحة.'],
  o_no: ['Этот браузер не умеет хранить файлы. Открой программу с главного экрана телефона.', 'Бул браузер файл сактай албайт. Программаны телефондун башкы экранынан ачыңыз.', 'Бу браузер файл сақлай олмайди. Дастурни телефоннинг бош экранидан очинг.', 'This browser cannot store files. Open the app from your home screen.', 'هذا المتصفح لا يحفظ الملفات. افتح التطبيق من الشاشة الرئيسية.']
});
const O = { busy: null, n: 0, of: 0, stop: false };
const canOff = () => 'caches' in window && !!navigator.serviceWorker?.controller, otexts = () => [...new Set(['meta', 'ar', 'mushaf', 'fast', 'dua', 'dua_ru', 'dua_' + dl(), ...qset().tr])].map(k => 'q/' + k + '.json').concat(['font/amiri-quran.woff2'], [...new Set(Object.values(DA))].map(n => `az/${n}.mp3`));
SH.off = () => {
  const g = got(recid()), tx = LS.get('ofx') === qset().tr.join() + dl(), row = (i, title, sub, right) => `<div class="li" style="padding:6px 4px">${ic(i, 22)}<span class="g"><span class="t17m" style="display:block">${title}</span>${sub ? `<span class="t13 sec" style="display:block">${sub}</span>` : ''}</span>${right}</div>`, bt = (a, x, c = '') => `<button class="chip ${c}" data-a="${a}">${x}</button>`, ok = `<span class="acc" role="img" aria-label="${t('o_ok')}">${ic('check', 22, 2.4)}</span>`, pr = () => `<span class="t15b acc num" id="opr">${O.n} / ${O.of}</span>`;
  if (!Q.m) { qget('meta').then(m => { Q.m = m; if (S.sheet === 'off') rs(); }).catch(() => { }); return h2(t('o_t')) + loadr; }
  return h2(t('o_t'), t('o_s')) + (canOff() ? '' : `<p class="err" style="margin-bottom:8px">${t('o_no')}</p>`) + row('book-open', t('o_x'), t('o_xs'), O.busy === 'x' ? pr() : tx ? ok : bt('ofx', t('o_get'), 'acc')) + `<h3 class="t15b" style="margin:18px 4px 0">${t('o_a')}</h3><p class="t13 sec" style="margin:0 4px 6px">${recn(recid())}</p><button class="cta lt" data-a="${O.all ? 'ofstop' : 'ofall'}">${t(O.all ? 'o_stop' : 'o_all')}</button>` + Q.m.s.map((x, i) => { const s = i + 1; return `<div class="li" style="padding:4px"><span class="av num" style="width:36px;height:36px;font-size:13px;border-radius:12px">${s}</span><span class="g t17m">${sn(s)}</span>${O.busy === s ? pr() : g[s] ? `<button class="chip" data-a="ofdel|${s}" aria-label="${t('o_del')}: ${sn(s)}">${ic('check', 18, 2.4)}${ic('trash-2', 17)}</button>` : `<button class="chip acc" data-a="ofs|${s}" aria-label="${t('o_get')}: ${sn(s)}">${ic('download', 18)}</button>`}</div>`; }).join('');
};
const oprog = () => { const e = $('#opr'); if (e) e.textContent = O.n + ' / ' + O.of; };
/* по шесть файлов сразу; при обрыве скачанное остаётся, продолжится с того же места */
async function grab(cache, list) { const c = await caches.open(cache); O.n = 0; O.of = list.length; let i = 0, bad = null; await Promise.all(Array.from({ length: 6 }, async () => { while (i < list.length && !bad && !O.stop) { const [key, url] = list[i++]; try { if (!await c.match(key)) { const r = await fetch(url); if (r.status !== 200) throw 0; await c.put(key, r); } O.n++; oprog(); } catch (e) { bad = e || 1; } } })); if (bad) throw bad; return !O.stop; }
async function gsura(s) { const r = recid(), d = RD[r][2], n = Q.m.s[s - 1][2]; O.busy = s; rs(); const ok = await grab('vird-audio', Array.from({ length: n }, (_, i) => { const f = p3(s) + p3(i + 1) + '.mp3'; return [`au/${d}/${f}`, `https://everyayah.com/data/${d}/${f}`]; })); if (ok) { const a = LS.get('au', {}); (a[r] ??= {})[s] = 1; LS.set('au', a); } return ok; }
const off = async f => { if (O.busy) return; if (!canOff()) { toast(t('o_no'), 5000); return; } O.stop = false; try { navigator.storage?.persist?.(); } catch { } try { await f(); } catch { toast(t('o_err'), 5000); } O.busy = null; O.all = false; if (S.sheet === 'off') rs(); };
Object.assign(A, {
  ofx: () => off(async () => { O.busy = 'x'; rs(); if (await grab('vird-app-pics-6', otexts().map(u => [u, u]))) { LS.set('ofx', qset().tr.join() + dl()); toast(t('o_ok')); } }),
  ofs: s => off(() => gsura(+s)), ofall: () => off(async () => { O.all = true; for (let s = 1; s <= 114 && !O.stop; s++) if (!got(recid())[s]) await gsura(s); }), ofstop: () => { O.stop = true; },
  ofdel: async s => { const r = recid(), d = RD[r][2], a = LS.get('au', {}); delete a[r]?.[s]; LS.set('au', a); rs(); const c = await caches.open('vird-audio'); for (let i = 1; i <= Q.m.s[s - 1][2]; i++) await c.delete(`au/${d}/${p3(s)}${p3(i)}.mp3`); }
});

/* ---------- звук в азкарах ---------- */
/* записи «Хисн аль-муслим», чтец Хамад ад-Дурейхим; только там, где слова записи совпадают с текстом. Аяты читает выбранный чтец. */
const DA = { 3518: 59, 5882: 108, 3504: 16, 5431: 180, 4828: 181, 10110: 184, 5932: 216, 5473: 126, 5141: 122 };
Object.assign(TX, { d_play: ['Слушать', 'Угуу', 'Тинглаш', 'Listen', 'استماع'], d_by: ['Чтец дуа: Хамад ад-Дурейхим, «Хисн аль-муслим».', 'Дубаларды окуган: Хамад ад-Дурейхим, «Хисн аль-муслим».', 'Дуоларни ўқиган: Ҳамад ад-Дурайҳим, «Ҳисн ал-муслим».', 'Dua recordings: Hamad al-Duraihim, Hisn al-Muslim.', 'تسجيل الأدعية: حمد الدريهم، حصن المسلم.'] });
const DU = { k: null, d: null, l: [], i: 0 };
const dlist = k => { const e = D.b.i[k]; if (e.q) return e.q.flatMap(([s, a, b]) => [...(s !== 2 ? [track(1, 1)] : []), ...Array.from({ length: b - a + 1 }, (_, i) => track(s, a + i))]); return DA[k] ? [{ u: `az/${DA[k]}.mp3`, tail: .1 }] : []; };
const dsnd = k => D.b.i[k].q || DA[k] ? `<button class="chip dpl" data-a="dpl|${k}" aria-pressed="${DU.k === k}">${ic(DU.k === k ? 'pause' : 'play', 16, 2)}${t(DU.k === k ? 'q_pause' : 'd_play')}</button>` : '';
function dmarks() { document.querySelectorAll('.dpl').forEach(b => { b.outerHTML = dsnd(b.dataset.a.split('|')[1]); }); }
function dstop() { if (!DU.k) return; DU.d.stop(); DU.k = null; dmarks(); }
A.dpl = k => { if (DU.k === k) { dstop(); return; } DU.d ??= new Duo({ next: () => DU.l[DU.i + 1] || null, on: () => { DU.i++; }, end: dstop, stop: dstop, err: () => { dstop(); toast(t('q_noaud')); } }); DU.k = k; DU.l = dlist(k); DU.i = 0; DU.d.play(DU.l[0], true); dmarks(); };
