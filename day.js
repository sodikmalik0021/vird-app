'use strict';
/* Вход без регистрации, каза намаза, Рамадан, аят или хадис дня. */
Object.assign(TX, {
  salam0: ['Ассаляму алейкум', 'Ассалому алейкум', 'Ассалому алайкум', 'Assalamu alaikum', 'السلام عليكم'],
  times: ['раз|раза|раз', 'жолу', 'марта', 'time|times', 'مرة|مرتان|مرات|مرة'],
  rs_days: ['с добрыми делами в этом месяце', 'ушул айда жакшы иштер менен', 'шу ойда яхши амаллар билан', 'with good deeds this month', 'فيها أعمال طيبة هذا الشهر'],
  rs_none: ['Здесь соберётся всё, что ты сделаешь.', 'Кылган иштериңиздин баары ушул жерге топтолот.', 'Қилган амалларингиз шу ерда йиғилади.', 'Everything you do will be collected here.', 'هنا سيجتمع كل ما تعمله.'],
  f_done2: ['пощусь', 'орозомун', 'рўзадорман', 'fasting', 'صائم'],
  gs_free: ['Без регистрации и без рекламы', 'Каттоосуз жана жарнамасыз', 'Рўйхатдан ўтмасдан ва рекламасиз', 'No sign-up, no ads', 'بلا تسجيل وبلا إعلانات'],
  gs_ok: ['Сохранено в этом телефоне', 'Ушул телефондо сакталды', 'Шу телефонда сақланди', 'Saved on this phone', 'محفوظ في هذا الهاتف'],
  gs_t: ['Сохрани свои отметки', 'Белгилериңизди сактаңыз', 'Белгиларингизни сақлаб қўйинг', 'Keep your progress safe', 'احفظ ما سجّلته'],
  gs_s: ['Сейчас всё лежит только в этом телефоне. С аккаунтом ничего не пропадёт, даже если сменишь телефон.', 'Азыр баары ушул телефондо гана. Аккаунт менен телефон алмаштырсаңыз да эч нерсе жоголбойт.', 'Ҳозир ҳаммаси фақат шу телефонда. Аккаунт билан телефонни алмаштирсангиз ҳам ҳеч нарса йўқолмайди.', 'Right now everything is only on this phone. With an account nothing is lost, even if you change phones.', 'كل شيء الآن في هذا الهاتف فقط. مع الحساب لن يضيع شيء حتى لو غيّرت الهاتف.'],
  gs_grp: ['Для группы нужен аккаунт', 'Топ үчүн аккаунт керек', 'Гуруҳ учун аккаунт керак', 'A group needs an account', 'المجموعة تحتاج إلى حساب'],
  gs_grps: ['Так остальные увидят твоё имя. Всё, что ты уже отметил, сохранится.', 'Ошондо калгандар атыңызды көрөт. Буга чейин белгилегениңиз сакталат.', 'Шунда бошқалар исмингизни кўради. Белгилаганларингиз сақланади.', 'This way the others will see your name. Everything you have marked will be kept.', 'هكذا سيرى الآخرون اسمك. وسيبقى كل ما سجّلته.'],
  gs_push: ['Для напоминаний нужен аккаунт', 'Эскертүү үчүн аккаунт керек', 'Эслатма учун аккаунт керак', 'Reminders need an account', 'التذكير يحتاج إلى حساب'],
  gs_pushs: ['Напоминания присылает сервер, ему надо знать, кому. Всё, что ты уже отметил, сохранится.', 'Эскертүүнү сервер жөнөтөт, ал кимге жөнөтөрүн билиши керек. Буга чейин белгилегениңиз сакталат.', 'Эслатмани сервер юборади, у кимга юборишни билиши керак. Белгилаганларингиз сақланади.', 'The server sends reminders and needs to know who to send them to. Everything you have marked will be kept.', 'الخادم هو الذي يرسل التذكير ويحتاج أن يعرف لمن يرسله. وسيبقى كل ما سجّلته.'],
  gs_need: ['Нужен аккаунт', 'Аккаунт керек', 'Аккаунт керак', 'An account is needed', 'يلزم حساب'],
  gs_reg: ['Всё, что ты уже отметил, сохранится. Номер не видят другие.', 'Буга чейин белгилегениңиз сакталат. Номериңизди башкалар көрбөйт.', 'Белгилаганларингиз сақланади. Рақамингизни бошқалар кўрмайди.', 'Everything you have marked will be kept. Others do not see your number.', 'سيبقى كل ما سجّلته. ولا يرى الآخرون رقمك.'],
  gs_pr: ['Без аккаунта отметки лежат только в твоём телефоне, на сервер они не уходят.', 'Аккаунтсуз белгилер телефонуңузда гана турат, серверге жөнөтүлбөйт.', 'Аккаунтсиз белгилар фақат телефонингизда туради, серверга юборилмайди.', 'Without an account your marks stay only on your phone and are not sent to the server.', 'بدون حساب تبقى علاماتك في هاتفك فقط ولا تُرسل إلى الخادم.'],
  e_conn: ['Соединяюсь с сервером…', 'Серверге туташып жатам…', 'Серверга уланяпман…', 'Connecting to the server…', 'جارٍ الاتصال بالخادم…'],
  e_net2: ['Если интернет есть, выключи VPN или смени Wi-Fi на мобильный интернет.', 'Интернет бар болсо, VPNди өчүрүңүз же Wi-Fiдин ордуна мобилдик интернетти күйгүзүңүз.', 'Интернет бўлса, VPNни ўчиринг ёки Wi-Fi ўрнига мобил интернетни ёқинг.', 'If the internet works, turn off your VPN or switch from Wi-Fi to mobile data.', 'إن كان الإنترنت يعمل فأوقف VPN أو انتقل من Wi-Fi إلى بيانات الهاتف.'],
  tp_s: ['Без аккаунта они лежат только в телефоне и могут пропасть', 'Аккаунтсуз алар телефондо гана турат жана жоголуп кетиши мүмкүн', 'Аккаунтсиз улар фақат телефонда туради ва йўқолиб қолиши мумкин', 'Without an account they are only on this phone and can be lost', 'بدون حساب تبقى في الهاتف فقط وقد تضيع'],
  r3_q: ['Напоминать о намазе?', 'Намазды эскертип турайынбы?', 'Намозни эслатиб турайми?', 'Remind you about prayer?', 'هل نذكّرك بالصلاة؟'], r3_s: ['Включается за минуту', 'Бир мүнөттө күйөт', 'Бир дақиқада ёқилади', 'Takes a minute to turn on', 'يُفعَّل في دقيقة'],
  r3_t: ['Включить напоминания', 'Эскертүүлөрдү күйгүзүү', 'Эслатмаларни ёқиш', 'Turn on reminders', 'تفعيل التذكيرات'], r3_n: ['Шаг {a} из {b}', '{b} кадамдын {a}-кадамы', '{b} қадамдан {a}-қадам', 'Step {a} of {b}', 'الخطوة {a} من {b}'],
  r3_1: ['Создать аккаунт', 'Аккаунт ачуу', 'Аккаунт очиш', 'Create an account', 'إنشاء حساب'], r3_2: ['Поставить «Вирд» на экран телефона', '«Вирдди» телефондун экранына коюу', '«Вирд»ни телефон экранига қўйиш', 'Add Vird to the home screen', 'إضافة «الورد» إلى شاشة الهاتف'], r3_3: ['Разрешить уведомления', 'Билдирүүлөргө уруксат берүү', 'Билдиришномаларга рухсат бериш', 'Allow notifications', 'السماح بالإشعارات'],
  r3_2s: ['Потом открой «Вирд» с экрана и войди с тем же номером и паролем.', 'Андан кийин «Вирдди» экрандан ачып, ошол эле номер жана сырсөз менен кириңиз.', 'Кейин «Вирд»ни экрандан очиб, ўша рақам ва парол билан киринг.', 'Then open Vird from the home screen and log in with the same number and password.', 'ثم افتح «الورد» من الشاشة وسجّل الدخول بالرقم وكلمة المرور نفسيهما.'], r3_b: ['Включить', 'Күйгүзүү', 'Ёқиш', 'Turn on', 'تفعيل'],
  al1_t: ['Пока ты здесь один', 'Азырынча бул жерде жалгызсыз', 'Ҳозирча бу ерда ёлғизсиз', 'You are the only one here so far', 'أنت وحدك هنا حتى الآن'], al1_s: ['Отправь ссылку семье или друзьям. Они откроют её и сразу попадут в группу.', 'Шилтемени үй-бүлөңүзгө же досторуңузга жөнөтүңүз. Алар ачып, дароо топко кирет.', 'Ҳаволани оилангиз ёки дўстларингизга юборинг. Улар очиб, дарҳол гуруҳга киради.', 'Send the link to family or friends. They open it and join the group right away.', 'أرسل الرابط إلى عائلتك أو أصدقائك. يفتحونه وينضمون إلى المجموعة مباشرة.'],
  cd_me: ['Отправить код себе', 'Кодду өзүмө жөнөтүү', 'Кодни ўзимга юбориш', 'Send the code to myself', 'إرسال الرمز إلى نفسي'], cd_msg: ['«Вирд», код для восстановления входа: {c}. Никому его не показывай.', '«Вирд», кирүүнү калыбына келтирүү коду: {c}. Аны эч кимге көрсөтпөңүз.', '«Вирд», киришни тиклаш коди: {c}. Уни ҳеч кимга кўрсатманг.', 'Vird, login recovery code: {c}. Do not show it to anyone.', '«الورد»، رمز استعادة الدخول: {c}. لا تُطلع عليه أحدًا.'],
  e_need: ['Для этого нужен аккаунт.', 'Бул үчүн аккаунт керек.', 'Бунинг учун аккаунт керак.', 'This needs an account.', 'هذا يحتاج إلى حساب.'],

  kz_t: ['Каза намаза', 'Каза намаз', 'Қазо намоз', 'Missed prayers', 'قضاء الصلوات'],
  kz_s: ['Счёт пропущенных намазов', 'Калып калган намаздардын эсеби', 'Қолиб кетган намозлар ҳисоби', 'A count of prayers to make up', 'عدّ الصلوات الفائتة'],
  kz_left: ['Осталось {n}', '{n} калды', 'Қолди: {n}', '{n} left', 'بقي {n}'],
  kz_done: ['Уже восполнено: {n}', 'Казасы окулду: {n}', 'Қазоси ўқилди: {n}', 'Made up already: {n}', 'قضيت حتى الآن: {n}'],
  kz_i: ['Запиши, сколько намазов хочешь восполнить, и отмечай каждый прочитанный. Число будет понемногу уменьшаться. Видишь только ты.', 'Канча намаздын казасын окугуңуз келсе, жазып коюңуз жана окуган сайын белгилеңиз. Сан акырындап азаят. Аны сиз гана көрөсүз.', 'Неча намознинг қазосини ўқимоқчи бўлсангиз, ёзиб қўйинг ва ҳар ўқиганда белгиланг. Сон аста-секин камаяди. Фақат сиз кўрасиз.', 'Write down how many prayers you want to make up and mark each one you pray. The number will go down little by little. Only you see it.', 'اكتب عدد الصلوات التي تريد قضاءها وسجّل كل صلاة تقضيها. سينقص العدد شيئًا فشيئًا، ولا يراه غيرك.'],
  kz_set: ['Записать число', 'Санын жазуу', 'Сонини ёзиш', 'Enter the number', 'اكتب العدد'],
  kz_ed: ['Изменить число', 'Санын өзгөртүү', 'Сонини ўзгартириш', 'Change the number', 'غيّر العدد'],
  kz_by: ['Не помню, посчитать по времени', 'Эсимде жок, убакыт боюнча эсептөө', 'Эсимда йўқ, вақт бўйича ҳисоблаш', 'I don’t remember, estimate by time', 'لا أذكر، احسب حسب المدة'],
  kz_byt: ['Сколько примерно не читал намаз?', 'Болжол менен канча убакыт намаз окуган жоксуз?', 'Тахминан қанча вақт намоз ўқимагансиз?', 'About how long did you not pray?', 'كم المدة تقريبًا التي لم تصلِّ فيها؟'],
  kz_y: ['Лет', 'Жыл', 'Йил', 'Years', 'سنوات'], kz_m: ['Месяцев', 'Ай', 'Ой', 'Months', 'أشهر'], kz_d: ['Дней', 'Күн', 'Кун', 'Days', 'أيام'],
  kz_n: ['Счёт примерный. Как посчитать именно в твоём случае, спроси у имама.', 'Эсеп болжолдуу. Сиздин абалыңызда кантип эсептөөнү имамдан сураңыз.', 'Ҳисоб тахминий. Сизнинг ҳолатингизда қандай ҳисоблашни имомдан сўранг.', 'This is an estimate. Ask an imam how to count in your case.', 'الحساب تقريبي. اسأل إمامًا عن طريقة الحساب في حالتك.'],
  kz_v: ['Витр', 'Витр', 'Витр', 'Witr', 'الوتر'], kz_vs: ['Считать и витр', 'Витрди да эсептөө', 'Витрни ҳам ҳисоблаш', 'Count witr too', 'احسب الوتر أيضًا'],
  kz_b: ['Прочитал', 'Окудум', 'Ўқидим', 'Prayed', 'صلّيت'], kz_all: ['Прочитал за целый день', 'Бир күндүкүн окудум', 'Бир кунлигини ўқидим', 'Prayed a whole day’s worth', 'قضيت صلوات يوم كامل'],
  kz_end: ['Всё восполнено', 'Баарынын казасы окулду', 'Ҳаммасининг қазоси ўқилди', 'Everything is made up', 'قضيتَ كل ما فات'],

  rm_al: ['Напоминания о намазе', 'Намаз эскертүүлөрү', 'Намоз эслатмалари', 'Prayer reminders', 'تذكير بالصلاة'], kz_f: ['Пост: осталось восполнить дней', 'Орозо: казага калган күндөр', 'Рўза: қазоси қолган кунлар', 'Fasting: days left to make up', 'الصيام: أيام القضاء الباقية'],
  rm_t: ['Рамадан', 'Рамазан', 'Рамазон', 'Ramadan', 'رمضان'],
  rm_beg: ['Начало {d}', 'Башталышы {d}', 'Бошланиши {d}', 'Starts {d}', 'يبدأ {d}'],
  rm_h: ['Прочитать весь Коран за Рамадан', 'Рамазанда Куранды толук окуу', 'Рамазонда Қуръонни тўлиқ ўқиш', 'Read the whole Quran in Ramadan', 'ختم القرآن في رمضان'],
  rm_hs: ['604 страницы. Это примерно {n} в день, или по {k} после каждого намаза.', '604 бет. Күнүнө болжол менен {n}, же ар бир намаздан кийин {k}.', '604 бет. Кунига тахминан {n}, ёки ҳар намоздан кейин {k}.', '604 pages. That is about {n} a day, or {k} after each prayer.', '604 صفحات. أي نحو {n} في اليوم، أو {k} بعد كل صلاة.'],
  rm_on: ['Взять план', 'Планды алуу', 'Режани олиш', 'Take the plan', 'ابدأ الخطة'], rm_off: ['Убрать план', 'Планды алып салуу', 'Режани олиб ташлаш', 'Remove the plan', 'أزل الخطة'],
  rm_ok: ['План готов и ждёт первого дня Рамадана.', 'План даяр, Рамазандын биринчи күнүн күтөт.', 'Режа тайёр, Рамазоннинг биринчи кунини кутмоқда.', 'The plan is ready and waiting for the first day of Ramadan.', 'الخطة جاهزة وتنتظر أول أيام رمضان.'],
  rm_td: ['На сегодня: {n}', 'Бүгүнкүгө: {n}', 'Бугунга: {n}', 'For today: {n}', 'لليوم: {n}'], rm_tdok: ['На сегодня прочитано', 'Бүгүнкү окулду', 'Бугунгиси ўқилди', 'Today’s part is done', 'اكتمل ورد اليوم'],
  rm_rd: ['Прочитано {a} из 604', '604 беттин {a} окулду', '604 бетдан {a} ўқилди', '{a} of 604 read', 'قرأت {a} من 604'],
  rm_cal: ['Сухур и ифтар по дням', 'Күндөр боюнча сухур жана ифтар', 'Кунлар бўйича саҳарлик ва ифтор', 'Suhur and iftar by day', 'السحور والإفطار حسب الأيام'],
  rm_caln: ['Время посчитано для города {c}. Сверяй с календарём муфтията.', 'Убакыт {c} үчүн эсептелди. Муфтияттын календары менен салыштырыңыз.', 'Вақт {c} учун ҳисобланган. Муфтият тақвими билан солиштиринг.', 'Times are calculated for {c}. Check them with your local mosque calendar.', 'الأوقات محسوبة لمدينة {c}. قارنها بتقويم جهة الإفتاء في بلدك.'],

  dy_a: ['Аят дня', 'Күндүн аяты', 'Кун ояти', 'Ayah of the day', 'آية اليوم'], dy_h: ['Хадис дня', 'Күндүн хадиси', 'Кун ҳадиси', 'Hadith of the day', 'حديث اليوم'],
  dy_s: ['Поделиться', 'Бөлүшүү', 'Улашиш', 'Share', 'مشاركة'], dy_r: ['Открыть в Коране', 'Куранда ачуу', 'Қуръонда очиш', 'Open in the Quran', 'افتح في القرآن'],
  dy_sv: ['Картинка сохранена', 'Сүрөт сакталды', 'Расм сақланди', 'Image saved', 'حُفظت الصورة'], dy_tr: ['Перевод: {n}', 'Которгон: {n}', 'Таржима: {n}', 'Translation: {n}', '{n}']
});

