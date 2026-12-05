(() => {
'use strict';
/* ---------- i18n ---------- */
const TXT = {
  ar: {
    name:'رنّة', tag:'زر الأسرع بياخد النقطة', local:'جهاز واحد', localSub:'كلنا حوالين موبايل واحد', host:'افتح غرفة', hostSub:'كل واحد على موبايله', join:'ادخل غرفة', settings:'الإعدادات',
    sound:'الصوت', vibrate:'الاهتزاز', language:'اللغة', back:'رجوع',
    setupLocal:'لعبة على جهاز واحد', setupRoom:'غرفة جديدة', mode:'نوع اللعبة', modeBuzz:'أسئلة وزر', modeBoard:'لوحة الإجابات', cats:'الأقسام', count:'عدد الأسئلة', rounds:'عدد اللوحات', players:'عدد اللاعبين', maxp:'أقصى عدد لاعبين',
    pts:'نقاط الإجابة الصح', penalty:'خصم الغلط', timer:'وقت الإجابة', off:'بدون', sec:'ث', autoOpen:'فتح الزر مع السؤال تلقائياً', revLang:'لغة الكلمات المعكوسة', ar:'عربي', en:'English',
    start:'ابدأ', openRoom:'افتح الغرفة', cat_football:'كورة', cat_films:'أفلام', cat_series:'مسلسلات', cat_ifihat:'إفيهات', cat_media:'إعلام', cat_general:'معلومات عامة', cat_flags:'أعلام', cat_reverse:'معكوسة',
    needCat:'اختار قسم واحد على الأقل', code:'كود الغرفة', yourName:'اسمك', enterCode:'اكتب الكود', joinBtn:'ادخل', joining:'بندخل...', noRoom:'الغرفة مش موجودة. اتأكد من الكود', roomFull:'الغرفة مليانة', closed:'المضيف قفل الغرفة', lost:'الاتصال قطع، بنحاول نرجع...',
    waitPlayers:'استنى اللاعبين يدخلوا', shareCode:'قول الكود للشلة وخليهم يفتحوا الرابط', startGame:'ابدأ اللعبة', playersIn:'داخلين', needOne:'محتاج لاعب واحد على الأقل',
    q:'سؤال', of:'من', openBuzz:'افتح الزر', showAns:'اعرض الإجابة', right:'صح ✓', wrong:'غلط ✗', next:'التالي', results:'النتيجة', endGame:'إنهاء اللعبة', endConfirm:'تنهي اللعبة دلوقتي؟',
    buzz:'رنّ!', waitHost:'استنى المضيف يفتح الزر', tapNow:'اضغط دلوقتي!', youFirst:'إنت الأول! جاوب', firstIs:'ضغط أول', lockedYou:'إنت اتقفل في السؤال ده', answerIs:'الإجابة', host2:'المضيف بيحكم...', gotPts:'كسبت', lostPts:'خسرت', noWinner:'محدش جاوب صح', timeUp:'خلص الوقت',
    final:'النتيجة النهائية', winner:'الفايز', replay:'العب تاني', home:'الرئيسية', tie:'تعادل', pts_s:'نقطة', hint:'للمضيف',
    boardQ:'لوحة الإجابات', strike:'غلط ✗', revealAll:'اعرض اللوحة', pickAns:'اختار الإجابة اللي قالها', c_rev:'معكوسة', c_flag:'علم', whichCountry:'علم أنهي دولة ده؟', youAre:'إنت', colors:['برتقالي','أزرق','أخضر','أحمر','بنفسجي','سماوي','وردي','بني'],
    noPeer:'مفيش اتصال بالإنترنت أو الخدمة مش متاحة. جرّب جهاز واحد', creating:'بنفتح الغرفة...', online:'أونلاين', offline:'مقطوع', copy:'تم النسخ',
    boardWait:'اللي ضغط أول يقول إجابة', pick:'اختار'
  },
  en: {
    name:'RANNA', tag:'Fastest buzzer wins the point', local:'One phone', localSub:'Everyone around one screen', host:'Host a room', hostSub:'Everyone on their own phone', join:'Join a room', settings:'Settings',
    sound:'Sound', vibrate:'Vibration', language:'Language', back:'Back',
    setupLocal:'One-phone game', setupRoom:'New room', mode:'Game type', modeBuzz:'Quiz + buzzer', modeBoard:'Answer board', cats:'Categories', count:'Questions', rounds:'Boards', players:'Players', maxp:'Max players',
    pts:'Points for a right answer', penalty:'Wrong-answer penalty', timer:'Answer time', off:'Off', sec:'s', autoOpen:'Open the buzzer with the question', revLang:'Reversed words language', ar:'عربي', en:'English',
    start:'Start', openRoom:'Open room', cat_football:'Football', cat_films:'Films', cat_series:'Series', cat_ifihat:'Famous lines', cat_media:'Media', cat_general:'General', cat_flags:'Flags', cat_reverse:'Reversed',
    needCat:'Pick at least one category', code:'Room code', yourName:'Your name', enterCode:'Enter the code', joinBtn:'Join', joining:'Joining...', noRoom:'Room not found. Check the code', roomFull:'Room is full', closed:'The host closed the room', lost:'Connection lost, retrying...',
    waitPlayers:'Waiting for players', shareCode:'Tell everyone the code and have them open this link', startGame:'Start game', playersIn:'joined', needOne:'Need at least one player',
    q:'Question', of:'of', openBuzz:'Open buzzer', showAns:'Show answer', right:'Right ✓', wrong:'Wrong ✗', next:'Next', results:'Results', endGame:'End game', endConfirm:'End the game now?',
    buzz:'BUZZ!', waitHost:'Waiting for the host to open the buzzer', tapNow:'Tap now!', youFirst:'You are first! Answer', firstIs:'buzzed first', lockedYou:'You are locked out this question', answerIs:'Answer', host2:'Host is judging...', gotPts:'You got', lostPts:'You lost', noWinner:'Nobody got it', timeUp:'Time is up',
    final:'Final scores', winner:'Winner', replay:'Play again', home:'Home', tie:'Tie', pts_s:'pts', hint:'host only',
    boardQ:'Answer board', strike:'Wrong ✗', revealAll:'Reveal board', pickAns:'Tap the answer that was said', c_rev:'Reversed', c_flag:'Flag', whichCountry:'Which country is this flag?', youAre:'You', colors:['Orange','Blue','Green','Red','Purple','Cyan','Pink','Brown'],
    noPeer:'No internet or the service is down. Try One phone', creating:'Opening room...', online:'online', offline:'offline', copy:'Copied',
    boardWait:'First to buzz gives an answer', pick:'Pick'
  }
};
const COLORS = ['#FF7A1A','#2563EB','#16A34A','#DC2626','#9333EA','#0891B2','#DB2777','#78350F'];
const CATS = ['football','films','series','ifihat','media','general','flags','reverse'];

/* ---------- settings ---------- */
const DEF = { lang:'ar', sound:true, vibrate:true, mode:'buzz', cats:['football','films','series','ifihat','general','flags','reverse'], count:15, rounds:6, pts:10, penalty:0, timer:20, autoOpen:true, maxp:8, localp:4, revLang:'ar' };
let S = Object.assign({}, DEF);
try { S = Object.assign(S, JSON.parse(localStorage.getItem('ranna.s') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('ranna.s', JSON.stringify(S)); } catch (e) {} };
const t = k => (TXT[S.lang][k] ?? TXT.ar[k] ?? k);
const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

/* ---------- audio / haptics ---------- */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(freq, dur, type = 'sine', when = 0, vol = 0.25) {
  if (!S.sound) return; const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = freq;
  const t0 = c.currentTime + when; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
}
const SFX = {
  buzz() { tone(660, .12, 'square'); tone(990, .22, 'square', .1); },
  ok() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .18, 'triangle', i * .09)); },
  bad() { tone(220, .35, 'sawtooth'); tone(165, .4, 'sawtooth', .12); },
  open() { tone(880, .08, 'sine'); },
  end() { [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, .22, 'triangle', i * .12)); },
  tick() { tone(1200, .05, 'sine', 0, .12); }
};
const vib = p => { if (S.vibrate && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } };

