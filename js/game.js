// ═══════════════════════════════════════════════════════════════
// GAME.JS — Core game engine.
// Handles state, navigation, timers, VN dialogue, and rendering.
// ═══════════════════════════════════════════════════════════════

// ── PIXEL BACKGROUND ─────────────────────────────────────────
(()=>{
  const cv=document.getElementById('bg'),cx=cv.getContext('2d');
  const S=22,P=['#0d0d1a','#111128','#14142b','#0a0a18','#0f0f22','#080815','#12122a'],
    T=['#1a2a4a','#2a1a3a','#1a3a2a'];
  let W,H,pxs=[];
  const res=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;pxs=[];
    for(let c=Math.ceil(W/S),r=Math.ceil(H/S),i=0;i<r*c;i++)
      pxs.push({x:(i%c)*S,y:Math.floor(i/c)*S,c:P[Math.random()*P.length|0],
        tw:Math.random()<.035,ph:Math.random()*Math.PI*2,sp:.4+Math.random()*1.6});};
  const draw=(ts)=>{cx.clearRect(0,0,W,H);
    for(const p of pxs){cx.fillStyle=p.tw&&(Math.sin(ts*.001*p.sp+p.ph)+1)/2>.75?T[Math.random()*T.length|0]:p.c;
      cx.fillRect(p.x,p.y,S-1,S-1);}requestAnimationFrame(draw);};
  addEventListener('resize',res);res();requestAnimationFrame(draw);
})();

// ── SCREEN NAVIGATION ─────────────────────────────────────────
function show(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
  document.getElementById(id).classList.add('on');
}

// ── STATE ─────────────────────────────────────────────────────
let G = {};
let ACTIVE_TRACK = null;

function resetG(trackId, diff) {
  const track = TRACKS.find(t=>t.id===trackId);
  const ds = DIFF_SETTINGS[diff];
  ACTIVE_TRACK = track;
  G = {
    trackId, diff, mult: ds.mult,
    lives: 3, score: 0,
    timerSec: ds.timerSec, timerInt: null,
    qTimerSec: ds.qTimerSec, qTimerInt: null,
    cur: 0,
    clueFound: {}, solved: {},
    rooms: track.rooms.map(()=>false),
    combo: 0, maxCombo: 0,
    won: false, dead: false,
    activeObj: null, qAnswered: false,
    startMs: Date.now(),
    introStep: 0, inIntro: true,
  };
}

// ── HIGH SCORE ────────────────────────────────────────────────
function loadBest() {
  try { return JSON.parse(localStorage.getItem('pa_best_v2')||'null'); } catch(e){ return null; }
}
function saveBest(score,timeMs,trackId,diff) {
  const cur = loadBest();
  if(!cur||score>cur.score||(score===cur.score&&timeMs<cur.timeMs)){
    localStorage.setItem('pa_best_v2',JSON.stringify({score,timeMs,trackId,diff}));
    return true;
  }
  return false;
}
function renderHomeBest(){
  const b=loadBest();
  const el=document.getElementById('best-score');
  if(!el)return;
  if(b){
    const m=Math.floor(b.timeMs/60000),s=Math.floor((b.timeMs%60000)/1000);
    el.textContent=b.score+' PTS — '+m+'m '+s+'s ['+b.trackId.toUpperCase()+'/'+b.diff+']';
  } else { el.textContent='---'; }
}

// ── GAME START ────────────────────────────────────────────────
function startTrack(trackId) {
  window._pendingTrack = trackId;
  // Show difficulty screen
  const track = TRACKS.find(t=>t.id===trackId);
  document.getElementById('diff-track-name').textContent = track.name;
  show('s-diff');
}

function startGame(diff) {
  const trackId = window._pendingTrack || 'cs';
  closeAllOv();
  resetG(trackId, diff);
  show('s-game');
  buildSpriteLayers();
  renderHud();
  renderTabs();
  playIntro();
}

// Called from game-over / win overlays — reuses same track + diff
function retryGame() {
  closeAllOv();
  const trackId = G.trackId || window._pendingTrack || 'cs';
  const diff    = G.diff    || 'mid';
  window._pendingTrack = trackId;
  resetG(trackId, diff);
  show('s-game');
  buildSpriteLayers();
  renderHud();
  renderTabs();
  playIntro();
}