/* ---------- без аккаунта: телефон отвечает вместо сервера ---------- */
const gsave = () => LS.set('guest', S.gst), cp1 = x => JSON.parse(JSON.stringify(x));
const T0 = () => ({ namaz: { on: true, n: 5 }, quran: { on: true, n: 4 }, azkar: { on: true, n: 2 }, zikr: { on: true, n: 1000 }, book: { on: true, n: 4 }, fast: { on: false, n: 1 } });
function gscore(x) { const T = S.gst.me.tasks, a = KS.filter(k => T[k].on), n = a.filter(k => ok(k, T[k].n, x)).length; return { done: n, total: a.length, ok: n > 0 && n === a.length }; }
function gstate() {
  const g = S.gst, d = nowIn(g.me.tz).d, D = g.days, good = Object.keys(D).filter(k => D[k].ok).sort(); let sk = 0, best = 0, run = 0, pr = '';
  for (let k = D[d]?.ok ? d : addDay(d, -1); D[k]?.ok; k = addDay(k, -1)) sk++;
  good.forEach(k => { run = pr && addDay(pr, 1) === k ? run + 1 : 1; pr = k; best = Math.max(best, run); });
  return { me: g.me, today: d, data: D[d]?.x || {}, groups: [], streak: sk, best };
}
async function gcall(fn, p) {
  const g = S.gst, D = g.days;
  if (fn === 'vp_state') return cp1(gstate());
  if (fn === 'vp_profile') { Object.assign(g.me, cp1(p.p)); if (p.p.tasks) { const d = nowIn(g.me.tz).d; if (D[d]) Object.assign(D[d], gscore(D[d].x)); } gsave(); return cp1(gstate()); }
  if (fn === 'vp_merge_day') { const x = { ...(D[p.p_day]?.x || {}) }; for (const k in p.p_data) x[k] = mrg(k, x[k] || 0, p.p_data[k], p.p_base[k]); D[p.p_day] = { x, ...gscore(x) }; gsave(); return { data: cp1(x), streak: gstate().streak }; }
  if (fn === 'vp_month') return Object.keys(D).filter(d => d.slice(0, 7) === p.p_from.slice(0, 7)).sort().map(d => ({ d, ...cp1(D[d]) }));
  if (fn === 'vp_kv_set') return { v: p.p_v, at: p.p_at };
  if (fn === 'vp_kv_get' || fn === 'vp_extra') return {};
  throw { code: 'need' };
}
async function gflush() { if (!S.gst) return; clearTimeout(ft); await flush(); await kvpush(); }
/* аккаунт появился: отметки и настройки с телефона уходят в него через обычную очередь */
async function adopt() {
  const g = S.gst, td = nowIn(g.me.tz).d, have = g.nu ? {} : await rpc('vp_kv_get', { p_token: S.tok }), past = {};
  for (const k of Object.keys(S.kv)) if (MAPS.includes(k) || !have[k]) S.kp[k] = 1; else { delete S.kv[k]; delete S.kp[k]; }
  S.out = {}; S.ob = {}; S.bt = null;
  for (const d in g.days) { const x = g.days[d].x; if (!Object.values(x).some(Boolean)) continue; if (d === td) { S.out[d] = { ...x }; S.ob[d] = Object.fromEntries(Object.keys(x).map(k => [k, 0])); } else past[d] = x; }
  S.pday = Object.keys(past).length ? past : null; S.gme = g.nu ? { tasks: g.me.tasks, prefs: g.me.prefs, ...(g.me.city ? { city: g.me.city, tz: g.me.tz } : {}) } : null;
  if (S.pday && g.nu) { S.kv.since = { v: Object.keys(past).sort()[0], at: Date.now() }; S.kp.since = 1; }
  svout(); LS.set('kv', S.kv); LS.set('kp', S.kp); LS.set('pday', S.pday); LS.set('gme', S.gme); LS.set('uid', '*'); S.gst = null; LS.set('guest', null); S.md = {}; S.wk = null;
}
async function gpush() {
  if (S.gme) { await call('vp_profile', { p: S.gme }); S.gme = null; LS.set('gme', null); }
  if (S.pday) { await call('vp_import', { p_days: S.pday }); S.pday = null; LS.set('pday', null); S.md = {}; S.wk = null; }
}
const since0 = () => { const a = S.st.me.since, b = kvv('since'); return b && b < a ? b : a; };
/* true, если дальше без аккаунта нельзя: показываем, зачем он */
function noacc(w, a) { if (S.tok) return false; S.after = w === 'push' ? 'rem3' : a || null; open(w === 'push' ? 'rem3' : 'need', w); return true; }
SH.need = () => { const w = S.sa; return h2(t(w === 'grp' ? 'gs_grp' : w === 'push' ? 'gs_push' : 'gs_need'), t(w === 'grp' ? 'gs_grps' : w === 'push' ? 'gs_pushs' : 'gs_s')) + `<div class="stk" style="gap:10px"><button class="cta" data-a="go|register">${t('mkacc')}</button><button class="cta lt" data-a="go|login">${t('havacc')}</button></div>`; };
/* предложение сохранить отметки: только когда уже есть что сохранять */
const nx = k => (LS.get('nx_' + k) || '') > S.st.today, used = () => { const a = Object.keys(S.gst ? S.gst.days : {}).length; return S.gst ? a > 1 || kzsum() > 0 : S.st.streak > 0 || S.st.me.since < S.st.today; };
/* одна подсказка за раз: сначала сохранить отметки, потом включить напоминания. Крестик убирает её на неделю */
const tipcard = () => { const k = !used() ? '' : !S.tok ? (nx('save') ? '' : 'save') : S.pub && !pushed() && !nx('rem') ? 'rem' : ''; return !k ? '' : `<div class="glass wk tip"><button class="row g" data-a="${k === 'save' ? 'sheet|need' : 'sheet|rem3'}"><span class="acc">${ic(k === 'save' ? 'shield' : 'bell', 24, 1.7)}</span><span class="g"><span class="t15b" style="display:block">${t(k === 'save' ? 'gs_t' : 'r3_q')}</span><span class="t13 sec" style="display:block">${t(k === 'save' ? 'tp_s' : 'r3_s')}</span></span></button><button class="rnd" data-a="nx|${k}" aria-label="${t('close')}">${ic('x', 18, 2)}</button></div>`; };
/* напоминания по шагам: аккаунт, на iPhone экран «Домой», разрешение. На iPhone у программы с экрана своя память, поэтому аккаунт сначала */
SH.rem3 = () => {
  const ios = isIOS(), st = [['r3_1', !!S.tok], ...(ios ? [['r3_2', !!navigator.standalone]] : []), ['r3_3', pushed()]], c = st.findIndex(x => !x[1]), k = c < 0 ? '' : st[c][0];
  return h2(t('r3_t'), c < 0 ? t('remon') : t('r3_n', { a: c + 1, b: st.length })) + st.map((x, i) => `<div class="li" style="padding:6px 4px;opacity:${x[1] || i === c ? 1 : .45}"><span class="r3${x[1] ? ' on' : i === c ? ' now' : ''}">${x[1] ? ic('check', 16, 3) : i + 1}</span><span class="g t17m">${t(x[0])}</span></div>`).join('')
    + (k === 'r3_2' ? `<div style="background:var(--gr);border-radius:20px;padding:6px 14px;margin-top:10px">${[['share', 'inst1'], ['plus', 'inst2'], ['check', 'inst3']].map(x => `<div class="li" style="padding:0">${ic(x[0], 22)}<span class="g t15m">${t(x[1])}</span></div>`).join('')}</div><p class="t15 sec" style="margin:12px 4px 0">${t('r3_2s')}</p>` : '')
    + `<div class="stk" style="gap:8px;margin-top:16px">${k === 'r3_1' ? `<button class="cta" data-a="go|register">${t('mkacc')}</button><button class="cta lt" data-a="go|login">${t('havacc')}</button>` : k === 'r3_3' ? `<button class="cta" data-a="r3go">${ic('bell', 20)}${t('r3_b')}</button>` : `<button class="cta" data-a="closes">${t('done')}</button>`}</div>`;
};
/* группа из одного человека: сразу видно, что делать */
const alone = () => `<div style="background:var(--soft);border-radius:22px;padding:18px;margin:16px 0 4px"><p class="t17">${t('al1_t')}</p><p class="t15 sec" style="margin:4px 0 14px">${t('al1_s')}</p><button class="cta" style="min-height:50px" data-a="share">${ic('share', 20, 2)}${t(G()?.password ? 'send' : 'sendl')}</button></div>`;
Object.assign(A, {
  nx: k => { LS.set('nx_' + k, addDay(S.st.today, 7)); render(); }, codeme: async () => { try { await navigator.share({ text: t('cd_msg', { c: S.rc }) }); } catch { } },
  r3go: () => { const w = S.sa === 'rem' ? 'rem' : 'alon'; closes(); setTimeout(() => A[w](), 350); },
  gsreg: () => { S.after = null; go('register'); }, gslog: () => { S.after = null; go('login'); },
  begin: el => run(async () => {
    if (S.tok) { await entered(); return; }
    if (pend() && LS.get('uid') && !String(LS.get('uid')).startsWith('g')) LS.set('old', { uid: LS.get('uid'), out: S.out, ob: S.ob, bt: S.bt, kv: S.kv, kp: S.kp });
    if (!S.gst) { const c = cty(), tz = cp(c).tz; S.gst = { me: { id: 'g' + Date.now().toString(36), name: '', phone: '', lang: LG, tz, city: S.city || null, prefs: {}, tasks: T0(), since: nowIn(tz).d, remind: false, remind_at: 1200 }, days: {} }; gsave(); }
    try { navigator.storage?.persist?.(); } catch { }
    await load(); home('today'); if (S.inv) then(); else if (!S.st.me.city) { open('city'); weather(CITIES.map((_, i) => ({ i }))); }
  }, el)
});

