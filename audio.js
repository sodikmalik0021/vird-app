/* Звук: вся сура читается одним непрерывным файлом (mp3quran.net), а q/t_*.json знает, на какой секунде начинается каждый аят.
   Поэтому между аятами нечего загружать и нет паузы, и чтение не прерывается при погашенном экране. */
const AU = 'https://cdn.mp3quran.net/audio/', RD = { 'ar.alafasy': ['mishary-alafasy', 'alafasy', 128, 'Alafasy_64kbps'], 'ar.husary': ['mahmoud-husary', 'husary', 128, 'Husary_64kbps'], 'ar.abdurrahmaansudais': ['abdulrahman-sudais', 'sudais', 128, 'Abdurrahmaan_As-Sudais_64kbps'], 'ar.mahermuaiqly': ['maher-muaiqly', 'maher', 64, 'Maher_AlMuaiqly_64kbps'], 'ar.muhammadayyoub': ['muhammad-ayyub', 'ayyub', 96, 'Muhammad_Ayyoub_64kbps'], 'ar.shaatree': ['abubakr-shatri', 'shatri', 128, 'Abu_Bakr_Ash-Shaatree_64kbps'] };
const p3 = n => String(n).padStart(3, '0'), recid = () => RD[qset().rec] ? qset().rec : 'ar.alafasy', got = r => LS.get('au2', {})[r] || {};
const surl = s => { const f = RD[recid()][0]; return got(recid())[s] ? `au/${f}/${p3(s)}.mp3` : `${AU}${f}/r1/${p3(s)}.mp3`; }, smb = s => Q.tm ? Math.max(1, Math.round(Q.tm[s - 1].at(-1) * RD[recid()][2] / 8000)) : 0;
/* метки времени: сотые доли секунды, каждая следующая от предыдущей; последняя это конец суры */
async function tload() { const n = RD[recid()][1]; if (Q.tmn === n) return; const T = await qget('t_' + n); Q.tm = T.map(d => { let x = 0; return d.map(v => (x += v) / 100); }); Q.tmn = n; }
/* iPhone играет при погашенном экране, только если программа заявила, что это музыка, а не звук страницы */
const abg = () => { try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch { } };
const mkau = () => { const e = document.createElement('audio'); e.setAttribute('playsinline', ''); e.preload = 'auto'; e.hidden = true; document.body.append(e); return e; };
/* журнал звука: последние события, чтобы понять, почему телефон остановил чтение */
const alog = (x, e) => { const l = LS.get('alog', []); l.push(new Date().toTimeString().slice(0, 8) + ' ' + x + (e ? ' ' + Math.floor(e.currentTime) + 'с' : '') + (document.hidden ? ' экран погашен' : '')); LS.set('alog', l.slice(-40)); };
function Reel(h) {
  const T = this, e = T.e = mkau(); T.gone = true; T.s = T.a = 0; T.u = ''; T.want = null; T.rep = null; T.user = false; let iv = 0, was = 0, tries = 0;
  T.play = (s, a, rep) => {
    const t0 = a === 1 && !rep ? 0 : Q.tm[s - 1][a - 1], u = surl(s); T.gone = false; T.user = false; T.s = s; T.a = a; T.rep = rep || null; was = 0; e.loop = !!(rep || h.next(s)); abg();
    if (T.u !== u) { T.u = u; T.want = t0; e.src = u + (t0 ? '#t=' + t0 : ''); } else if (e.readyState > 0) { T.want = null; e.currentTime = t0; } else T.want = t0;
    e.play().catch(x => { alog('отказ ' + x.name, e); if (x.name === 'NotAllowedError') h.stop(); });
  };
  const put = () => { if (T.want == null) return; const w = T.want; T.want = null; if (Math.abs(e.currentTime - w) > .2) e.currentTime = w; };
  const over = () => { if (T.rep) { if (--T.rep.n > 0) { e.currentTime = Q.tm[T.s - 1][T.a - 1]; return; } T.rep = null; T.gone = true; e.pause(); h.end(); return; } const n = h.next(T.s); if (n) { T.play(n, 1); h.on(n, 1); } else { T.gone = true; e.pause(); h.end(); } };
  const tick = () => {
    if (T.gone || T.want != null || e.seeking || !Q.tm) return; const t = e.currentTime, L = Q.tm[T.s - 1];
    if (T.rep) { if (t >= L[T.a] - .05 || (was > t + 1 && t < 1)) { was = 0; over(); } else was = t; return; }
    /* конец суры: запись закольцована и событие «конец» не наступает, иначе iPhone закрыл бы звук и не дал начать следующую суру */
    if (e.loop && was > e.duration - 3 && t < 2) { was = 0; over(); return; } was = t;
    let a = T.a; while (a < L.length - 1 && t >= L[a] - .03) a++; while (a > 1 && t < L[a - 1] - .4) a--; if (a !== T.a) { T.a = a; h.on(T.s, a); }
  };
  T.pos = () => { try { if (e.duration > 0 && isFinite(e.duration)) navigator.mediaSession.setPositionState({ duration: e.duration, playbackRate: 1, position: Math.min(e.duration, e.currentTime) }); } catch { } };
  e.addEventListener('loadedmetadata', put); e.addEventListener('timeupdate', tick); e.addEventListener('seeked', () => T.pos());
  e.addEventListener('playing', () => { put(); tries = 0; clearInterval(iv); iv = setInterval(tick, 50); alog('играет', e); h.state(true); T.pos(); });
  e.addEventListener('pause', () => {
    clearInterval(iv); if (T.gone || e.ended) return; alog(T.user ? 'пауза' : 'остановил телефон', e);
    /* экран погас, и телефон сам остановил чтение: продолжаем. Звонок и другие программы не перебиваем */
    if (!T.user && T.hid && Date.now() - T.hid < 4000 && tries++ < 3) { abg(); setTimeout(() => { if (!T.gone && !T.user && e.paused) e.play().catch(x => { alog('отказ ' + x.name, e); h.state(false); }); }, 80 * tries); return; } h.state(false);
  });
  e.addEventListener('ended', () => { clearInterval(iv); if (!T.gone) over(); }); for (const k of ['stalled', 'waiting']) e.addEventListener(k, () => { if (document.hidden) alog(k === 'stalled' ? 'нет данных' : 'ждёт загрузки', e); });
  e.addEventListener('error', () => { if (!T.u) return; alog('ошибка ' + e.error?.code, e); T.u = ''; T.gone = true; h.err(); });
  T.vis = () => { if (T.gone) return; T.hid = document.hidden ? Date.now() : 0; abg(); alog(document.hidden ? 'экран погас' : 'экран включён', e); if (!document.hidden) { tick(); h.state(!e.paused); hot(true); } }; document.addEventListener('visibilitychange', T.vis);
  T.pause = () => { T.user = true; e.pause(); }; T.resume = () => { T.user = false; abg(); return e.play(); }; T.seek = t => { e.currentTime = t; };
  T.stop = () => { T.gone = true; T.u = ''; clearInterval(iv); document.removeEventListener('visibilitychange', T.vis); e.pause(); e.removeAttribute('src'); e.load(); e.remove(); };
}
SH.alog = () => h2('Журнал звука') + `<p class="t13 sec" style="margin:0 4px 10px">Если чтение снова остановится, пришли скриншот этого списка.</p><div class="t15 num" style="margin:0 4px;line-height:1.7">${LS.get('alog', []).slice().reverse().map(esc).join('<br>') || 'Пока пусто'}</div>`;
try { if (LS.get('au')) { LS.set('au', null); caches.delete('vird-audio'); } } catch { }