// Called from game-over / win overlays — back to home
function goHome() {
  stopTimer(); stopQTimer(); closeAllOv();
  renderHomeBest(); show('s-home');
}

function confirmQuit() {
  stopTimer(); stopQTimer(); closeAllOv();
  renderHomeBest(); show('s-home');
}

// ── VN INTRO ─────────────────────────────────────────────────
function playIntro() {
  const track = ACTIVE_TRACK;
  const intro = track.intro;
  G.inIntro = true;
  G.introStep = 0;
  // Show first dialogue line
  showDialogue(intro[0].speaker, intro[0].text, intro[0].mood);
  // Click anywhere in dialogue to advance
  document.getElementById('vn-dialogue').onclick = advanceIntro;
  document.getElementById('vn-prompt').textContent = '▶ CLICK TO CONTINUE';
}

function advanceIntro() {
  const track = ACTIVE_TRACK;
  G.introStep++;
  if(G.introStep < track.intro.length) {
    const step = track.intro[G.introStep];
    showDialogue(step.speaker, step.text, step.mood);
  } else {
    // Intro done — start room
    document.getElementById('vn-dialogue').onclick = null;
    document.getElementById('vn-prompt').textContent = '';
    G.inIntro = false;
    renderRoom();
    startTimer();
  }
}

// ── DIALOGUE ─────────────────────────────────────────────────
function showDialogue(speaker, text, mood='neutral') {
  document.getElementById('vn-speaker').textContent = speaker;
  document.getElementById('vn-text').textContent = text;
  document.getElementById('vn-prompt').textContent = '▶ CLICK TO CONTINUE';
  // Update sprite mood
  updateSpriteMood(mood);
}

function clearDialogue() {
  document.getElementById('vn-speaker').textContent = '';
  document.getElementById('vn-text').textContent = '';
  document.getElementById('vn-prompt').textContent = '';
}

// ── SPRITE LAYERS ─────────────────────────────────────────────
function buildSpriteLayers() {
  const track = ACTIVE_TRACK;
  const layer = document.getElementById('sprite-layer');
  layer.innerHTML = '';

  // Main character sprite (center-left on screen)
  const spriteCanvas = createSpriteCanvas(96, 192);
  spriteCanvas.id = 'main-sprite';
  spriteCanvas.className = 'sprite left active';
  spriteCanvas.style.width = '96px';
  spriteCanvas.style.height = '192px';
  renderSprite(spriteCanvas, track.character, 'neutral');
  layer.appendChild(spriteCanvas);
}

function updateSpriteMood(mood) {
  const track = ACTIVE_TRACK;
  const sc = document.getElementById('main-sprite');
  if(sc) renderSprite(sc, track.character, mood);
}

// ── TIMERS ────────────────────────────────────────────────────
function startTimer() {
  stopTimer();
  G.timerInt = setInterval(()=>{
    if(G.dead||G.won) return;
    G.timerSec--;
    updateTimerDisp();
    if(G.timerSec<=0){ stopTimer(); triggerGameOver("TIME'S UP!", "The clock ran out."); }
  }, 1000);
}
function stopTimer(){ if(G.timerInt){clearInterval(G.timerInt);G.timerInt=null;} }

function startQTimer() {
  stopQTimer();
  if(!G.qTimerSec) return;
  let rem = G.qTimerSec;
  updateQTimerDisp(rem);
  G.qTimerInt = setInterval(()=>{
    rem--;
    updateQTimerDisp(rem);
    if(rem<=0) {
      stopQTimer();
      if(!G.qAnswered) {
        G.qAnswered = true;
        document.querySelectorAll('.opt').forEach(o=>o.classList.add('done'));
        const obj = G.activeObj;
        document.getElementById('qo-'+obj.correct).classList.add('correct');
        document.getElementById('q-fb').textContent = '⏱ TIME UP — Life lost!';
        document.getElementById('q-fb').className = 'q-fb bad';
        document.getElementById('q-exp').textContent = obj.exp;
        document.getElementById('q-exp').style.display = 'block';
        closeOv('ov-q');
        setTimeout(()=>loseLife(obj), 300);
      }
    }
  }, 1000);
}
function stopQTimer(){ if(G.qTimerInt){clearInterval(G.qTimerInt);G.qTimerInt=null;} }