/* ---------- каза намаза ---------- */
const kz = () => ({ n: [0, 0, 0, 0, 0, 0], d: 0, v: 0, ...(kvv('kaza') || {}) }), kzi = z => z.v ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4], kzsum = () => { const z = kz(); return kzi(z).reduce((a, i) => a + z.n[i], 0); }, kzn = i => t(i === 5 ? 'kz_v' : 'p' + i), kzset = p => kvset('kaza', { ...kz(), ...p });
const kzcard = () => kzsum() ? `<button class="glass wk" data-a="go|kaza"><span class="acc">${ic('repeat', 22, 1.8)}</span><span class="g"><span class="t15b" style="display:block">${t('kz_t')}</span><span class="t13 sec num" style="display:block">${t('kz_left', { n: num(kzsum()) })}</span></span>${ic('chevron-right', 18, 2)}</button>` : '';
V.kaza = () => {
  const z = kz(), s = kzsum(), a = kzi(z), al = s + z.d, q = al ? z.d / al : 0;
  return `<div class="scroll grey"><div class="pad col">${bar(t('kz_t'))}${!al ? `<section class="card" style="padding:22px 20px"><p class="t17m" style="line-height:25px">${t('kz_i')}</p><button class="cta" style="margin-top:18px" data-a="sheet|kzed">${t('kz_set')}</button><button class="txt" data-a="sheet|kzby">${t('kz_by')}</button></section>` : `<section class="card" style="padding:20px"><div class="big num">${s ? num(s) : ic('circle-check', 46, 1.4)}</div><p class="t15m sec">${s ? cap(t('kz_left', { n: '' }).replace(/[:\s]+$/, '').trim()) : t('kz_end')}</p>${z.d ? `<span class="gbar" style="margin-top:14px"><i style="width:${(q * 100).toFixed(1)}%"></i></span><p class="t15b acc num" style="margin-top:8px">${t('kz_done', { n: num(z.d) })}</p>` : ''}</section>
${s ? `<section class="card">${a.map(i => `<div class="li"><span class="g"><span class="t17" style="display:block">${kzn(i)}</span><span class="t13 sec num" style="display:block">${num(z.n[i])}</span></span><button class="chip acc" ${z.n[i] ? '' : 'disabled'} data-a="kzd|${i}" aria-label="${t('kz_b')}: ${kzn(i)}">${ic('check', 17, 2.4)}${t('kz_b')}</button></div>`).join('')}</section><button class="cta lt" data-a="kzd|all">${t('kz_all')}</button>` : ''}`}
<section class="card">${al ? li2('settings', t('kz_ed'), 'sheet|kzed') : ''}${swr('', t('kz_vs'), '', z.v, 'kzv')}<div class="li"><span class="g t17m">${t('kz_f')}</span>${step(kvv('qaza') || 0, 'fqz', '', 1)}</div></section><p class="t13 sec" style="margin:0 6px">${t('kz_n')}</p></div></div>`;
};
SH.kzed = () => { const z = kz(); return h2(t('kz_set')) + `<form class="stk" style="gap:10px" data-f="kzed"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${kzi(z).map(i => fld(kzn(i), 'n' + i, 'type="number" inputmode="numeric" min="0" max="99999" autocomplete="off"', z.n[i] || '')).join('')}</div>${err}${cta(t('save'))}<button type="button" class="txt" data-a="sheet|kzby">${t('kz_by')}</button></form>`; };
SH.kzby = () => h2(t('kz_byt')) + `<form class="stk" style="gap:10px" data-f="kzby"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${[['y', 60], ['m', 11], ['d', 31]].map(([k, m]) => fld(t('kz_' + k), k, `type="number" inputmode="numeric" min="0" max="${m}" autocomplete="off"`)).join('')}</div><p class="t13 sec">${t('kz_n')}</p>${err}${cta(t('save'))}</form>`;
const kzi0 = (x, m) => Math.max(0, Math.min(m, parseInt(x) || 0));
F.kzed = f => { const z = kz(), n = z.n.map((o, i) => 'n' + i in f ? kzi0(f['n' + i], 99999) : o); kzset({ n }); closes(); render(); };
F.kzby = f => { const d = Math.round(kzi0(f.y, 60) * 365.25 + kzi0(f.m, 60) * 30.4 + kzi0(f.d, 999)); if (d) kzset({ n: [d, d, d, d, d, d] }); closes(); render(); };
Object.assign(A, {
  kzd: i => { const o = kz(), n = [...o.n]; let c = 0; (i === 'all' ? kzi(o) : [+i]).forEach(k => { if (n[k] > 0) { n[k]--; c++; } }); if (!c) return; kpos(() => kzset({ n, d: o.d + c })); buzz(12); toast(t('kz_left', { n: num(kzsum()) }), 5000, () => { kpos(() => kvset('kaza', o)); }); },
  kzv: () => { const z = kz(); kpos(() => kzset({ v: z.v ? 0 : 1 })); }
});

