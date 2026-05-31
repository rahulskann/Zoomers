// ═══════════════════════════════════════════════════════════════
// BG-PAINTERS.JS — Room background canvas painting functions.
// To add a new room type: add a new function and register it in BG_PAINTERS.
// ═══════════════════════════════════════════════════════════════

const BG_PAINTERS = {};

BG_PAINTERS.paintServerRoom = function(ctx, W, H, solved, found) {
  ctx.fillStyle = '#060614'; ctx.fillRect(0,0,W,H);
  // Floor tiles
  for(let x=0;x<W;x+=28) for(let y=H*.68;y<H;y+=14) {
    ctx.fillStyle = (Math.floor(x/28)+Math.floor((y-H*.68)/14))%2===0 ? '#12122a' : '#0e0e22';
    ctx.fillRect(x,y,28,14);
  }
  // Ceiling strip lights
  for(let x=70;x<W-70;x+=140) {
    ctx.fillStyle='#002233'; ctx.fillRect(x-20,0,40,5);
    ctx.fillStyle='rgba(0,245,255,0.06)'; ctx.fillRect(x-55,0,110,32);
  }
  ctx.fillStyle='#09091f'; ctx.fillRect(0,0,W,H*.68);

  function rack(rx,ry,rw,rh,accent) {
    ctx.fillStyle='#161628'; ctx.fillRect(rx,ry,rw,rh);
    ctx.fillStyle='#1e1e38'; ctx.fillRect(rx+3,ry+4,rw-6,rh-8);
    ctx.strokeStyle='#26263e'; ctx.lineWidth=1; ctx.strokeRect(rx,ry,rw,rh);
    const rows=Math.max(1,Math.floor((rh-12)/13));
    for(let r=0;r<rows;r++) {
      ctx.fillStyle=accent||'#00f5ff'; ctx.fillRect(rx+8,ry+8+r*13,4,4);
      ctx.fillStyle='#222240'; ctx.fillRect(rx+16,ry+8+r*13,rw-22,4);
    }
  }

  function drawObj(id,x,y,w,h,col,label) {
    rack(x,y,w,h,col);
    ctx.fillStyle=col+'33'; ctx.fillRect(x+2,y+2,w-4,30);
    ctx.fillStyle=col; ctx.font='bold 8px monospace'; ctx.fillText(label,x+8,y+18);
    if(solved.has(id))      { ctx.fillStyle='#39ff14'; ctx.font='7px monospace'; ctx.fillText('✓ SOLVED',x+8,y+30); }
    else if(found.has(id))  { ctx.fillStyle='#f7d94c'; ctx.font='7px monospace'; ctx.fillText('▶ ANSWER NOW',x+8,y+30); }
    else                    { ctx.fillStyle=col+'77';  ctx.font='6px monospace'; ctx.fillText('CLICK TO SEARCH',x+8,y+30); }
    if(!solved.has(id)) { ctx.fillStyle=col+'08'; ctx.fillRect(x-7,y-7,w+14,h+14); }
  }

  // Get all object ids from solved/found sets to find colours
  const allIds = [...solved, ...found];
  // Terminal A
  const taId = [...solved, ...found].find(id=>id.includes('ta')) || 'ta';
  const tac = solved.has(taId)?'#39ff14':found.has(taId)?'#f7d94c':'#00f5ff';
  drawObj(taId, Math.floor(W*.05),Math.floor(H*.14),Math.floor(W*.23),Math.floor(H*.60), tac, 'TERMINAL A');

  // Decorative racks
  rack(Math.floor(W*.05+W*.23+12), Math.floor(H*.28), Math.floor(W*.09), Math.floor(H*.42));
  rack(Math.floor(W*.05+W*.23+12+W*.1), Math.floor(H*.22), Math.floor(W*.08), Math.floor(H*.48));

  // Terminal B (monitor)
  const tbId = [...solved,...found].find(id=>id.includes('tb'))||'tb';
  const tbDY=Math.floor(H*.54),tbDX=Math.floor(W*.37),tbDW=Math.floor(W*.25);
  ctx.fillStyle='#1c1c2e'; ctx.fillRect(tbDX,tbDY,tbDW,14);
  ctx.fillStyle='#282840'; ctx.fillRect(tbDX-10,tbDY+14,tbDW+20,8);
  const tbMX=tbDX+12,tbMY=Math.floor(H*.20),tbMW=tbDW-24,tbMH=tbDY-tbMY-8;
  ctx.fillStyle='#121220'; ctx.fillRect(tbMX-6,tbMY-6,tbMW+12,tbMH+12);
  ctx.strokeStyle='#2a2a44'; ctx.lineWidth=2; ctx.strokeRect(tbMX-6,tbMY-6,tbMW+12,tbMH+12);
  const tbc = solved.has(tbId)?'#39ff14':found.has(tbId)?'#f7d94c':'#00cfff';
  ctx.fillStyle=tbc+'28'; ctx.fillRect(tbMX,tbMY,tbMW,tbMH);
  ctx.fillStyle=tbc; ctx.font='bold 7px monospace'; ctx.fillText('TERMINAL B',tbMX+4,tbMY+16);
  for(let l=1;l<6;l++){ctx.fillStyle=tbc+'55';ctx.fillRect(tbMX+4,tbMY+18+l*10,(tbMW-12)*(Math.random()*.5+.3),3);}
  if(solved.has(tbId))     {ctx.fillStyle='#39ff14';ctx.font='7px monospace';ctx.fillText('✓ SOLVED',tbMX+4,tbMY+tbMH-8);}
  else if(found.has(tbId)) {ctx.fillStyle='#f7d94c';ctx.font='7px monospace';ctx.fillText('▶ ANSWER NOW',tbMX+4,tbMY+tbMH-8);}
  else                     {ctx.fillStyle=tbc+'66'; ctx.font='6px monospace';ctx.fillText('CLICK TO SEARCH',tbMX+4,tbMY+tbMH-8);}
  ctx.fillStyle='#222238'; ctx.fillRect(tbMX+tbMW/2-3,tbMY+tbMH,6,tbDY-tbMY-tbMH+2);
  if(!solved.has(tbId)){ctx.fillStyle=tbc+'08';ctx.fillRect(tbMX-12,tbMY-12,tbMW+24,tbMH+24);}

  rack(Math.floor(W*.68),Math.floor(H*.22),Math.floor(W*.08),Math.floor(H*.5));

  // Terminal C
  const tcId = [...solved,...found].find(id=>id.includes('tc'))||'tc';
  const tcX=Math.floor(W*.79),tcY=Math.floor(H*.12),tcW=Math.floor(W*.19),tcH=Math.floor(H*.62);
  const tcc = solved.has(tcId)?'#39ff14':found.has(tcId)?'#f7d94c':'#ff6b00';
  rack(tcX,tcY,tcW,tcH,tcc);
  ctx.fillStyle='#0e0e16'; ctx.fillRect(tcX+4,tcY+4,tcW-8,tcH*.42);
  ctx.fillStyle=tcc+'33'; ctx.fillRect(tcX+5,tcY+5,tcW-10,tcH*.42-2);
  ctx.fillStyle=tcc; ctx.font='bold 7px monospace'; ctx.fillText('TERMINAL C',tcX+8,tcY+19);
  for(let b=0;b<4;b++){ctx.fillStyle=tcc+'55';ctx.fillRect(tcX+8,tcY+24+b*10,(tcW-16)*(Math.random()*.4+.3),5);}
  if(solved.has(tcId))     {ctx.fillStyle='#39ff14';ctx.font='7px monospace';ctx.fillText('✓ SOLVED',tcX+8,tcY+tcH*.42-6);}
  else if(found.has(tcId)) {ctx.fillStyle='#f7d94c';ctx.font='7px monospace';ctx.fillText('▶ ANSWER NOW',tcX+8,tcY+tcH*.42-6);}
  else                     {ctx.fillStyle=tcc+'66'; ctx.font='6px monospace';ctx.fillText('CLICK TO SEARCH',tcX+8,tcY+tcH*.42-6);}
  if(!solved.has(tcId)){ctx.fillStyle=tcc+'08';ctx.fillRect(tcX-6,tcY-6,tcW+12,tcH+12);}

  ctx.fillStyle='rgba(0,245,255,0.025)'; ctx.fillRect(0,H*.66,W,H*.34);
};