function updateTimerDisp() {
  const el = document.getElementById('hud-timer');
  const m=Math.floor(G.timerSec/60),s=G.timerSec%60;
  el.textContent = m+':'+(s<10?'0':'')+s;
  el.className = 'hud-timer'+(G.timerSec<=30?' danger':'');
}
function updateQTimerDisp(n) {
  const el = document.getElementById('q-countdown');
  if(!G.qTimerSec){el.textContent='';return;}
  el.textContent = n+'s';
  el.className = 'q-countdown'+(n<=5?' urgent':'');
}

// ── HUD ───────────────────────────────────────────────────────
function renderHud() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  document.getElementById('hud-track').textContent = track.name;
  document.getElementById('hud-room').textContent = room ? room.name : '';
  document.getElementById('hud-score').textContent = G.score+' PTS';
  document.getElementById('hud-lives').textContent = '❤️'.repeat(G.lives)+'🖤'.repeat(3-G.lives);
  document.getElementById('hud-combo').textContent = G.combo>=2 ? '🔥 x'+G.combo : '';
  updateTimerDisp();
}

// ── TABS ──────────────────────────────────────────────────────
function renderTabs() {
  const track = ACTIVE_TRACK;
  const el = document.getElementById('tabs'); el.innerHTML='';
  track.rooms.forEach((r,i)=>{
    const b=document.createElement('button'); b.className='tab'; b.textContent=r.name;
    if(G.rooms[i]) b.classList.add('done');
    if(i===G.cur)  b.classList.add('on');
    if(i>0&&!G.rooms[i-1]) b.classList.add('locked');
    b.onclick=()=>{if(i>0&&!G.rooms[i-1])return;G.cur=i;renderRoom();renderHud();renderTabs();};
    el.appendChild(b);
  });
}

// ── ROOM RENDER ───────────────────────────────────────────────
function renderRoom() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  document.getElementById('side-story').textContent = room.story;
  renderClueList(); renderProgTrack();
  paintBg(); buildHotspots();
  // Show room narration line if character has one
  const firstUnsolved = room.objects.find(o=>!G.solved[o.id]);
  if(firstUnsolved) {
    showDialogue(track.charName, firstUnsolved.charLine || room.story, 'neutral');
  } else {
    clearDialogue();
  }
}

function renderClueList() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  const found = room.objects.filter(o=>G.clueFound[o.id]);
  const el = document.getElementById('clue-list');
  if(!found.length){
    el.innerHTML='<div class="hint-txt">Click glowing objects to uncover clues.</div>'; return;
  }
  el.innerHTML = found.map(o=>`<div class="clue-item">${o.icon} <strong>${o.label}:</strong> ${o.clueText.substring(0,65)}…</div>`).join('');
}

function renderProgTrack() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  const el = document.getElementById('prog-track');
  el.innerHTML = room.objects.map(o=>{
    const done=G.solved[o.id], found=G.clueFound[o.id];
    return `<div class="prog-row">
      <span class="prog-name">${o.icon} ${o.label}</span>
      <div class="pip ${done?'done':found?'found':''}" title="${done?'SOLVED':found?'CLUE FOUND':'NOT FOUND'}"></div>
    </div>`;
  }).join('');
}

// ── BACKGROUND PAINTING ───────────────────────────────────────
function paintBg() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  const cv = document.getElementById('bg-canvas');
  const W = cv.parentElement.clientWidth || 640;
  const H = cv.parentElement.clientHeight || 400;
  cv.width=W; cv.height=H;
  const ctx = cv.getContext('2d');
  const solved = new Set(room.objects.filter(o=>G.solved[o.id]).map(o=>o.id));
  const found  = new Set(room.objects.filter(o=>G.clueFound[o.id]).map(o=>o.id));
  const painter = BG_PAINTERS[room.bgPainter];
  if(painter) painter(ctx,W,H,solved,found);
}