/* ---------- Рамадан ---------- */
const offAt = (tz, d) => { try { const p = {}; new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(d + 'T12:00:00Z')).forEach(x => p[x.type] = x.value); return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - Date.parse(d + 'T12:00:00Z')) / 9e5) / 4; } catch { return 6; } };
const sunAt = d => { const p = cp(cty()); return sunTimes(p.lat, p.lng, offAt(p.tz, d), d, eprefs(d)).list; };
let rmc = {}; function rmz() { // начало, длина и год ближайшего или идущего Рамадана
  const td = S.st.today, h = hijri(td); if (!h) return null; const K = td + hadj(); if (rmc.k === K) return rmc.v;
  const on = h.m === 9; if (!on && !h.r) return null; const from = on ? addDay(td, 1 - h.d) : addDay(td, h.r); let n = 28; while (n < 30 && hp(addDay(from, n)).m === 9) n++; const v = { on, from, n, y: hp(from).y, i: on ? h.d : 0, r: h.r }; rmc = { k: K, v }; return v;
}
const rdays = R => Array.from({ length: R.n }, (_, i) => addDay(R.from, i)), qon = d => d === S.st.today ? S.st.data.quran || 0 : (S.md[d.slice(0, 7) + '-01'] || S.wk?.[d.slice(0, 7) + '-01'] || []).find(x => x.d === d)?.x.quran || 0;
/* сколько осталось на сегодня: остаток делим на оставшиеся дни, пропущенный день сам раскладывается на следующие */
function hatm(R) { const td = S.st.today, tq = qon(td), was = rdays(R).filter(d => d < td).reduce((a, d) => a + qon(d), 0), left = Math.max(0, 604 - was), n = R.on ? Math.ceil(left / (R.n - R.i + 1)) : Math.ceil(604 / R.n); return { all: Math.min(604, was + tq), n, tq }; }
const hplan = R => kvv('hatm')?.y === R.y;
async function ramload() { const R = rmz(); if (!R?.on) return; const ms = [...new Set(rdays(R).filter(d => d <= S.st.today).map(d => d.slice(0, 7) + '-01'))].filter(m => !S.md[m]); if (!ms.length) return; try { for (const m of ms) S.md[m] = await call('vp_month', { p_from: m }); if ((S.scr === 'ram' || S.scr === 'today') && !S.sheet) render(true); } catch { } }
/* что считать сейчас: до конца сухура или до ифтара */
function rcount() { const c = clock(), a = c.list[0], b = c.list[3], h = c.h; return h < a ? ['f_tosuh', a - h, 0] : h < b ? ['f_toift', b - h, 1] : ['f_tosuh', sunAt(addDay(c.d, 1))[0] + 24 - h, 0]; }
const rbox = (k, h, on) => `<span class="rmb${on ? ' on' : ''}"><small>${t(k)}</small><b class="num">${hm(h)}</b></span>`, rnow = () => { const [k, x] = rcount(); return t(k, { x: dur(x) }); };
const ramcard = () => { const R = rmz(); if (!R?.on) return ''; const l = clock(), w = rcount()[2], tom = l.h >= l.list[3], H = hplan(R) && hatm(R); return `<button class="glass rmc" data-a="go|ram"><span class="t15b" style="padding:0 6px">${t('ramday', { n: R.i })}</span><span class="rm2">${rbox('f_suh', tom ? sunAt(addDay(l.d, 1))[0] : l.list[0], !w)}${rbox('f_ift', l.list[3], w)}</span><span class="t15b acc num" style="padding:9px 6px 0">${rnow()}</span>${H ? `<span class="btw t13" style="padding:8px 6px 0;gap:12px"><span class="gbar" style="flex:1;margin:0"><i style="width:${(H.all / 6.04).toFixed(1)}%"></i></span><span class="num">${H.tq >= H.n ? t('rm_tdok') : t('rm_td', { n: pgs(H.n - H.tq) })}</span></span>` : ''}</button>`; };
V.ram = () => {
  const R = rmz(), B = `<div class="scroll grey"><div class="pad col">${bar(t('rm_t'))}`; if (!R) return B + `<p class="sec">${t('e_err')}</p></div></div>`;
  const D = rdays(R), td = S.st.today, l = clock(), H = hatm(R), P = hplan(R), pn = Math.ceil(604 / R.n);
  return B + `<section class="card rmh"><img src="img/sunrise.webp" alt=""><div>${R.on ? `<p class="t15b">${t('ramday', { n: R.i })}</p><p class="t15m" style="margin-top:6px">${cap(t(rcount()[0], { x: '' }).trim())}</p><p class="big num" id="left" style="font-size:44px;line-height:50px;font-weight:500">${dur(rcount()[1])}</p><span class="rm2">${rbox('f_suh', l.list[0])}${rbox('f_ift', l.list[3])}</span>` : `<p class="t17">${cap(t('ramin', { n: '', w: '' }).replace(/ +/g, ' ').trim())}</p><p class="big num" style="font-size:50px;line-height:56px;font-weight:500">${R.r} ${pl(R.r, 'days')}</p><p class="t15m" style="margin-top:4px">${t('rm_beg', { d: fdate(R.from) })}</p>`}</div></section>
<section class="card" style="padding:18px"><div class="row" style="gap:14px;align-items:flex-start"><span class="acc">${ic('book-open', 26, 1.6)}</span><span class="g"><span class="t17" style="display:block">${t('rm_h')}</span><span class="t15 sec" style="display:block;margin-top:4px">${P ? (R.on ? t('rm_rd', { a: H.all }) : t('rm_ok')) : t('rm_hs', { n: pgs(pn), k: pgs(Math.ceil(pn / 5)) })}</span></span></div>${P && R.on ? `<span class="gbar" style="margin-top:14px"><i style="width:${(H.all / 6.04).toFixed(1)}%"></i></span><p class="t15b acc" style="margin-top:8px">${H.tq >= H.n ? t('rm_tdok') : t('rm_td', { n: pgs(H.n - H.tq) })}</p><button class="cta" style="margin-top:14px" data-a="qcont">${t(kvv('last') ? 'q_cont' : 'q_open')}</button>` : P ? '' : `<button class="cta" style="margin-top:16px" data-a="rplan|1">${t('rm_on')}</button>`}${P ? `<button class="txt" style="margin-bottom:-10px;color:var(--sec)" data-a="rplan|0">${t('rm_off')}</button>` : ''}</section>
<section class="card">${li2('bell', t('rm_al'), 'go|alarms', alon() ? t('on') : t('off'))}${li2('calendar-days', t('f_t'), 'go|fast')}</section>
<h2 class="t17" style="margin:8px 6px 0">${t('rm_cal')}</h2><section class="card rmt" style="padding:6px 16px"><div class="rmr t13 sec"><span></span><span></span><span>${t('f_suh')}</span><span>${t('f_ift')}</span></div>${D.map((d, i) => { const x = sunAt(d), f = d <= td && isf(d); return `<div class="rmr num${d === td ? ' now' : ''}"><b>${f ? ic('check', 16, 3) : i + 1}</b><span>${fdate(d)}</span><span>${hm(x[0])}</span><span>${hm(x[3])}</span></div>`; }).join('')}</section><p class="t13 sec" style="margin:0 6px">${t('rm_caln', { c: esc(cn(cty())) })} ${t('f_datesn')}</p></div></div>`;
};
A.rplan = v => { const R = rmz(); kpos(() => kvset('hatm', { y: +v ? R.y : 0 })); if (+v) buzz(12); };