BG_PAINTERS.paintLibrary = function(ctx, W, H, solved, found) {
  ctx.fillStyle='#0e0803'; ctx.fillRect(0,0,W,H);
  for(let x=0;x<W;x+=28)for(let y=H*.7;y<H;y+=14){
    ctx.fillStyle=(Math.floor(x/28)+Math.floor((y-H*.7)/14))%2===0?'#1a1000':'#140c00';
    ctx.fillRect(x,y,28,14);}
  ctx.fillStyle='#120800'; ctx.fillRect(0,0,W,H*.7);
  ctx.fillStyle='rgba(255,140,40,0.04)'; ctx.fillRect(0,0,W,H);

  const bc=['#8B0000','#00008B','#1a5200','#4B0082','#8B4513','#B8860B','#2f4f8f','#6b1a1a'];
  function shelf(sx,sy,sw,sh){
    ctx.fillStyle='#2a1200';ctx.fillRect(sx,sy,sw,sh);
    ctx.fillStyle='#3a1a00';ctx.fillRect(sx,sy,sw,3);ctx.fillStyle='#3a1a00';ctx.fillRect(sx,sy+sh-3,sw,3);
    let bx=sx+3;
    while(bx<sx+sw-6){const bw=7+Math.random()*9|0;ctx.fillStyle=bc[Math.random()*bc.length|0];
      ctx.fillRect(bx,sy+4,Math.min(bw,sx+sw-6-bx),sh-8);ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(bx,sy+4,1,sh-8);bx+=bw+1;}}
  for(let sx=0;sx<W;sx+=52)for(let row=0;row<4;row++)shelf(sx,H*.04+row*H*.155,50,H*.14);

  // Tome A (desk + open book)
  const taId=[...solved,...found].find(id=>/(toma|_ta|vol|arch|pat)/.test(id))||'toma';
  const taX=Math.floor(W*.04),taY=Math.floor(H*.56),taW=Math.floor(W*.27),taH=26;
  ctx.fillStyle='#3a1f00';ctx.fillRect(taX,taY,taW,taH);ctx.fillStyle='#4a2a00';ctx.fillRect(taX,taY,taW,4);
  const bkX=taX+8,bkY=taY-46,bkW=taW-16,bkH=44;
  ctx.fillStyle='#f0ebd8';ctx.fillRect(bkX,bkY,bkW,bkH);ctx.fillStyle='#d8d3c0';ctx.fillRect(bkX+bkW/2-1,bkY,2,bkH);
  const tac=solved.has(taId)?'#39ff14':found.has(taId)?'#c8a800':'#665544';
  ctx.fillStyle=tac;ctx.font='bold 7px monospace';ctx.fillText('TOME A',bkX+4,bkY+14);
  for(let l=0;l<3;l++){ctx.fillStyle='#887766';ctx.fillRect(bkX+4,bkY+18+l*7,bkW/2-10,2);ctx.fillRect(bkX+bkW/2+6,bkY+18+l*7,bkW/2-10,2);}
  if(solved.has(taId))     {ctx.fillStyle='#39ff14';ctx.font='6px monospace';ctx.fillText('✓ SOLVED',bkX+4,bkY+bkH-6);}
  else if(found.has(taId)) {ctx.fillStyle='#c8a800';ctx.font='6px monospace';ctx.fillText('▶ ANSWER NOW',bkX+4,bkY+bkH-6);}
  else                     {ctx.fillStyle='#998877';ctx.font='5px monospace';ctx.fillText('CLICK TO READ',bkX+4,bkY+bkH-6);}
  ctx.fillStyle='#444';ctx.fillRect(taX+taW-22,taY-60,3,60);
  ctx.fillStyle=found.has(taId)||solved.has(taId)?'#ffee44':'#ffcc22';
  ctx.beginPath();ctx.moveTo(taX+taW-24,taY-60);ctx.lineTo(taX+taW-12,taY-60);ctx.lineTo(taX+taW-16,taY-42);ctx.lineTo(taX+taW-20,taY-42);ctx.fill();
  if(!solved.has(taId)){ctx.fillStyle=(found.has(taId)?'#f7d94c':'#ffcc22')+'11';ctx.fillRect(taX-6,bkY-6,taW+12,taY+taH+6-bkY);}

  // Tome B (lectern)
  const tbId=[...solved,...found].find(id=>/(tomb|_tb|vol|arch|pat)/.test(id))||'tomb';
  const tbX=Math.floor(W*.38),tbY=Math.floor(H*.34),tbW=Math.floor(W*.25),tbH=Math.floor(H*.38);
  ctx.fillStyle='#2a1500';ctx.fillRect(tbX,tbY+tbH*.3,tbW,tbH*.7);ctx.fillStyle='#3a1f00';ctx.fillRect(tbX-4,tbY+tbH*.25,tbW+8,tbH*.1);
  const tbc2=solved.has(tbId)?'#39ff14':found.has(tbId)?'#f7d94c':'#00aaff';
  ctx.fillStyle='#180040';ctx.fillRect(tbX+8,tbY,tbW-16,tbH*.32);ctx.fillStyle=tbc2+'44';ctx.fillRect(tbX+8,tbY,tbW-16,tbH*.32);
  ctx.strokeStyle=tbc2+'88';ctx.lineWidth=1;ctx.strokeRect(tbX+8,tbY,tbW-16,tbH*.32);
  ctx.fillStyle=tbc2;ctx.font='bold 7px monospace';ctx.fillText('TOME B',tbX+14,tbY+16);
  for(let l=0;l<3;l++){ctx.fillStyle=tbc2+'66';ctx.fillRect(tbX+14,tbY+20+l*9,tbW-30,3);}
  if(solved.has(tbId))     {ctx.fillStyle='#39ff14';ctx.font='6px monospace';ctx.fillText('✓ SOLVED',tbX+14,tbY+tbH*.32-6);}
  else if(found.has(tbId)) {ctx.fillStyle='#f7d94c';ctx.font='6px monospace';ctx.fillText('▶ ANSWER NOW',tbX+14,tbY+tbH*.32-6);}
  else                     {ctx.fillStyle=tbc2+'77';ctx.font='5px monospace';ctx.fillText('CLICK TO READ',tbX+14,tbY+tbH*.32-6);}
  if(!solved.has(tbId)){ctx.fillStyle=tbc2+'08';ctx.fillRect(tbX-4,tbY-4,tbW+8,tbH*.32+8);}

  // Tome C (right shelf special)
  const tcId=[...solved,...found].find(id=>/(tomc|_tc|vol|arch|pat)/.test(id))||'tomc';
  const tcX=Math.floor(W*.72),tcY=Math.floor(H*.04),tcW=Math.floor(W*.25),tcH=Math.floor(H*.67);
  ctx.fillStyle='#1e0d00';ctx.fillRect(tcX,tcY,tcW,tcH);
  const rowH=(tcH-8)/4;for(let row=0;row<4;row++)shelf(tcX+3,tcY+4+row*(rowH+2),tcW-6,rowH);
  const tcc=solved.has(tcId)?'#39ff14':found.has(tcId)?'#f7d94c':'#ff2d78';
  ctx.fillStyle=tcc+'2a';ctx.fillRect(tcX+6,tcY+6,tcW-12,30);ctx.strokeStyle=tcc;ctx.lineWidth=2;ctx.strokeRect(tcX+6,tcY+6,tcW-12,30);
  ctx.fillStyle=tcc;ctx.font='bold 7px monospace';ctx.fillText('TOME C',tcX+12,tcY+22);
  if(solved.has(tcId))     {ctx.fillStyle='#39ff14';ctx.font='6px monospace';ctx.fillText('✓',tcX+tcW-20,tcY+22);}
  else if(found.has(tcId)) {ctx.fillStyle='#f7d94c';ctx.font='5px monospace';ctx.fillText('▶ ANSWER',tcX+12,tcY+32);}
  else                     {ctx.fillStyle=tcc+'88'; ctx.font='5px monospace';ctx.fillText('CLICK TO READ',tcX+12,tcY+32);}
  if(!solved.has(tcId)){ctx.fillStyle=tcc+'08';ctx.fillRect(tcX-4,tcY-4,tcW+8,tcH+8);}
  ctx.fillStyle='rgba(255,140,40,0.05)';ctx.fillRect(0,0,W,H);
};

