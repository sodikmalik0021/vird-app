'use strict';
/* запуск */
needLang(LG).catch(() => { }).then(function () {
  const g = new URLSearchParams(location.search).get('g'), yg = location.hash === '#yasin'; history.replaceState({ d: 0 }, '', g || yg ? location.pathname : location.href);
  if (g && /^[a-z0-9]{4,16}$/i.test(g)) { S.inv = { code: g.toLowerCase() }; LS.set('inv', S.inv); rpc('vp_group_peek', { p_code: S.inv.code }).then(r => { if (r && S.inv) { S.inv.name = r.name; LS.set('inv', S.inv); if (S.sheet === 'join') rs(); else if (S.scr === 'register') $('#view form p').textContent = t('invited') + ' «' + r.name + '»'; } else if (!r) { S.inv = null; LS.set('inv', null); } }).catch(() => { }); }
  if (live() && S.st) { S.scr = 'today'; if (S.st.groups.some(x => x.code === S.inv?.code)) { S.inv = null; LS.set('inv', null); } } else if (S.inv) { S.stack = []; }
  keepLang(); Foto.start($('#cv'), () => SQ); render(); weather([cty()]); const had0 = yg && !!S.st; if (yg) yasgo();
  if (live()) load().then(() => { if (S.scr === 'welcome') S.scr = 'today'; render(); if (yg && !S.sheet && S.scr === 'today' && !had0) yasgo(); weekLoad(); dyload(); ramload(); if (S.gid) loadG().then(() => { if (S.scr === 'today' && !S.sheet) render(true); }).catch(() => { }); if (S.inv && !S.sheet) { if (S.tok) open('join'); else go('register'); } flush(); extra(); }).catch(() => { if (S.inv && S.st && !S.sheet && S.tok) open('join'); }); else if (S.inv) go('register');
  rpc('vp_push_pub').then(k => { if (k !== S.pub) { S.pub = k; LS.set('pub', k); if (S.scr === 'more') render(true); } }).catch(() => { });
  if ('serviceWorker' in navigator && !DEV) { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').catch(() => { }); let re = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !re && !S.sheet && TABS.some(x => x[0] === S.scr)) { re = true; location.reload(); } }); }
});