/* ---------- content builder ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const flagEmoji = iso => String.fromCodePoint(...iso.split('').map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
function pool(cat) {
  if (cat === 'flags') return window.FLAGS.map(f => ({ type:'flag', cat, text:f[0], answer: S.lang === 'en' ? f[2] : f[1] }));
  if (cat === 'reverse') { const L = S.revLang === 'en' ? window.REV_EN : window.REV_AR; return L.map(w => ({ type:'rev', cat, text:Array.from(w).reverse().join(''), answer:w })); }
  return window.PACKS[cat].items.map(i => ({ type:'q', cat, text:i[0], answer:i[1] }));
}
function buildItems() {
  if (S.mode === 'board') return shuffle(window.BOARDS).slice(0, S.rounds).map(b => ({ type:'board', cat:'board', text:b[0], answer:'', answers:b[1].map(a => ({ text:a[0], pts:a[1] })) }));
  const cats = S.cats.filter(c => CATS.includes(c)); const pools = cats.map(c => shuffle(pool(c)));
  const out = []; let i = 0, guard = 0;
  while (out.length < S.count && guard++ < 5000) { const p = pools[i % pools.length]; if (p.length) out.push(p.shift()); i++; if (pools.every(p => !p.length)) break; }
  return shuffle(out);
}

/* ---------- game engine (runs on the host phone or the single phone) ---------- */
let G = null;          // game state (host side)
let ME = null;         // player view of public state
let net = { peer:null, conns:new Map(), role:null, code:null, conn:null, pid:null };
let view = 'home';
let lastPub = null;