// ── HOTSPOTS ─────────────────────────────────────────────────
function buildHotspots() {
  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  const layer = document.getElementById('hs-layer');
  layer.querySelectorAll('.hs').forEach(h=>h.remove());

  room.objects.forEach(obj=>{
    const [lp,tp,wp,hp] = obj.hs;
    const hs = document.createElement('div');
    hs.className = 'hs';
    hs.style.cssText = `left:${lp*100}%;top:${tp*100}%;width:${wp*100}%;height:${hp*100}%;`;

    const tip = document.createElement('div'); tip.className='hs-tip';
    const badge = document.createElement('div'); badge.className='hs-badge'; badge.textContent='✓';
    hs.appendChild(tip); hs.appendChild(badge);

    if(G.solved[obj.id]) {
      hs.classList.add('done-hs');
      tip.textContent = obj.label+' ✓';
    } else if(G.clueFound[obj.id]) {
      hs.classList.add('ready');
      tip.textContent = obj.label+' — ANSWER THE QUESTION!';
      hs.onclick = ()=>openQuestion(obj);
    } else {
      hs.classList.add('clickable');
      tip.textContent = obj.label+' — CLICK TO INVESTIGATE';
      hs.onclick = ()=>openClue(obj);
    }
    layer.appendChild(hs);
  });
}

// ── PHASE 1: CLUE ────────────────────────────────────────────
function openClue(obj) {
  G.activeObj = obj;
  const track = ACTIVE_TRACK;

  // Draw mini sprite in clue box
  const miniCanvas = document.getElementById('cl-mini-sprite');
  if(miniCanvas) renderSprite(miniCanvas, track.character, obj.charMood||'neutral');

  document.getElementById('cl-who').textContent = track.charName;
  document.getElementById('cl-flavor').textContent = track.charTitle+' • '+obj.label;
  document.getElementById('cl-title').textContent = '🔍 '+obj.clueTitle;
  document.getElementById('cl-text').textContent = obj.clueText;
  document.getElementById('cl-note').textContent = '📌 '+obj.clueNote;
  openOv('ov-clue');

  // Show char reaction in VN panel
  updateSpriteMood(obj.charMood||'neutral');
}

