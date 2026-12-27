(()=>{'use strict';
const c=document.getElementById('game'),x=c.getContext('2d');
let W=1280,H=720,DPR=1,scale=1,camera=0,started=false,won=false,last=0,t=0;
const keys={left:false,right:false,jump:false};
let score=0,coinCount=0,world=1,lives=3;
const player={x:120,y:520,w:32,h:44,vx:0,vy:0,on:false,inv:0,face:1,anim:0};
const solids=[],coins=[],enemies=[],particles=[],clouds=[];
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*DPR;c.height=H*DPR;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(DPR,0,0,DPR,0,0);scale=Math.max(.7,Math.min(W/1280,H/720));}
addEventListener('resize',resize);resize();
function rect(a,b,w,h,c0){solids.push({x:a,y:b,w,h,kind:c0||'ground'})}
function coin(a,b){coins.push({x:a,y:b,t:0,taken:false})}
function enemy(a,b,type='walker'){enemies.push({x:a,y:b,w:36,h:32,vx:type==='fly'?-.8:-.55,vy:0,type,alive:true,base:b,t:Math.random()*6})}
function makeLevel(){solids.length=0;coins.length=0;enemies.length=0;particles.length=0;
rect(0,610,1500,110,'ground');rect(1500,610,900,110,'ground');rect(2400,610,1300,110,'ground');
rect(280,500,170,36,'brick');rect(560,430,120,36,'brick');rect(790,540,160,36,'brick');rect(990,470,150,36,'brick');rect(1180,390,170,36,'brick');rect(1450,510,120,36,'brick');rect(1690,430,170,36,'brick');rect(1940,520,160,36,'brick');rect(2180,430,130,36,'brick');rect(2470,500,160,36,'brick');rect(2750,420,120,36,'brick');rect(3020,500,170,36,'brick');rect(3260,430,150,36,'brick');rect(3500,610,500,110,'ground');
for(let i=0;i<8;i++)rect(740+i*36,330-(i<4?i*22:(7-i)*22),36,36,'q');
for(let i=0;i<7;i++)coin(330+i*38,455);for(let i=0;i<5;i++)coin(575+i*35,385);for(let i=0;i<6;i++)coin(805+i*35,495);for(let i=0;i<5;i++)coin(1005+i*34,425);for(let i=0;i<6;i++)coin(1200+i*32,345);for(let i=0;i<5;i++)coin(1710+i*35,385);for(let i=0;i<5;i++)coin(2200+i*35,385);for(let i=0;i<6;i++)coin(2485+i*35,455);for(let i=0;i<5;i++)coin(2770+i*32,375);for(let i=0;i<6;i++)coin(3035+i*32,455);for(let i=0;i<5;i++)coin(3275+i*32,385);
[650,1280,1760,2300,2840,3380].forEach((a,i)=>enemy(a,i%2?530:575,i===5?'fly':'walker'));enemy(3650,530,'boss');
clouds.length=0;for(let i=0;i<18;i++)clouds.push({x:i*260+50,y:80+(i*67)%210,s:.7+(i%3)*.35});
player.x=120;player.y=520;player.vx=player.vy=0;camera=0;won=false;score=0;coinCount=0;t=0;}
makeLevel();
function overlap(a,b){return a.x<a.x+b.w&&a.x+a.w>b.x&&a.y<a.y+b.h&&a.y+a.h>b.y}
function keysHandler(e,v){const k=e.key.toLower; if(k==='arrowleft'||k==='a')keys.left=v;if(k==='arrowright'||k==='d')keys.right=v;if(k==='arrowup'||k==='w'||k===' ')keys.jump=v;if(v&&(k==='r')){makeLevel();started=true}}
addEventListener('keydown',e=>keysHandler(e,true));addEventListener('keyup',e=>keysHandler(e,false));
document.querySelectorAll('.btn').forEach(b=>{const k=b.dataset.key;function on(v){keys[k]=v;b.classList.toggle('active',v)}b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);on(true)});b.addEventListener('pointerup',()=>on(false));b.addEventListener('pointercancel',()=>on(false));});
document.getElementById('play').onclick=()=>{started=true;document.getElementById('start').classList.add('hide')};
function burst(a,b,n=8,col='#ffd45a'){for(let i=0;i<n;i++)particles.push({x:a,y:b,vx:(Math.random-.5)*5,vy:-Math.random()*5,life:50,col})}
function update(){if(!started||won)return;t++;
const ax=keys.left?-0.7:keys.right?0.7:0;player.vx+=ax;if(!ax)player.vx*=.82;player.vx=Math.max(-5.7,Math.min(5.7,player.vx));if(player.vx)player.face=Math.sign(player.vx);
if(keys.jump&&player.on){player.vy=-11.8;player.on=false}player.vy+=.55;player.vy=Math.min(player.vy,14);
player.x+=player.vx;for(const s of solids){if(overlap(player,s)&&s.kind!=='q'){if(player.vx>0)player.x=s.x-player.w;if(player.vx<0)player.x=s.x+s.w;player.vx=0}}
player.y+=player.vy;player.on=false;for(const s of solids){if(overlap(player,s)){if(player.vy>0){player.y=s.y-player.h;player.vy=0;player.on=true}else if(player.vy<0){player.y=s.y+s.h;player.vy=2;if(s.kind==='q'){s.kind='used';burst(s.x+s.w/2,s.y,'',)} }}}
if(player.y>760){makeLevel();started=true}
player.inv=Math.max(0,player.inv-1);player.anim+=Math.abs(player.vx)*.12;
for(const o of coins){if(!o.taken){o.t++;if(Math.abs(player.x-o.x)<30&&Math.abs(player.y-o.y)<42){o.taken=true;coinCount++;score+=100;burst(o.x,o.y,7)}}}
for(const e of enemies){if(!e.alive)continue;e.t+=.03;if(e.type==='fly'){e.x+=e.vx;e.y=e.base+Math.sin(e.t*2)*28}else{if(e.x>e.base+150||e.x<e.base-150)e.vx=-e.vx;e.x+=e.vx;e.vy=(e.vy||0)+.5;e.vy=Math.min(e.vy,8);let floorY=610-e.h;e.y=Math.min(e.y+e.vy,floorY)}
if(overlap(player,e)){if(player.vy>1&&player.y+player.h-e.y<20){if(e.type==='boss'){e.alive=false;score+=5000;won=true;document.getElementById('toast').style.display='block';setTimeout(()=>document.getElementById('toast').style.display='none',3000)}else{e.alive=false;player.vy=-8;score+=200;burst(e.x,e.y,10,'#b86b3d')}}else if(player.inv===0){lives--;player.inv=120;player.vx=-player.face*5;player.vy=-7;score=Math.max(0,score-500);if(lives<=0){lives=3;makeLevel()}}}
}
for(const p of particles){p.life--;p.x+=p.vx;p.y+=p.vy;p.vy+=.25}for(let i=particles.length-1;i>=0;i--)if(particles[i].life<=0)particles.splice(i,1);
if(player.x>3640){won=true;document.getElementById('toast').style.display='block';setTimeout(()=>document.getElementById('toast').style.display='none',3000)}
camera+=(Math.max(0,Math.min(player.x-W/scale*.38,3500))-camera)*.08;
document.getElementById('score').textContent=String(score).padStart(6,'0');document.getElementById('coins').textContent='× '+String(coinCount).padStart(2,'0');document.getElementById('world').textContent=lives>0?'1-'+world:'';
}
function roundRect(a,b,w,h,r){a.beginPath();a.roundRect(b.x,b.y,w,h,r);a.fill()}
function cloud(a,b,s){x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.arc(a-28*s,b,24*s,0,7);x.arc(a,b-10*s,34*s,0,7);x.arc(a+34*s,b,26*s,0,7);x.fill();x.fillRect(a-30*s,b,64*s,24*s)}
function draw(){x.setTransform(DPR,0,0,DPR,0,0);const sx=scale,baseH=720,off=(W-sx*1280)/2;
x.fillStyle='#58bce8';x.fillRect(0,0,W,H);x.save();x.scale(sx,sx);x.translate(off/sx,0);
// parallax sky
for(const z of clouds)cloud(z.x-camera*.18,z.y,z.s);
x.translate(-camera,0);
// distant hills
for(let i=-1;i<16;i++){let hx=i*300-camera*.08;x.fillStyle=i%2?'#65b94f':'#79c95d';x.beginPath();x.moveTo(hx,610);x.quadraticCurveTo(hx+90,430,hx+180,610);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(hx+95,494,20,0,7);x.fill()}
// solids
for(const s of solids){if(s.kind==='ground'){x.fillStyle='#5d3a20';x.fillRect(s.x,s.y,s.w,s.h);x.fillStyle='#64bd43';x.fillRect(s.x,s.y,s.w,18);x.fillStyle='#4d9f32';for(let i=0;i<s.w;i+=24){x.beginPath();x.moveTo(s.x+i,s.y+18);x.lineTo(s.x+i+12,s.y+18);x.lineTo(s.x+i+6,s.y+31);x.fill()}x.fillStyle='#8f6338';for(let i=12;i<s.w;i+=48)x.fillRect(s.x+i,s.y+38,24,8)}else if(s.kind==='brick'){x.fillStyle='#b86b3d';x.fillRect(s.x,s.y,s.w,s.h);x.strokeStyle='#743f29';x.lineWidth=3;x.strokeRect(s.x,s.y,s.w,s.h);for(let i=36;i<s.w;i+=36){x.beginPath();x.moveTo(s.x+i,s.y);x.lineTo(s.x+i,s.y+s.h);x.stroke()}}else if(s.kind==='q'||s.kind==='used'){x.fillStyle=s.kind==='q'?'#f1b52b':'#9a9a72';x.fillRect(s.x,s.y,s.w,s.h);x.strokeStyle=s.kind==='q'?'#a66a16':'#66664d';x.lineWidth=4;x.strokeRect(s.x+2,s.y+2,s.w-4,s.h-4);if(s.kind==='q'){x.fillStyle='#fff6b0';x.font='bold 28px Arial';x.textAlign='center';x.fillText('? ',s.x+s.w/2,s.y+29)}}}
// coins
for(const o of coins)if(!o.taken){x.fillStyle='#f8b92f';x.beginPath();x.ellipse(o.x,o.y+Math.sin(o.t*.07)*3,10,14,0,0,7);x.fill();x.strokeStyle='#fff0a1';x.lineWidth=3;x.beginPath();x.ellipse(o.x,o.y+Math.sin(o.t*.07)*3,5,10,0,0,7);x.stroke()} 
// enemies
for(const e of enemies)if(e.alive){if(e.type==='boss'){x.fillStyle='#9d4c8f';x.beginPath();x.arc(e.x+18,e.y+10,26,Math.PI,0);x.lineTo(e.x+44,e.y+32);x.lineTo(e.x-8,e.y+32);x.fill();x.fillStyle='#e6bd8e';x.fillRect(e.x,e.y+18,36,25);x.fillStyle='#fff';x.fillRect(e.x+6,e.y+24,7,7);x.fillRect(e.x+23,e.y+24,7,7);x.fillStyle='#333';x.fillRect(e.x+9,e.y+26,3,5);x.fillRect(e.x+26,e.y+26,3,5)}else if(e.type==='fly'){x.fillStyle='#8e5ab5';x.beginPath();x.ellipse(e.x+18,e.y+18,19,15,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(e.x+7,e.y+4,10,5,-.5,0,7);x.ellipse(e.x+29,e.y+4,10,5,.5,0,7);x.fill()}else{x.fillStyle='#a96b3d';x.beginPath();x.ellipse(e.x+18,e.y+17,18,15,0,Math.PI,0);x.lineTo(e.x+36,e.y+32);x.lineTo(e.x,e.y+32);x.fill();x.fillStyle='#fff';x.fillRect(e.x+7,e.y+10,7,8);x.fillRect(e.x+22,e.y+10,7,8);x.fillStyle='#222';x.fillRect(e.x+10,e.y+12,3,5);x.fillRect(e.x+25,e.y+12,3,5);x.fillStyle='#a96b3d';x.fillRect(e.x+4,e.y+29,9,5);x.fillRect(e.x+23,e.y+29,9,5)}}}
// particles
for(const p of particles){x.globalAlpha=Math.max(0,p.life/50);x.fillStyle=p.col;x.fillRect(p.x,p.y,6,6)}x.globalAlpha=1;
// goal
const gx=3770;x.fillStyle='#fff';x.fillRect(gx,410,10,200);x.fillStyle='#e64d4d';x.beginPath();x.moveTo(gx+10,420);x.lineTo(gx+92,445);x.lineTo(gx+10,470);x.fill();x.fillStyle='#cbeaff';x.beginPath();x.arc(gx+5,400,13,0,7);x.fill();
// player
if(player.inv%12<8){x.save();x.translate(player.x+player.w/2,player.y+player.h/2);x.scale(player.face,1);let run=Math.sin(player.anim)>0?3:-3;x.fillStyle='#ef4c43';x.fillRect(-14,-20,28,23);x.fillStyle='#e33b35';x.beginPath();x.moveTo(-16,-20);x.lineTo(-1,-32);x.lineTo(14,-20);x.fill();x.fillStyle='#ffd04a';x.beginPath();x.arc(0,-27,11,0,7);x.fill();x.fillStyle='#ef4c43';x.fillRect(-14,-33,28,7);x.fillStyle='#7b4428';x.fillRect(-10,3,8,18);x.fillRect(3,3,8,18);x.fillStyle='#303a72';x.fillRect(-13,-2,26,8);x.fillStyle='#f2bb88';x.beginPath();x.arc(10,-20,7,0,7);x.fill();x.fillStyle='#fff';x.fillRect(-5,-23,5,6);x.fillStyle='#332418';x.fillRect(0,-22,3,5);if(player.on)x.translate(0,run*.3);x.restore()}
x.restore();

function loop(n){
  last=n;
  update();
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
})();