function newGame(players) {
  G = { players, items:buildItems(), idx:-1, phase:'lobby', buzzer:null, locked:new Set(), timerEnd:0, timerMs:0, th:null, shown:[], lastDelta:null, msg:'' };
}
function curItem() { return G && G.items[G.idx]; }
function pub() {
  const it = curItem(); const reveal = G.phase === 'reveal' || G.phase === 'end';
  return {
    phase:G.phase, idx:G.idx, total:G.items.length, buzzer:G.buzzer, locked:[...G.locked], remaining: G.timerEnd ? Math.max(0, G.timerEnd - Date.now()) : 0, timerMs:G.timerMs, pts:S.pts, mode:S.mode, delta:G.lastDelta, msg:G.msg,
    item: it ? { type:it.type, cat:it.cat, text:it.text, answer: reveal ? it.answer : '', answers: it.answers ? it.answers.map((a, i) => ({ text: (G.shown[i] || reveal) ? a.text : null, pts:a.pts, shown:!!G.shown[i] })) : null } : null,
    players:G.players.map(p => ({ id:p.id, name:p.name, color:p.color, score:p.score, online:p.online }))
  };
}
function clearTimer() { if (G.th) { clearTimeout(G.th); G.th = null; } G.timerEnd = 0; G.timerMs = 0; }
function emit() { const p = pub(); lastPub = p; onPub(p); if (net.role === 'host') for (const c of net.conns.values()) { try { c.open && c.send({ t:'state', s:p }); } catch (e) {} } }
function gNext() {
  clearTimer(); G.idx++; G.buzzer = null; G.locked = new Set(); G.lastDelta = null; G.msg = ''; G.shown = [];
  if (G.idx >= G.items.length) { G.phase = 'end'; G.idx = G.items.length - 1; } else G.phase = S.autoOpen ? 'open' : 'ready';
  emit();
}
function gOpen() { if (G.phase === 'ready') { G.phase = 'open'; emit(); } }
function gBuzz(pid) {
  if (!G || G.phase !== 'open' || G.locked.has(pid) || G.buzzer) return false;
  const p = G.players.find(x => x.id === pid); if (!p) return false;
  G.buzzer = pid; G.phase = 'judging'; G.lastDelta = null;
  if (S.timer > 0) { G.timerMs = S.timer * 1000; G.timerEnd = Date.now() + G.timerMs; G.th = setTimeout(() => { G.msg = 'time'; gJudge(false); }, G.timerMs); }
  emit(); return true;
}
function allLocked() { const on = G.players.filter(p => p.online); return on.length === 0 || on.every(p => G.locked.has(p.id)); }
function gJudge(ok) {
  if (!G || G.phase !== 'judging') return; clearTimer();
  const p = G.players.find(x => x.id === G.buzzer); const it = curItem();
  if (it.type === 'board') {
    if (!ok) { if (p) { const d = Math.min(S.penalty, p.score); p.score -= d; G.lastDelta = { id:p.id, d:-d }; G.locked.add(p.id); } G.buzzer = null; G.phase = (allLocked()) ? 'reveal' : 'open'; }
    emit(); return;
  }
  if (ok) { if (p) { p.score += S.pts; G.lastDelta = { id:p.id, d:S.pts }; } G.phase = 'reveal'; }
  else { if (p) { const d = Math.min(S.penalty, p.score); p.score -= d; G.lastDelta = { id:p.id, d:-d }; G.locked.add(p.id); } G.buzzer = null; G.phase = allLocked() ? 'reveal' : 'open'; if (G.phase === 'reveal') G.msg = G.msg || 'none'; }
  emit();
}
function gPick(i) {
  const it = curItem(); if (!G || G.phase !== 'judging' || it.type !== 'board' || G.shown[i]) return; clearTimer();
  G.shown[i] = true; const p = G.players.find(x => x.id === G.buzzer); const pts = it.answers[i].pts;
  if (p) { p.score += pts; G.lastDelta = { id:p.id, d:pts }; }
  G.buzzer = null; G.phase = it.answers.every((_, k) => G.shown[k]) ? 'reveal' : 'open'; emit();
}
function gReveal() { if (!G || !['open', 'ready', 'judging'].includes(G.phase)) return; clearTimer(); G.buzzer = null; G.phase = 'reveal'; emit(); }
function gEnd() { clearTimer(); G.phase = 'end'; emit(); }