function closeClue() {
  const obj = G.activeObj;
  if(obj && !G.clueFound[obj.id]) {
    G.clueFound[obj.id] = true;
    closeOv('ov-clue');
    renderClueList(); renderProgTrack(); buildHotspots(); paintBg();
    // Character comment after finding clue
    const track = ACTIVE_TRACK;
    showDialogue(track.charName, obj.charLine||'Good find. Now use that clue.', obj.charMood||'neutral');
    setTimeout(()=>document.querySelectorAll('.clue-item').forEach(c=>{
      c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');}), 50);
  } else {
    closeOv('ov-clue');
  }
}

// ── PHASE 2: QUESTION ─────────────────────────────────────────
function openQuestion(obj) {
  G.activeObj = obj; G.qAnswered = false;
  const track = ACTIVE_TRACK;

  // Mini sprite in question box
  const qMini = document.getElementById('q-mini-sprite');
  if(qMini) renderSprite(qMini, track.character, 'stern');

  document.getElementById('q-tag').textContent = '🔓 '+obj.label;
  const dEl = document.getElementById('q-diff');
  dEl.textContent = obj.diff.toUpperCase(); dEl.className = 'q-diff '+obj.diff;
  const base=obj.pts;
  const bonus = G.combo>=2 ? Math.floor(base*G.mult*(1+G.combo*.1)) : Math.floor(base*G.mult);
  document.getElementById('q-pts-label').textContent = '+'+bonus+' PTS'+(G.combo>=2?' 🔥':'');
  document.getElementById('q-ctx').textContent = '📋 CLUE: '+obj.qCtx;
  document.getElementById('q-text').textContent = obj.question;
  document.getElementById('q-fb').textContent = '';
  document.getElementById('q-fb').className = 'q-fb';
  document.getElementById('q-exp').style.display = 'none';
  document.getElementById('q-cont').style.display = 'none';
  document.querySelectorAll('.retry-btn').forEach(b=>b.remove());

  const L=['A','B','C','D'];
  document.getElementById('q-opts').innerHTML = obj.opts.map((o,i)=>
    `<div class="opt" id="qo-${i}" onclick="pickOpt(${i})"><strong style="margin-right:8px">${L[i]})</strong>${o}</div>`
  ).join('');

  openOv('ov-q');
  startQTimer();
  updateSpriteMood('stern');
}

function pickOpt(idx) {
  if(G.qAnswered) return;
  G.qAnswered = true;
  stopQTimer();
  document.getElementById('q-countdown').textContent = '';

  const obj = G.activeObj;
  const L = ['A','B','C','D'];
  const track = ACTIVE_TRACK;
  document.querySelectorAll('.opt').forEach(o=>o.classList.add('done'));
  const fb=document.getElementById('q-fb'), exp=document.getElementById('q-exp'), cont=document.getElementById('q-cont');

  if(idx===obj.correct) {
    document.getElementById('qo-'+idx).classList.add('correct');
    G.combo++; G.maxCombo=Math.max(G.maxCombo,G.combo);
    const comboBonus = G.combo>=2 ? Math.floor(obj.pts*G.mult*(G.combo*.1)) : 0;
    const earned = Math.floor(obj.pts*G.mult)+comboBonus;
    const comboStr = G.combo>=2 ? ' 🔥 COMBO x'+G.combo+'! +'+comboBonus+' BONUS' : '';
    fb.textContent = '✓ CORRECT! +'+earned+' PTS'+comboStr; fb.className='q-fb ok';
    exp.textContent = obj.exp; exp.style.display='block';
    cont.textContent = '✓ LOCK BROKEN (+'+earned+' pts) — CONTINUE';
    cont.style.display = 'block';
    cont.dataset.earned = earned;
    if(G.combo>=2) showComboToast('🔥 '+G.combo+'x COMBO! +'+comboBonus+' BONUS');
    updateSpriteMood('excited');
    // VN reaction
    showDialogue(track.charName, '✓ Exactly right. '+obj.exp.substring(0,80)+'…', 'happy');
  } else {
    document.getElementById('qo-'+idx).classList.add('wrong');
    document.getElementById('qo-'+obj.correct).classList.add('correct');
    G.combo = 0;
    fb.textContent = '✗ WRONG — Correct was '+L[obj.correct]+'. Combo reset!'; fb.className='q-fb bad';
    exp.textContent = obj.exp; exp.style.display='block';
    document.getElementById('qo-'+idx).style.animation='shake .4s ease';
    updateSpriteMood('worried');
    closeOv('ov-q');
    setTimeout(()=>loseLife(obj), 300);
  }
  renderHud();
}

function solveObject() {
  const obj = G.activeObj; if(!obj) return;
  const earned = parseInt(document.getElementById('q-cont').dataset.earned) || Math.floor(obj.pts*G.mult);
  G.solved[obj.id] = true;
  G.score += earned;
  closeOv('ov-q');
  renderHud(); renderProgTrack(); buildHotspots(); paintBg();

  document.getElementById('s-game').style.animation='solveFlash .5s ease';
  setTimeout(()=>document.getElementById('s-game').style.animation='',600);

  const track = ACTIVE_TRACK;
  const room = track.rooms[G.cur];
  if(room.objects.every(o=>G.solved[o.id])) {
    G.rooms[G.cur] = true;
    renderTabs();
    if(G.rooms.every(Boolean)) {
      stopTimer(); triggerWin();
    } else {
      showRoomClear(()=>{
        G.cur = Math.min(track.rooms.length-1, G.cur+1);
        renderRoom(); renderHud(); renderTabs();
      });
    }
  } else {
    // Character comment on solve
    const next = room.objects.find(o=>!G.solved[o.id]);
    if(next) showDialogue(track.charName, next.charLine || 'Keep going — there are more clues here.', 'happy');
  }
}

function closeQ() { stopQTimer(); closeOv('ov-q'); }

// ── LIVES ────────────────────────────────────────────────────
function loseLife(obj) {
  G.lives--;
  renderHud();
  document.getElementById('s-game').style.animation='lifeFlash .6s ease';
  setTimeout(()=>document.getElementById('s-game').style.animation='',700);
  if(G.lives<=0) { stopTimer(); G.dead=true; triggerGameOver('GAME OVER','You ran out of lives.'); return; }
  document.getElementById('life-msg').textContent = '"'+obj.label+'" shocked you back. Re-read the clue.';
  document.getElementById('life-remain').textContent = 'Lives: '+'❤️'.repeat(G.lives)+'🖤'.repeat(3-G.lives);
  openOv('ov-life');
  updateSpriteMood('worried');
}
function closeLifeLost() {
  closeOv('ov-life');
  if(G.activeObj && !G.solved[G.activeObj.id]) openQuestion(G.activeObj);
}

// ── GAME OVER ─────────────────────────────────────────────────
function triggerGameOver(title, msg) {
  stopTimer(); stopQTimer();
  document.getElementById('go-title').textContent = title;
  document.getElementById('go-msg').textContent = msg;
  document.getElementById('go-stat').innerHTML =
    'Score: <span style="color:var(--y)">'+G.score+' pts</span><br>'+
    'Best combo: <span style="color:var(--o)">x'+G.maxCombo+'</span><br>'+
    'Difficulty: <span style="color:var(--c)">'+DIFF_SETTINGS[G.diff].label+'</span>';
  openOv('ov-go');
}

// ── WIN ───────────────────────────────────────────────────────
function triggerWin() {
  const ms = Date.now()-G.startMs;
  const isNew = saveBest(G.score, ms, G.trackId, G.diff);
  renderHomeBest();
  const m=Math.floor(ms/60000), s=Math.floor((ms%60000)/1000);
  const maxScore = ACTIVE_TRACK.rooms.reduce((a,r)=>a+r.objects.reduce((b,o)=>b+o.pts,0),0)*DIFF_SETTINGS[G.diff].mult;
  const pct = Math.round(G.score/maxScore*100);
  let grade='C', gradeColor='var(--d)';
  if(pct>=90){grade='S';gradeColor='var(--y)';}
  else if(pct>=75){grade='A';gradeColor='var(--g)';}
  else if(pct>=55){grade='B';gradeColor='var(--c)';}
  document.getElementById('win-grade').innerHTML=`<span style="color:${gradeColor}">${grade}</span>`;
  document.getElementById('win-body').innerHTML =
    'All '+ACTIVE_TRACK.rooms.length+' rooms cleared.<br>'+
    '<span style="color:var(--c)">'+G.score+' PTS</span>'+(isNew?' ⭐ NEW BEST!':'')+'<br>'+
    '<span style="color:var(--y)">'+m+'m '+s+'s | x'+G.maxCombo+' max combo</span><br>'+
    'Difficulty: <span style="color:var(--pk)">'+DIFF_SETTINGS[G.diff].label+'</span>';
  const allClues = ACTIVE_TRACK.rooms.flatMap(r=>r.objects).filter(o=>G.clueFound[o.id]);
  document.getElementById('win-clues').innerHTML = allClues.map(o=>
    `<div class="win-clue-item">${o.icon} <strong>${o.label}:</strong> ${o.clueText.substring(0,90)}…</div>`
  ).join('');
  openOv('ov-win');
  updateSpriteMood('excited');
}

// ── TOASTS / BANNERS ─────────────────────────────────────────
function showComboToast(msg){
  const el=document.getElementById('combo-toast');
  el.textContent=msg; el.style.opacity='1';
  setTimeout(()=>el.style.opacity='0',1800);
}
function showRoomClear(cb){
  const el=document.getElementById('room-banner');
  el.innerHTML='ROOM CLEARED!<br><span style="font-size:.55em;color:var(--y)">LOADING NEXT ROOM…</span>';
  el.style.opacity='1';
  setTimeout(()=>{el.style.opacity='0'; setTimeout(cb,400);},1600);
}

// ── OVERLAYS ─────────────────────────────────────────────────
function openOv(id){document.getElementById(id).classList.add('on');}
function closeOv(id){document.getElementById(id).classList.remove('on');}
function closeAllOv(){document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));}

// ── RESIZE ───────────────────────────────────────────────────
window.addEventListener('resize',()=>{
  if(document.getElementById('s-game').classList.contains('on')) paintBg();
});

// Init home best on load
renderHomeBest();