/* ---------- без интернета ---------- */
Object.assign(TX, {
  o_t: ['Без интернета', 'Интернетсиз', 'Интернетсиз', 'Offline', 'بدون إنترنت'],
  o_s: ['Скачай один раз, и читай и слушай где угодно. Лучше через Wi-Fi.', 'Бир жолу жүктөп алып, каалаган жерде окуп, угуңуз. Wi-Fi аркылуу жакшы.', 'Бир марта юклаб олинг, исталган жойда ўқинг ва тингланг. Wi-Fi орқали яхшироқ.', 'Download once, then read and listen anywhere. Wi-Fi is best.', 'نزّل مرة واحدة، ثم اقرأ واستمع في أي مكان. يُفضّل استخدام Wi-Fi.'],
  o_x: ['Коран и азкары', 'Куран жана азкарлар', 'Қуръон ва азкорлар', 'Quran and adhkar', 'القرآن والأذكار'],
  o_xs: ['Арабский текст, твой перевод, книжный вид, дуа', 'Арабча текст, котормоңуз, китеп көрүнүшү, дубалар', 'Арабча матн, таржимангиз, китоб кўриниши, дуолар', 'Arabic text, your translation, book view, duas', 'النص العربي وترجمتك وعرض المصحف والأدعية'],
  o_a: ['Звук Корана', 'Курандын үнү', 'Қуръон овози', 'Quran audio', 'صوت القرآن'],
  o_all: ['Скачать все суры', 'Бардык сүрөлөрдү жүктөө', 'Барча сураларни юклаш', 'Download all surahs', 'تنزيل كل السور'],
  o_stop: ['Остановить', 'Токтотуу', 'Тўхтатиш', 'Stop', 'إيقاف'],
  o_mb: ['{n} МБ', '{n} МБ', '{n} МБ', '{n} MB', '{n} م.ب'],
  o_get: ['Скачать', 'Жүктөө', 'Юклаб олиш', 'Download', 'تنزيل'], o_ok: ['Скачано', 'Жүктөлдү', 'Юкланди', 'Downloaded', 'تم التنزيل'],
  o_del: ['Удалить', 'Өчүрүү', 'Ўчириш', 'Delete', 'حذف'],
  o_err: ['Не скачалось. Проверь интернет и место в телефоне.', 'Жүктөлгөн жок. Интернетти жана телефондогу орунду текшериңиз.', 'Юкланмади. Интернет ва телефондаги жойни текширинг.', 'Download failed. Check your internet and free space.', 'تعذر التنزيل. تحقق من الإنترنت والمساحة المتاحة.'],
  o_no: ['Этот браузер не умеет хранить файлы. Открой программу с главного экрана телефона.', 'Бул браузер файл сактай албайт. Программаны телефондун башкы экранынан ачыңыз.', 'Бу браузер файл сақлай олмайди. Дастурни телефоннинг бош экранидан очинг.', 'This browser cannot store files. Open the app from your home screen.', 'هذا المتصفح لا يحفظ الملفات. افتح التطبيق من الشاشة الرئيسية.']
});
const ofk = () => ['4', recid(), ...qset().tr, dl()].join();
const O = { busy: null, n: 0, of: 0, stop: false };
const canOff = () => 'caches' in window && !!navigator.serviceWorker?.controller, otexts = () => [...new Set(['meta', 'ar', 'mushaf', 'm4', 't_' + RD[recid()][1], 'fast', 'six', 'dua', 'dua_ru', 'dua_' + dl(), ...qset().tr])].map(k => 'q/' + k + '.json').concat(['font/amiri-quran.woff2'], [...new Set(Object.values(DA))].map(n => `az/${n}.mp3`), dayahs());
SH.off = () => {
  const g = got(recid()), tx = LS.get('ofx') === ofk(), row = (i, title, sub, right) => `<div class="li" style="padding:6px 4px">${ic(i, 22)}<span class="g"><span class="t17m" style="display:block">${title}</span>${sub ? `<span class="t13 sec" style="display:block">${sub}</span>` : ''}</span>${right}</div>`, bt = (a, x, c = '') => `<button class="chip ${c}" data-a="${a}">${x}</button>`, ok = `<span class="acc" role="img" aria-label="${t('o_ok')}">${ic('check', 22, 2.4)}</span>`, pr = () => `<span class="t15b acc num" id="opr">${O.n} / ${O.of}</span>`;
  if (!Q.m || !Q.tm || !D.b) { Promise.all([Q.m || qget('meta').then(m => { Q.m = m; }), tload(), D.b || qget('dua').then(b => { D.b = b; })]).then(() => { if (S.sheet === 'off') rs(); }).catch(() => { }); return h2(t('o_t')) + loadr; }
  return h2(t('o_t'), t('o_s')) + (canOff() ? '' : `<p class="err" style="margin-bottom:8px">${t('o_no')}</p>`) + row('book-open', t('o_x'), t('o_xs'), O.busy === 'x' ? pr() : tx ? ok : bt('ofx', t('o_get'), 'acc')) + `<h3 class="t15b" style="margin:18px 4px 0">${t('o_a')}</h3><p class="t13 sec" style="margin:0 4px 6px">${recn(recid())}</p><button class="cta lt" data-a="${O.all ? 'ofstop' : 'ofall'}">${t(O.all ? 'o_stop' : 'o_all')}</button>` + Q.m.s.map((x, i) => { const s = i + 1; return `<div class="li" style="padding:4px"><span class="av num" style="width:36px;height:36px;font-size:13px;border-radius:12px">${s}</span><span class="g"><span class="t17m" style="display:block">${sn(s)}</span><span class="t13 sec num">${t('o_mb', { n: g[s] || smb(s) })}</span></span>${O.busy === s ? pr() : g[s] ? `<button class="chip" data-a="ofdel|${s}" aria-label="${t('o_del')}: ${sn(s)}">${ic('check', 18, 2.4)}${ic('trash-2', 17)}</button>` : `<button class="chip acc" data-a="ofs|${s}" aria-label="${t('o_get')}: ${sn(s)}">${ic('download', 18)}</button>`}</div>`; }).join('');
};
const oprog = () => { const e = $('#opr'); if (e) e.textContent = O.n + ' / ' + O.of; };
/* по шесть файлов сразу; при обрыве скачанное остаётся, продолжится с того же места */
async function grab(cache, list) { const c = await caches.open(cache); O.n = 0; O.of = list.length; let i = 0, bad = null; await Promise.all(Array.from({ length: 6 }, async () => { while (i < list.length && !bad && !O.stop) { const [key, url] = list[i++]; try { if (!await c.match(key)) { const r = await fetch(url); if (r.status !== 200) throw 0; await c.put(key, r); } O.n++; oprog(); } catch (e) { bad = e || 1; } } })); if (bad) throw bad; return !O.stop; }
async function gsura(s) {
  const r = recid(), f = RD[r][0]; O.busy = s; O.n = 0; O.of = smb(s); rs(); const x = await fetch(`${AU}${f}/r1/${p3(s)}.mp3`); if (x.status !== 200) throw 0; let n = 0, body = x.body;
  if (body?.getReader && window.ReadableStream) { const d = body.getReader(); body = new ReadableStream({ async pull(c) { if (O.stop) { d.cancel(); c.error(0); return; } const { done, value } = await d.read(); if (done) { c.close(); return; } n += value.length; O.n = Math.round(n / 1e6); oprog(); c.enqueue(value); } }); }
  const c = await caches.open('vird-surah'), k = `au/${f}/${p3(s)}.mp3`; try { await c.put(k, new Response(body, { headers: { 'Content-Type': 'audio/mpeg' } })); } catch (e) { await c.delete(k); if (O.stop) return false; throw e; }
  const a = LS.get('au2', {}); (a[r] ??= {})[s] = Math.max(1, Math.round(n / 1e6) || smb(s)); LS.set('au2', a); return true;
}
const off = async f => { if (O.busy) return; if (!canOff()) { toast(t('o_no'), 5000); return; } O.stop = false; try { navigator.storage?.persist?.(); } catch { } try { await f(); } catch { toast(t('o_err'), 5000); } O.busy = null; O.all = false; if (S.sheet === 'off') rs(); };
Object.assign(A, {
  ofx: () => off(async () => { O.busy = 'x'; rs(); if (await grab('vird-app-pics-6', otexts().map(u => [u, u]))) { LS.set('ofx', ofk()); toast(t('o_ok')); } }),
  ofs: s => off(() => gsura(+s)), ofall: () => off(async () => { O.all = true; for (let s = 1; s <= 114 && !O.stop; s++) if (!got(recid())[s]) await gsura(s); }), ofstop: () => { O.stop = true; },
  ofdel: async s => { const r = recid(), a = LS.get('au2', {}); delete a[r]?.[s]; LS.set('au2', a); rs(); (await caches.open('vird-surah')).delete(`au/${RD[r][0]}/${p3(s)}.mp3`); }
});