/* ---------- networking (PeerJS: free public broker, no account) ---------- */
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const newCode = () => Array.from({ length:4 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join('');
function pid() { try { let p = localStorage.getItem('ranna.pid'); if (!p) { p = 'p' + Math.random().toString(36).slice(2, 10); localStorage.setItem('ranna.pid', p); } return p; } catch (e) { return 'p' + Math.random().toString(36).slice(2, 10); } }
function closeNet() { clearInterval(net.wd); clearInterval(net.ping); try { net.peer && net.peer.destroy(); } catch (e) {} net = { peer:null, conns:new Map(), role:null, code:null, conn:null, pid:null }; }

function hostRoom(tries = 0) {
  closeNet(); net.role = 'host'; view = 'creating'; render();
  if (typeof Peer === 'undefined') { toast(t('noPeer')); view = 'home'; render(); return; }
  const code = newCode(); net.code = code;
  const peer = new Peer('ranna-' + code, { debug:0 }); net.peer = peer;
  const failTimer = setTimeout(() => { if (view === 'creating') { toast(t('noPeer')); closeNet(); view = 'home'; render(); } }, 12000);
  peer.on('open', () => { clearTimeout(failTimer); clearInterval(net.wd); net.wd = setInterval(() => { if (!G) return; let ch = false; const now = Date.now(); for (const p of G.players) if (p.online && p.seen && now - p.seen > 9000) { p.online = false; ch = true; } if (ch) { if (G.phase === 'open' && allLocked()) { clearTimer(); G.phase = 'reveal'; G.msg = 'none'; } emit(); } }, 3000); newGame([]); G.phase = 'lobby'; view = 'lobby'; render(); });
  peer.on('error', e => { clearTimeout(failTimer); if (e.type === 'unavailable-id' && tries < 5) return hostRoom(tries + 1); if (view === 'creating') { toast(t('noPeer')); closeNet(); view = 'home'; render(); } });
  peer.on('connection', conn => {
    conn.on('data', m => hostMsg(conn, m));
    conn.on('close', () => { for (const [id, c] of net.conns) if (c === conn) { net.conns.delete(id); const p = G.players.find(x => x.id === id); if (p) { p.online = false; if (G.phase === 'judging' && G.buzzer === id) { /* host decides */ } if (G.phase === 'open' && allLocked()) { G.phase = 'reveal'; } emit(); } } });
  });
}
function hostMsg(conn, m) {
  if (!m || typeof m !== 'object') return;
  if (m.t === 'join') {
    const id = String(m.pid || '').slice(0, 24); if (!id) return;
    let p = G.players.find(x => x.id === id);
    if (!p) {
      if (G.players.length >= S.maxp) { conn.send({ t:'full' }); return; }
      let name = String(m.name || '').trim().slice(0, 14) || ('P' + (G.players.length + 1));
      const base = name; let n = 2; while (G.players.some(x => x.name === name)) name = base + ' ' + n++;
      const used = new Set(G.players.map(x => x.color)); const color = COLORS.find(c => !used.has(c)) || COLORS[G.players.length % COLORS.length];
      p = { id, name, color, score:0, online:true, seen:Date.now() }; G.players.push(p);
    } else { p.online = true; p.seen = Date.now(); }
    net.conns.set(id, conn); conn.send({ t:'joined', id, color:p.color, name:p.name }); emit();
  } else if (m.t === 'ping') {
    for (const [id, c] of net.conns) if (c === conn) { const p = G.players.find(x => x.id === id); if (p) { p.seen = Date.now(); if (!p.online) { p.online = true; emit(); } } try { conn.send({ t:'hb' }); } catch (e) {} }
  } else if (m.t === 'buzz') {
    for (const [id, c] of net.conns) if (c === conn) { const p = G.players.find(x => x.id === id); if (p) p.seen = Date.now(); gBuzz(id); }
  }
}
function joinRoom(code, name) {
  closeNet(); net.role = 'player'; net.code = code; net.pid = pid(); net.nm = name; ME = null; lastPub = null; view = 'joining'; render();
  const peer = new Peer(undefined, { debug:0 }); net.peer = peer;
  let done = false;
  const fail = msg => { if (done) return; done = true; toast(msg); closeNet(); view = 'join'; render(); };
  const to = setTimeout(() => fail(t('noRoom')), 12000);
  peer.on('error', e => { clearTimeout(to); fail(e.type === 'peer-unavailable' ? t('noRoom') : t('noPeer')); });
  peer.on('open', () => {
    const conn = peer.connect('ranna-' + code, { reliable:true }); net.conn = conn;
    conn.on('open', () => conn.send({ t:'join', name, pid:net.pid }));
    conn.on('data', m => {
      net.lastHb = Date.now();
      if (m.t === 'joined') { done = true; clearTimeout(to); net.me = m; view = 'play'; startPing(); render(); }
      else if (m.t === 'full') fail(t('roomFull'));
      else if (m.t === 'state') { const prev = lastPub; lastPub = m.s; onPub(m.s, prev); }
    });
    conn.on('close', () => { if (view === 'play' || view === 'end') { view = 'lost'; render(); setTimeout(() => rejoin(name), 1500); } });
  });
}
function startPing() { clearInterval(net.ping); net.lastHb = Date.now(); net.ping = setInterval(() => { try { net.conn && net.conn.open && net.conn.send({ t:'ping' }); } catch (e) {} if ((view === 'play' || view === 'end') && Date.now() - net.lastHb > 9000) { view = 'lost'; render(); try { net.conn.close(); } catch (e) {} setTimeout(() => rejoin(net.nm), 1500); } }, 3000); }
function rejoin(name) { if (net.role !== 'player' || view !== 'lost') return; const code = net.code; joinRoomSilent(code, name); }
function joinRoomSilent(code, name) {
  try { net.peer && net.peer.destroy(); } catch (e) {}
  const peer = new Peer(undefined, { debug:0 }); net.peer = peer; let ok = false;
  const retry = () => { if (!ok && net.role === 'player' && view === 'lost') setTimeout(() => rejoin(name), 3000); };
  peer.on('error', retry);
  peer.on('open', () => { const conn = peer.connect('ranna-' + code, { reliable:true }); net.conn = conn;
    conn.on('open', () => conn.send({ t:'join', name, pid:net.pid }));
    conn.on('data', m => { net.lastHb = Date.now(); if (m.t === 'joined') { ok = true; view = 'play'; startPing(); render(); } else if (m.t === 'state') { const prev = lastPub; lastPub = m.s; onPub(m.s, prev); } });
    conn.on('close', () => { if (ok) { view = 'lost'; render(); retry(); } else retry(); }); });
  setTimeout(() => { if (!ok) retry(); }, 8000);
}

/* ---------- state reactions (sound, haptics, render) ---------- */
let prevSnap = null;
function onPub(p, prev) {
  lastPubAt = Date.now();
  const snap = prevSnap; prevSnap = { phase:p.phase, idx:p.idx, buzzer:p.buzzer, n:p.item && p.item.answers ? p.item.answers.filter(a => a.shown).length : 0 };
  if (snap) {
    if (p.phase === 'judging' && (snap.phase !== 'judging' || snap.idx !== p.idx)) { SFX.buzz(); if (net.role === 'player' && net.me && p.buzzer === net.me.id) vib([60, 40, 60]); else if (net.role !== 'player') vib(40); }
    else if (p.phase === 'reveal' && snap.phase !== 'reveal') { const d = p.delta; if (d && d.d > 0) SFX.ok(); else if (d && d.d < 0) SFX.bad(); else SFX.bad(); }
    else if (p.phase === 'open' && snap.phase === 'judging') { SFX.bad(); }
    else if (p.phase === 'open' && (snap.phase === 'reveal' || snap.phase === 'ready' || snap.phase === 'lobby' || snap.idx !== p.idx)) SFX.open();
    else if (p.phase === 'end' && snap.phase !== 'end') SFX.end();
    if (p.item && p.item.answers && p.phase === 'open' && snap.n < prevSnap.n) SFX.ok();
  }
  if (net.role === 'player') { if (p.phase === 'end') view = 'end'; else if (view !== 'lost') view = 'play'; }
  else if (view === 'game' && p.phase === 'end') view = 'end';
  render();
}

/* ---------- UI helpers ---------- */
let toastH = null;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastH); toastH = setTimeout(() => el.hidden = true, 2800); }
const seg = (id, opts, cur) => `<div class="seg" data-seg="${id}">${opts.map(o => `<button data-v="${esc(o[0])}" class="${String(cur) === String(o[0]) ? 'on' : ''}">${esc(o[1])}</button>`).join('')}</div>`;
const tgl = (id, label, on) => `<div class="tgl"><span>${esc(label)}</span><button class="sw ${on ? 'on' : ''}" data-tgl="${id}" aria-label="${esc(label)}"></button></div>`;
const catName = c => t('cat_' + c);
function pill(p, me) { return `<div class="pill ${p.online === false ? 'off' : ''} ${me ? 'me' : ''}"><i class="dot" style="background:${p.color}"></i>${esc(p.name)} <b>${p.score}</b></div>`; }
function tick() { const el = document.getElementById('tbar'); if (!el || !lastPub || !lastPub.timerMs) return; const rem = lastPub.remaining - (Date.now() - lastPubAt); el.style.width = Math.max(0, rem / lastPub.timerMs * 100) + '%'; }
let lastPubAt = Date.now();
setInterval(tick, 200);