/* ---------- аят или хадис дня: тексты из QuranEnc.com и HadeethEnc.com без изменений ---------- */
const DY = { b: null }, DTR = { ru: 'центр «Рувад»', ky: 'Шамсуддин Хакимов', uz: 'Муҳаммад Содиқ', en: 'Saheeh International' };
async function dyload() { if (DY.b || DY.w) return; DY.w = 1; try { DY.b = await qget('day2'); if (S.scr === 'today' && !S.sheet) render(true); } catch { } DY.w = 0; }
function dyget() { const n = Math.floor(Date.parse(S.st.today) / 864e5), a = n % 2 === 0, L = a ? DY.b.a : DY.b.h, x = L[(n >> 1) % L.length], l = dl(); return a ? { a, r: x.r, ar: x.ar, tx: l === 'ar' ? '' : loc(x[l]), sr: `${sn(x.r[0])}, ${x.r[0]}:${x.r[1]}${x.r[2] > x.r[1] ? '–' + x.r[2] : ''}`, by: l === 'ar' ? 'QuranEnc.com' : t('dy_tr', { n: DTR[l] }) + ', QuranEnc.com' } : { a, ar: x.ar[0], tx: l === 'ar' ? '' : loc(x[l][0]), sr: loc(`${x[l][1]}. ${x[l][2]}`), by: `HadeethEnc.com, ${t('d_hn', { n: x.n })}` }; }
/* в карточке начинаем с самих слов, а кто передал, видно внутри */
const dycut = x => { const i = x.search(/[«“"]/); return i > 0 && i < x.length * .8 ? x.slice(i) : x; };
const daycard = () => { if (!DY.b) return ''; const x = dyget(); return `<button class="glass wk dyc" data-a="dayx"><span class="acc">${ic(x.a ? 'book-open' : 'message-circle', 22, 1.7)}</span><span class="g"><span class="t13 sec" style="display:block">${t(x.a ? 'dy_a' : 'dy_h')}</span><span class="t15m dy2${x.tx ? '' : ' dyar'}">${esc(x.tx ? (x.a ? x.tx : dycut(x.tx)) : x.ar)}</span></span>${ic('chevron-right', 18, 2)}</button>`; };
SH.dayx = () => { if (!DY.b) return loadr; const x = dyget(); return h2(t(x.a ? 'dy_a' : 'dy_h')) + `<p class="ar" lang="ar" dir="rtl" style="--as:${x.ar.length > 260 ? 21 : 26}px">${esc(x.ar)}</p>${x.tx ? `<p class="t17m" style="line-height:26px;margin-top:12px;white-space:pre-line">${esc(x.tx)}</p>` : ''}<p class="t13 sec" style="margin:12px 0 16px"><b>${esc(x.sr)}</b><br>${esc(x.by)}</p><button class="cta" data-a="dyshare">${ic('share', 20, 2)}${t('dy_s')}</button>${x.a ? `<button class="txt" style="margin-top:4px" data-a="dyopen">${t('dy_r')}</button>` : ''}`; };
const wrapT = (c, x, w) => { const o = []; for (const p of x.split('\n')) { let l = ''; for (const q of p.split(' ')) { const n = l ? l + ' ' + q : q; if (c.measureText(n).width > w && l) { o.push(l); l = q; } else l = n; } o.push(l); } return o; };
async function dypic(x) {
  const W = 1080, H = 1350, e = document.createElement('canvas'), c = e.getContext('2d'), im = new Image(); e.width = W; e.height = H; im.src = 'img/arcade.webp';
  await Promise.all([im.decode(), document.fonts.load('40px "Amiri Quran"', x.ar), document.fonts.load('600 40px Inter', x.tx + 'Вирд Vird'), document.fonts.load('500 40px Inter', x.tx + x.sr)].map(p => p.catch(() => { })));
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); const ih = 430, k = Math.max(W / im.width, ih / im.height); c.save(); c.beginPath(); c.rect(0, 0, W, ih); c.clip(); c.drawImage(im, (W - im.width * k) / 2, (ih - im.height * k) * .6, im.width * k, im.height * k); c.restore();
  const g = c.createLinearGradient(0, ih - 230, 0, ih); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, '#fff'); c.fillStyle = g; c.fillRect(0, ih - 230, W, 232);
  c.textAlign = 'center'; const M = W - 150, y0 = ih + 20, y1 = H - 205; let s = 1, A1, T1, ha, ht, withAr = true;
  for (let i = 0; i < 40; i++) { const fa = 56 * s, ft = 44 * s; c.font = `${fa}px "Amiri Quran"`; A1 = withAr ? wrapT(c, x.ar, M) : []; c.font = `500 ${ft}px Inter`; T1 = x.tx ? wrapT(c, x.tx, M) : []; ha = A1.length * fa * 1.95; ht = T1.length * ft * 1.42; if (ha + ht + 30 <= y1 - y0) break; s *= .95; if (s < .56 && withAr && x.tx) { withAr = false; s = 1; } }
  let y = y0 + (y1 - y0 - ha - ht - (ha && ht ? 30 : 0)) / 2; const fa = 56 * s, ft2 = 44 * s; c.fillStyle = '#0b6663'; c.direction = 'rtl'; c.font = `${fa}px "Amiri Quran"`; A1.forEach(l => { c.fillText(l, W / 2, y + fa * 1.25); y += fa * 1.95; }); if (ha && ht) y += 30;
  c.direction = 'ltr'; c.fillStyle = '#14201f'; c.font = `500 ${ft2}px Inter`; T1.forEach(l => { c.fillText(l, W / 2, y + ft2); y += ft2 * 1.42; });
  c.direction = LG === 'ar' ? 'rtl' : 'ltr'; c.fillStyle = '#586665'; let sz = 32; do { c.font = `600 ${sz}px Inter`; sz--; } while (c.measureText(x.sr).width > M && sz > 18); c.fillText(x.sr, W / 2, H - 150); c.font = '500 25px Inter'; c.fillText(x.by, W / 2, H - 112);
  c.fillStyle = '#0b6663'; c.font = '700 42px Inter'; c.fillText(t('app'), W / 2, H - 46); return e;
}
Object.assign(A, {
  dayx: () => { open('dayx'); const x = dyget(), k = S.st.today + LG; if (DY.k !== k) { DY.k = k; DY.f = dypic(x).then(e => new Promise((r, n) => e.toBlob(b => b ? r(DY.fl = new File([b], `vird-${S.st.today}.jpg`, { type: 'image/jpeg' })) : n(0), 'image/jpeg', .93))).catch(() => { DY.k = ''; DY.fl = null; }); DY.fl = null; } },
  dyshare: el => run(async () => { const f = DY.fl || await DY.f; if (!f) throw { code: 'err' }; if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) { if (e.name !== 'AbortError') throw { code: 'err' }; } return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast(t('dy_sv')); }, el),
  dyopen: () => { const r = dyget().r; if (S.sheet) { S.sheet = null; rs(); S.stack.push(S.scr); S.scr = 'read'; Q.s = r[0]; Q.go = r[1]; Q.ready = false; Q.lk = ''; render(); enter('read'); } }
});