/* ---------- звук в азкарах ---------- */
/* записи «Хисн аль-муслим», чтец Сулейман аш-Шувейхи, и восемь азкаров безымянного чтеца; там, где слова записи не совпадают с текстом слово в слово (DV), человек видит пометку. Аяты читает выбранный чтец. */
const DV = new Set(['5507', '10947', '6034', '6335', '10571', '6003', '5976', '6177', '3578', '5502', '10576', '5377', '5490e', '65906', 'z2', 'z6']);
const DA = { 10110: 'v10110', 10571: 'v10571', 10576: 'v10576', 10947: 'v10947', 3008: 'v3008', 3504: 'v3504', 3518: 'v3518', 3578: 'v3578', 4828: 'v4828', 5141: 'v5141', 5377: 'v5377', 5431: 'v5431', 5473: 'v5473', 5485: 'v5485', '5490e': 'v5490e', '5490m': 'v5490m', 5502: 'v5502', 5503: 'v5503', 5508: 'v5508', 5882: 'v5882', 5932: 'v5932', 5976: 'v5976', 6003: 'v6003', 6034: 'v6034', 6093: 'v6093', 6112: 'v6112', '6112b': 'v6112b', 6177: 'v6177', 6335: 'v6335', '65092i': 'v65092i', '65092o': 'v65092o', 65102: 'v65102', 65905: 'v65905', 65906: 'v65906', 8294: 'v8294', z1: 'vz1', z2: 'vz2', z3: 'vz3', z4: 'vz4', z5: 'vz5', z6: 'vz6', 5507: 'vz5' };
Object.assign(TX, { d_play: ['Слушать', 'Угуу', 'Тинглаш', 'Listen', 'استماع'], d_by: ['Дуа и зикры читает Сулейман аш-Шувейхи, «Хисн аль-муслим». Восемь утренних и вечерних азкаров: чтец, имя которого в источнике не указано. Записи замедлены, голос аш-Шувейхи сделан чуть ниже.', 'Дуба жана зикирлерди Сулейман аш-Шувейхи окуйт, «Хисн аль-муслим». Таңкы жана кечки сегиз азкар: булакта окуучунун аты көрсөтүлгөн эмес. Жазуулар жайлатылган, аш-Шувейхинин үнү бир аз жоондотулган.', 'Дуо ва зикрларни Сулаймон аш-Шувайҳи ўқийди, «Ҳисн ал-муслим». Тонгги ва кечки саккиз азкор: манбада ўқувчининг исми кўрсатилмаган. Ёзувлар секинлаштирилган, аш-Шувайҳи овози бироз йўғонлаштирилган.', 'Duas and dhikr are read by Sulaiman al-Shuwaihi, Hisn al-Muslim. Eight morning and evening adhkar: the source does not name the reader. The recordings are slowed down, and al-Shuwaihi’s voice is made slightly deeper.', 'الأدعية والأذكار بصوت سليمان الشويهي، حصن المسلم. ثمانية من أذكار الصباح والمساء: لم يُذكر اسم القارئ في المصدر. أُبطئت التسجيلات وخُفّضت طبقة صوت الشويهي قليلًا.'] });
const DU = { k: null, e: null, b: {} };
/* аяты для азкаров склеиваются в один файл, поэтому тоже звучат без пауз */
const aya = (s, a) => `https://everyayah.com/data/${RD[recid()][3]}/${p3(s)}${p3(a)}.mp3`, dlist = k => D.b.i[k].q.flatMap(([s, a, b]) => [...(s !== 2 ? [aya(1, 1)] : []), ...Array.from({ length: b - a + 1 }, (_, i) => aya(s, a + i))]), dayahs = () => D.b ? [...new Set(Object.keys(D.b.i).filter(k => D.b.i[k].q).flatMap(dlist))] : [];
function frames(b) {
  let u = new Uint8Array(b), i = 0, n = u.length; if (u[0] === 73 && u[1] === 68 && u[2] === 51) i = 10 + ((u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | u[9] & 127); while (i < n - 4 && !(u[i] === 255 && (u[i + 1] & 224) === 224)) i++;
  if (u[n - 128] === 84 && u[n - 127] === 65 && u[n - 126] === 71) n -= 128; const h = String.fromCharCode(...u.subarray(i, i + 64));
  if (/Xing|Info/.test(h)) { const v1 = (u[i + 1] >> 3 & 3) === 3, br = (v1 ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320] : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160])[u[i + 2] >> 4], sr = [44100, 48000, 32000][u[i + 2] >> 2 & 3] / (v1 ? 1 : 2); i += Math.floor((v1 ? 144e3 : 72e3) * br / sr) + (u[i + 2] >> 1 & 1); }
  return u.subarray(i, n);
}
async function djoin(k) { const id = recid() + k; return DU.b[id] ??= URL.createObjectURL(new Blob(await Promise.all(dlist(k).map(async u => { const r = await caches?.match(u).catch(() => null) || await fetch(u); if (!r.ok) throw 0; return frames(await r.arrayBuffer()); })), { type: 'audio/mpeg' })); }
const dsnd = k => DA[k] || D.b.i[k].q ? `<button class="chip dpl" data-a="dpl|${k}" aria-pressed="${DU.k === k}">${ic(DU.k === k ? 'pause' : 'play', 16, 2)}${t(DU.k === k ? 'q_pause' : 'd_play')}</button>` : '';
function dmarks() { document.querySelectorAll('.dpl').forEach(b => { b.outerHTML = dsnd(b.dataset.a.split('|')[1]); }); }
function dstop() { if (!DU.k) return; DU.k = null; DU.e.pause(); dmarks(); }
A.dpl = async k => {
  if (DU.k === k) { dstop(); return; } const e = DU.e ??= mkau(), bad = () => { if (DU.k !== k) return; dstop(); toast(t('q_noaud')); }; DU.k = k; abg(); dmarks(); e.onended = dstop; e.ontimeupdate = e.onloadedmetadata = null;
  if (DA[k]) { e.src = `az/${DA[k]}.mp3`; e.play().catch(bad); return; }
  const seg = n => { const x = D.b.i[k].q[n]; if (DU.k !== k) return; if (!x) { dstop(); return; } const [s, a, b] = x, L = Q.tm[s - 1], t0 = a === 1 ? 0 : L[a - 1], t1 = b < L.length - 1 ? L[b] : Infinity; let go = false;
    e.src = surl(s) + (t0 ? '#t=' + t0 : ''); e.onloadedmetadata = () => { if (Math.abs(e.currentTime - t0) > .2) e.currentTime = t0; go = true; }; e.ontimeupdate = () => { if (go && !e.seeking && e.currentTime >= t1 - .1) { go = false; seg(n + 1); } }; e.onended = () => seg(n + 1); e.play().catch(x => { if (x?.name !== 'AbortError') bad(); }); };
  if (Q.tm && navigator.onLine !== false) { seg(0); return; }
  /* без интернета аяты берутся из скачанного: касание разрешает звук сразу, а сам файл подставим, когда соберётся */
  e.onended = e.ontimeupdate = e.onloadedmetadata = null; e.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; e.play().catch(() => { }); try { const u = await djoin(k); if (DU.k !== k) return; e.src = u; e.onended = dstop; await e.play(); } catch (x) { if (x?.name !== 'AbortError') bad(); }
};