function qCard(p, forHost) {
  const it = p.item; if (!it) return '';
  const catLabel = it.type === 'rev' ? t('c_rev') + ' 🔄' : it.type === 'flag' ? t('cat_flags') : it.type === 'board' ? t('boardQ') : catName(it.cat);
  const cls = it.type === 'flag' ? 'txt big' : it.type === 'rev' ? 'txt rev' : 'txt';
  const dir = it.type === 'rev' ? (/[A-Za-z]/.test(it.text) ? 'ltr' : 'rtl') : 'auto';
  let body = `<div class="${cls}" dir="${dir}" style="unicode-bidi:isolate">${esc(it.text)}</div>`;
  if (it.type === 'flag') { const svg = (window.FLAGSVG || {})[it.text]; const fb = `${t('whichCountry')} (${esc(it.text)})`; body = `<div class="txt" style="font-size:20px">${t('whichCountry')}</div>` + (svg ? `<img class="flag" alt="${esc(it.text)}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="txt" hidden>${fb}</div>` : `<div class="txt">${fb}</div>`); }
  let h = `<div class="q"><span class="cat">${esc(catLabel)} · ${p.idx + 1}/${p.total}</span>${body}`;
  if (it.answer && p.phase === 'reveal') h += `<div class="ans">${esc(t('answerIs'))}: ${esc(it.answer)}</div>`;
  h += '</div>';
  return h;
}
function hostHint(p) { // answer for the host to judge with (host only, from the engine)
  const it = curItem(); if (!it || it.type === 'board' || p.phase === 'reveal') return '';
  return `<div class="q" style="min-height:0;padding:8px"><div class="hans">🔒 ${esc(t('hint'))}: <b>${esc(it.answer)}</b></div></div>`;
}
function boardTiles(p, forHost) {
  const it = p.item; if (!it || !it.answers) return '';
  const real = curItem();
  return `<div class="tiles">${it.answers.map((a, i) => {
    const txt = a.shown || p.phase === 'reveal' ? a.text : (forHost ? real.answers[i].text : null);
    const canPick = forHost && p.phase === 'judging' && !a.shown;
    return `<button class="tile ${a.shown ? 'shown' : (txt === null ? 'hid' : '')}" ${canPick ? `data-act="pick" data-i="${i}"` : 'disabled'}><span>${i + 1}. ${txt === null ? '•••' : esc(txt)}</span><b>${a.pts}</b></button>`;
  }).join('')}</div>`;
}
function statusLine(p, forHost) {
  const who = p.players.find(x => x.id === p.buzzer);
  if (p.phase === 'lobby') return t('waitPlayers');
  if (p.phase === 'ready') return forHost ? '' : t('waitHost');
  if (p.phase === 'open') return forHost ? t('tapNow') : t('tapNow');
  if (p.phase === 'judging' && who) return `<span style="color:${who.color}">●</span> ${esc(who.name)} ${t('firstIs')}`;
  if (p.phase === 'reveal') { if (p.delta && p.delta.d) { const w = p.players.find(x => x.id === p.delta.id); return `${w ? esc(w.name) : ''} ${p.delta.d > 0 ? '+' : ''}${p.delta.d}`; } return p.msg === 'none' ? t('noWinner') : ''; }
  return '';
}
function timerBar(p) { return p.timerMs ? `<div class="bar"><i id="tbar" style="width:${Math.max(0, (p.remaining - (Date.now() - lastPubAt)) / p.timerMs * 100)}%"></i></div>` : ''; }
function hostControls(p) {
  const it = curItem(); const last = p.idx >= p.total - 1;
  if (p.phase === 'ready') return `<button class="btn" data-act="open">${t('openBuzz')}</button>`;
  if (p.phase === 'open') return `<button class="btn alt" data-act="reveal">${it && it.type === 'board' ? t('revealAll') : t('showAns')}</button>`;
  if (p.phase === 'judging') return it.type === 'board' ? `<div class="small" style="text-align:center">${t('pickAns')}</div><button class="btn bad" data-act="wrong">${t('strike')}</button>` : `<div class="row"><button class="btn ok" data-act="right">${t('right')}</button><button class="btn bad" data-act="wrong">${t('wrong')}</button></div>`;
  if (p.phase === 'reveal') return `<button class="btn" data-act="next">${last ? t('results') : t('next')}</button>`;
  return '';
}