BG_PAINTERS.paintVault = function(ctx, W, H, solved, found) {
  ctx.fillStyle='#07070f';ctx.fillRect(0,0,W,H);
  for(let y=0;y<H;y+=18){ctx.fillStyle=y%36===0?'#0f0f1e':'#0b0b18';ctx.fillRect(0,y,W,18);}
  ctx.fillStyle='#191928';for(let x=18;x<W;x+=36)for(let y=18;y<H;y+=36)ctx.fillRect(x-2,y-2,4,4);
  for(let x=0;x<W;x+=32)for(let y=H*.75;y<H;y+=16){
    ctx.fillStyle=(Math.floor(x/32)+Math.floor((y-H*.75)/16))%2===0?'#111122':'#0d0d1a';ctx.fillRect(x,y,32,16);}
  ctx.fillStyle='rgba(255,45,120,0.035)';ctx.fillRect(0,H*.7,W,H*.3);
  // Vault door
  const vx=W/2-52,vy=H*.08;
  ctx.fillStyle='#18182a';ctx.fillRect(vx,vy,104,94);ctx.fillStyle='#202036';ctx.fillRect(vx+4,vy+4,96,86);
  ctx.strokeStyle='#2a2a44';ctx.lineWidth=2;ctx.strokeRect(vx,vy,104,94);
  ctx.fillStyle='#252540';ctx.beginPath();ctx.arc(W/2,vy+47,24,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#333350';ctx.beginPath();ctx.arc(W/2,vy+47,16,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#00f5ff';ctx.fillRect(W/2-1,vy+30,2,17);
  ctx.strokeStyle='#2e2e4e';ctx.lineWidth=1;
  for(let a=0;a<6;a++){const ang=a*Math.PI/3;ctx.beginPath();ctx.moveTo(W/2,vy+47);ctx.lineTo(W/2+Math.cos(ang)*22,vy+47+Math.sin(ang)*22);ctx.stroke();}

  function panel(id,px,py,pw,ph,defaultLabel) {
    const col=solved.has(id)?'#39ff14':found.has(id)?'#f7d94c':'#00f5ff';
    ctx.fillStyle='#080810';ctx.fillRect(px,py,pw,ph);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(px,py,pw,ph);
    ctx.fillStyle=col+'1a';ctx.fillRect(px+2,py+2,pw-4,ph-4);
    ctx.fillStyle=col;ctx.font='bold 8px monospace';ctx.fillText(defaultLabel,px+8,py+20);
    ctx.strokeStyle=col+'33';ctx.lineWidth=.8;
    for(let l=0;l<6;l++){ctx.beginPath();ctx.moveTo(px+8,py+28+l*14);ctx.lineTo(px+pw-8,py+28+l*14);ctx.stroke();}
    for(let d=0;d<5;d++){ctx.fillStyle=d%2===0?col:'#1a1a2a';ctx.fillRect(px+10+d*(pw-20)/5,py+ph-18,6,6);}
    // Extra detail — circuit path
    ctx.strokeStyle=col+'44';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(px+8,py+ph/2);ctx.lineTo(px+20,py+ph/2);ctx.lineTo(px+20,py+ph/2-15);ctx.lineTo(px+pw-20,py+ph/2-15);ctx.stroke();
    if(solved.has(id))     {ctx.fillStyle='#39ff14';ctx.font='bold 6px monospace';ctx.fillText('✓ UNLOCKED',px+8,py+ph-24);}
    else if(found.has(id)) {ctx.fillStyle='#f7d94c';ctx.font='6px monospace';ctx.fillText('▶ ANSWER NOW',px+8,py+ph-24);}
    else                   {ctx.fillStyle=col+'77'; ctx.font='5px monospace';ctx.fillText('CLICK TO SEARCH',px+8,py+ph-24);}
    if(!solved.has(id)){ctx.fillStyle=col+'07';ctx.fillRect(px-8,py-8,pw+16,ph+16);}
  }

  // Find the three panel IDs from solved/found
  const allIds = [...new Set([...solved,...found])];
  const paId = allIds.find(id=>/(pa$|_pa$|panel.a|sta.a)/.test(id.toLowerCase()))||'pa';
  const pbId = allIds.find(id=>/(pb$|_pb$|panel.b|sta.b)/.test(id.toLowerCase()))||'pb';
  const pcId = allIds.find(id=>/(pc$|_pc$|panel.c|sta.c)/.test(id.toLowerCase()))||'pc';

  panel(paId, Math.floor(W*.05),Math.floor(H*.14),Math.floor(W*.23),Math.floor(H*.63), 'PANEL A');
  panel(pbId, Math.floor(W*.38),Math.floor(H*.11),Math.floor(W*.23),Math.floor(H*.66), 'PANEL B');
  panel(pcId, Math.floor(W*.72),Math.floor(H*.17),Math.floor(W*.23),Math.floor(H*.58), 'PANEL C');
};