/* ---------- views ---------- */
function vHome() {
  return `<div class="screen center" style="gap:14px">
    <img class="logo" src="icon.svg" alt="">
    <h1>${t('name')}</h1><div class="sub">${t('tag')}</div>
    <div class="col" style="margin-top:12px">
      <button class="btn" data-act="go-local">${t('local')}<br><small style="font-weight:600;font-size:14px">${t('localSub')}</small></button>
      <button class="btn alt" data-act="go-host">${t('host')}<br><small style="font-weight:600;font-size:14px;color:var(--muted)">${t('hostSub')}</small></button>
      <button class="btn alt" data-act="go-join">${t('join')}</button>
      <button class="btn ghost" data-act="go-settings">⚙️ ${t('settings')}</button>
    </div></div>`;
}
function vSettings() {
  return `<div class="screen"><div class="top"><button class="back" data-act="home">${S.lang === 'ar' ? '→' : '←'}</button><h2>${t('settings')}</h2><span style="width:44px"></span></div>
   <div class="card col">${tgl('sound', t('sound'), S.sound)}${tgl('vibrate', t('vibrate'), S.vibrate)}
   <div><div class="lbl">${t('language')}</div>${seg('lang', [['ar', 'العربية'], ['en', 'English']], S.lang)}</div></div></div>`;
}
function vSetup(kind) {
  const isRoom = kind === 'room'; const board = S.mode === 'board';
  return `<div class="screen"><div class="top"><button class="back" data-act="home">${S.lang === 'ar' ? '→' : '←'}</button><h2>${isRoom ? t('setupRoom') : t('setupLocal')}</h2><span style="width:44px"></span></div>
  <div class="card col">
   <div><div class="lbl">${t('mode')}</div>${seg('mode', [['buzz', t('modeBuzz')], ['board', t('modeBoard')]], S.mode)}</div>
   ${board ? '' : `<div><div class="lbl">${t('cats')}</div><div class="chips">${CATS.map(c => `<button class="chip ${S.cats.includes(c) ? 'on' : ''}" data-cat="${c}">${catName(c)}</button>`).join('')}</div></div>`}
   ${!board && S.cats.includes('reverse') ? `<div><div class="lbl">${t('revLang')}</div>${seg('revLang', [['ar', t('ar')], ['en', t('en')]], S.revLang)}</div>` : ''}
   <div><div class="lbl">${board ? t('rounds') : t('count')}</div>${board ? seg('rounds', [[4, '4'], [6, '6'], [8, '8'], [12, '12']], S.rounds) : seg('count', [[10, '10'], [15, '15'], [20, '20'], [30, '30']], S.count)}</div>
   ${isRoom ? `<div><div class="lbl">${t('maxp')}</div>${seg('maxp', [[4, '4'], [6, '6'], [8, '8'], [12, '12']], S.maxp)}</div>` : `<div><div class="lbl">${t('players')}</div>${seg('localp', [[2, '2'], [3, '3'], [4, '4'], [6, '6'], [8, '8']], S.localp)}</div>`}
   <div><div class="lbl">${t('pts')}</div>${seg('pts', [[5, '5'], [10, '10'], [20, '20']], S.pts)}</div>
   <div><div class="lbl">${t('penalty')}</div>${seg('penalty', [[0, t('off')], [5, '-5'], [10, '-10']], S.penalty)}</div>
   <div><div class="lbl">${t('timer')}</div>${seg('timer', [[0, t('off')], [10, '10' + t('sec')], [20, '20' + t('sec')], [30, '30' + t('sec')]], S.timer)}</div>
   ${tgl('autoOpen', t('autoOpen'), S.autoOpen)}${tgl('sound', t('sound'), S.sound)}
  </div>
  <button class="btn" data-act="${isRoom ? 'create-room' : 'start-local'}">${isRoom ? t('openRoom') : t('start')}</button></div>`;
}
function vCreating() { return `<div class="screen center"><h2>${t('creating')}</h2></div>`; }
function vLobby() {
  const ps = G.players;
  return `<div class="screen center" style="justify-content:flex-start;gap:14px"><div class="top" style="width:100%"><button class="back" data-act="leave">${S.lang === 'ar' ? '→' : '←'}</button><h2>${t('waitPlayers')}</h2><span style="width:44px"></span></div>
   <div class="sub">${t('code')}</div><div class="codebox" id="roomcode">${net.code}</div><div class="sub">${t('shareCode')}</div>
   <div class="plist">${ps.map(p => pill(p)).join('') || '<span class="sub">…</span>'}</div>
   <div class="sub">${ps.length} / ${S.maxp} ${t('playersIn')}</div>
   <button class="btn" data-act="start-room" ${ps.length ? '' : 'disabled'}>${t('startGame')}</button></div>`;
}
function vJoin() {
  const q = new URLSearchParams(location.search).get('room') || '';
  let nm = ''; try { nm = localStorage.getItem('ranna.name') || ''; } catch (e) {}
  return `<div class="screen center"><div class="top" style="width:100%"><button class="back" data-act="home">${S.lang === 'ar' ? '→' : '←'}</button><h2>${t('join')}</h2><span style="width:44px"></span></div>
   <div class="col"><div><div class="lbl">${t('code')}</div><input id="jcode" class="txt code" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(q)}" placeholder="ABCD"></div>
   <div><div class="lbl">${t('yourName')}</div><input id="jname" class="txt" maxlength="14" autocomplete="off" value="${esc(nm)}"></div>
   <button class="btn" data-act="do-join">${t('joinBtn')}</button></div></div>`;
}
function vJoining() { return `<div class="screen center"><h2>${t('joining')}</h2></div>`; }
function vLost() { return `<div class="screen center"><h2>${t('lost')}</h2></div>`; }
function vHostGame() {
  const p = lastPub; if (!p) return '';
  const real = curItem();
  return `<div class="screen" style="gap:10px"><div class="top"><span class="pill" style="font-size:15px">🔑 ${net.code || '—'}</span><button class="btn ghost" style="width:auto" data-act="end">${t('endGame')}</button></div>
   <div class="hud">${p.players.map(x => pill(x)).join('')}</div>
   ${qCard(p, true)}${real && real.type === 'board' ? boardTiles(p, true) : hostHint(p)}
   ${timerBar(p)}<div class="status" id="status">${statusLine(p, true)}</div>${hostControls(p)}</div>`;
}
function vPlayer() {
  const p = lastPub; if (!p || !net.me) return `<div class="screen center"><h2>${t('joining')}</h2></div>`;
  const me = p.players.find(x => x.id === net.me.id) || { name:net.me.name, color:net.me.color, score:0 };
  const lockedMe = p.locked.includes(me.id); const iBuzzed = p.buzzer === me.id; const otherBuzzed = p.buzzer && !iBuzzed;
  let cls = '', label = t('buzz'), dis = true;
  if (p.phase === 'open' && !lockedMe) { dis = false; label = t('buzz'); }
  else if (p.phase === 'open' && lockedMe) { cls = 'lock'; label = '🔒'; }
  else if (p.phase === 'judging' && iBuzzed) { cls = 'win'; label = '🎤'; }
  else if (p.phase === 'judging') { cls = 'other'; label = '✋'; }
  else if (p.phase === 'reveal') { cls = 'lock'; label = p.delta && p.delta.id === me.id && p.delta.d > 0 ? '✓' : '·'; }
  else cls = 'lock';
  let st = statusLine(p, false);
  if (p.phase === 'judging' && iBuzzed) st = t('youFirst');
  if (p.phase === 'open' && lockedMe) st = t('lockedYou');
  if (p.phase === 'judging' && p.msg === 'time') st = t('timeUp');
  return `<div class="screen" style="gap:10px"><div class="top"><div class="pill me" style="outline:0"><i class="dot" style="background:${me.color}"></i>${esc(me.name)} <b>${me.score}</b></div><span class="pill" style="font-size:14px">🔑 ${net.code}</span></div>
   ${qCard(p, false)}${p.item && p.item.type === 'board' ? boardTiles(p, false) : ''}${timerBar(p)}<div class="status">${st}</div>
   ${p.item && p.item.type === 'board' ? '' : ''}
   <button class="buzz ${cls}" data-buzz="me" ${dis ? 'disabled' : ''}>${label}</button></div>`;
}
function vLocal() {
  const p = lastPub; if (!p) return '';
  const real = curItem(); const n = p.players.length; const cols = (n <= 3 && !(real && real.type === 'board')) ? 1 : 2; const rows = Math.ceil(n / cols);
  const zones = p.players.map((pl, i) => {
    const down = false; const isW = p.buzzer === pl.id; const lk = p.locked.includes(pl.id);
    let c = 'zone'; if (isW) c += ' win'; else if (p.phase === 'judging') c += ' dim'; else if (lk && p.phase === 'open') c += ' lock'; else if (p.phase !== 'open') c += ' dim';
    return `<button class="${c}" style="background:${pl.color}" data-buzz="${pl.id}"><span>${esc(pl.name)}</span><small>${pl.score} ${t('pts_s')}</small></button>`;
  }).join('');
  return `<div class="screen local" style="gap:6px;padding:10px"><div class="top"><button class="btn ghost" style="width:auto;padding:2px 8px" data-act="end">✕ ${t('endGame')}</button></div>
   ${qCard(p, true)}${real && real.type === 'board' ? boardTiles(p, true) : hostHint(p)}${timerBar(p)}<div class="status" style="min-height:28px;font-size:20px">${statusLine(p, true)}</div>${hostControls(p)}
   <div class="zones" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">${zones}</div></div>`;
}
function vEnd() {
  const p = lastPub; const sorted = p.players.slice().sort((a, b) => b.score - a.score); const top = sorted[0] ? sorted[0].score : 0; const tied = sorted.filter(x => x.score === top).length > 1;
  const host = net.role !== 'player';
  return `<div class="screen center" style="justify-content:flex-start"><h1 style="font-size:36px">🏆 ${t('final')}</h1>
   <div class="sub">${tied ? t('tie') : t('winner') + ': ' + esc(sorted[0].name)}</div>
   <div class="podium" style="width:100%">${sorted.map((x, i) => `<div class="prow ${x.score === top && top > 0 ? 'first' : ''}"><span class="n">${i + 1}</span><i class="dot" style="background:${x.color}"></i>${esc(x.name)}<span class="s">${x.score}</span></div>`).join('')}</div>
   ${host ? `<button class="btn" data-act="replay">${t('replay')}</button>` : ''}<button class="btn alt" data-act="leave">${t('home')}</button></div>`;
}

function render() {
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  const V = { home:vHome, settings:vSettings, 'setup-local':() => vSetup('local'), 'setup-room':() => vSetup('room'), creating:vCreating, lobby:vLobby, join:vJoin, joining:vJoining, lost:vLost, game:() => net.role === 'host' ? vHostGame() : vLocal(), play:vPlayer, end:vEnd };
  const keep = document.activeElement && document.activeElement.id; const vals = {};
  if (view === 'join') { for (const id of ['jcode', 'jname']) { const e = document.getElementById(id); if (e) vals[id] = e.value; } }
  $app.innerHTML = (V[view] || vHome)();
  if (view === 'join') { for (const id in vals) { const e = document.getElementById(id); if (e) e.value = vals[id]; } if (keep) { const e = document.getElementById(keep); if (e) e.focus(); } }
  window.__ranna = { view, state:lastPub, role:net.role, code:net.code };
}

/* ---------- actions ---------- */
function localPlayers() { return Array.from({ length:S.localp }, (_, i) => ({ id:'L' + i, name:TXT[S.lang].colors[i], color:COLORS[i], score:0, online:true })); }
function startLocal() { if (S.mode === 'buzz' && !S.cats.length) return toast(t('needCat')); closeNet(); net.role = 'local'; newGame(localPlayers()); view = 'game'; prevSnap = null; gNext(); }
function startRoomGame() { if (!G.players.length) return toast(t('needOne')); view = 'game'; prevSnap = null; G.players.forEach(p => p.score = 0); G.items = buildItems(); G.idx = -1; gNext(); }
function replay() { const ps = G.players.map(p => ({ ...p, score:0 })); const keepRole = net.role; G.players = ps; G.items = buildItems(); G.idx = -1; G.buzzer = null; view = 'game'; prevSnap = null; gNext(); }
function leave() { if (G) clearTimer(); if (net.role === 'host') { for (const c of net.conns.values()) { try { c.close(); } catch (e) {} } } closeNet(); G = null; lastPub = null; prevSnap = null; view = 'home'; render(); }

const ACT = {
  home: () => { view = 'home'; render(); }, 'go-settings': () => { view = 'settings'; render(); },
  'go-local': () => { view = 'setup-local'; render(); }, 'go-host': () => { view = 'setup-room'; render(); }, 'go-join': () => { view = 'join'; render(); },
  'start-local': startLocal,
  'create-room': () => { if (S.mode === 'buzz' && !S.cats.length) return toast(t('needCat')); hostRoom(); },
  'start-room': startRoomGame,
  'do-join': () => { const c = (document.getElementById('jcode').value || '').trim().toUpperCase(); const n = (document.getElementById('jname').value || '').trim(); if (c.length !== 4) return toast(t('enterCode')); try { localStorage.setItem('ranna.name', n); } catch (e) {} joinRoom(c, n); },
  open: gOpen, right: () => gJudge(true), wrong: () => gJudge(false), reveal: gReveal, next: gNext,
  pick: el => gPick(+el.dataset.i),
  end: () => { if (confirm(t('endConfirm'))) gEnd(); },
  replay, leave
};
$app.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-cat],[data-tgl],[data-seg] button'); if (!b || !$app.contains(b)) return; ac();
  if (b.dataset.act) { const f = ACT[b.dataset.act]; if (f) f(b); return; }
  if (b.dataset.cat) { const c = b.dataset.cat; S.cats = S.cats.includes(c) ? S.cats.filter(x => x !== c) : [...S.cats, c]; save(); render(); return; }
  if (b.dataset.tgl) { S[b.dataset.tgl] = !S[b.dataset.tgl]; save(); render(); return; }
  const sg = b.closest('[data-seg]'); if (sg) { const id = sg.dataset.seg; let v = b.dataset.v; if (['count', 'rounds', 'maxp', 'localp', 'pts', 'penalty', 'timer'].includes(id)) v = +v; S[id] = v; save(); render(); }
});
// Buzz on touch-down, one handler per finger (pointer events fire once per finger).
$app.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-buzz]'); if (!b) return; e.preventDefault(); ac();
  const id = b.dataset.buzz;
  b.classList.add('down');
  if (net.role === 'player') { if (net.conn && net.conn.open) net.conn.send({ t:'buzz' }); }
  else if (net.role === 'local' || net.role === 'host') gBuzz(id);
  window.__ranna_log && window.__ranna_log.push({ id, pt:e.pointerId });
}, { passive:false });
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());
let _lt = 0; document.addEventListener('touchend', e => { const n = Date.now(); if (n - _lt < 300) e.preventDefault(); _lt = n; }, { passive:false });
window.addEventListener('beforeunload', () => { try { net.peer && net.peer.destroy(); } catch (e) {} });
if ('wakeLock' in navigator) { const wl = () => navigator.wakeLock.request('screen').catch(() => {}); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && view !== 'home') wl(); }); document.addEventListener('click', () => wl(), { once:true }); }
// Open straight to the join screen when the link carries ?room=CODE
if (new URLSearchParams(location.search).get('room')) view = 'join';
render();
})();
