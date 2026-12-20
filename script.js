(()=>{
const W=480,H=270,cv=document.getElementById('c'),g=cv.getContext('2d');
const $=id=>document.getElementById(id);
const M=["1111111111111111","1000000000000001","1022000000003001","1020000110000001","1000000110002001","1000300000002001","1110000000000111","1000000220000001","1000020000200001","1000000000000001","1022000110000301","1000000110000001","1000003000002201","1000000000000001","1000000000000001","1111111111111111"].map(r=>r.split('').map(Number));
const COL={1:[120,124,128],2:[170,80,48],3:[48,130,124]};
const cell=(x,y)=>{const r=M[y|0];return r&&r[x|0]!==undefined?r[x|0]:1};
// sprites
function mk(body,head,eye){const s=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d');
 c.fillStyle=body;c.fillRect(18,24,28,28);c.fillRect(10,26,8,20);c.fillRect(46,26,8,20);c.fillRect(20,50,9,14);c.fillRect(35,50,9,14);
 c.fillStyle=head;c.fillRect(22,6,20,20);c.fillStyle=eye;c.fillRect(26,13,4,4);c.fillRect(34,13,4,4);
 c.fillStyle='#000';c.fillRect(27,20,10,3);return s}
const SP=mk('#5e7a3a','#7e9a52','#ff3b2a'),SPH=mk('#fff','#fff','#f55');
let st='menu',px,py,dx,dy,plx,ply,hp,ammo,rl,cool,flash,hurt,score,wave,en,spawnT,bob,ac,locked=false,keys={};
const zb=new Float32Array(W);
const grC=g.createLinearGradient(0,0,0,H/2);grC.addColorStop(0,'#101316');grC.addColorStop(1,'#2a3036');
const grF=g.createLinearGradient(0,H/2,0,H);grF.addColorStop(0,'#1d1812');grF.addColorStop(1,'#3a2f22');
function reset(){px=2.5;py=13.5;dx=1;dy=0;plx=0;ply=.66;hp=100;ammo=12;rl=0;cool=0;flash=0;hurt=0;score=0;wave=0;en=[];spawnT=.5;bob=0}
function rot(a){const c=Math.cos(a),s=Math.sin(a);[dx,dy]=[dx*c-dy*s,dx*s+dy*c];[plx,ply]=[plx*c-ply*s,plx*s+ply*c]}
function spawn(){wave++;const n=2+wave*2;for(let i=0;i<n;i++){let t=0,x,y;do{x=1+Math.random()*14;y=1+Math.random()*14;t++}while((cell(x,y)||Math.hypot(x-px,y-py)<6)&&t<200);en.push({x,y,hp:3,f:0,at:0})}
 banner('Волна '+wave)}
function banner(t){const b=$('banner');b.textContent=t;b.style.opacity=1;setTimeout(()=>b.style.opacity=0,1600)}
function snd(f,d,v){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,f)*v;const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}
function shoot(){if(st!=='play'||cool>0||rl>0)return;if(ammo<=0){reload();return}
 ammo--;cool=.28;flash=.06;snd(3,.15,.12);
 let best=null,bd=zb[W>>1];
 for(const e of en){const ex=e.x-px,ey=e.y-py,al=ex*dx+ey*dy,pp=Math.abs(ex*dy-ey*dx);if(al>.2&&pp<.32&&al<bd){bd=al;best=e}}
 if(best){best.hp--;best.f=.08;if(best.hp<=0){en.splice(en.indexOf(best),1);score+=100;snd(1.5,.25,.15)}}
 if(ammo===0)reload()}
function reload(){if(rl>0||ammo===12)return;rl=1.1}
function move(mx,my){const r=.22;if(!cell(px+mx+Math.sign(mx)*r,py))px+=mx;if(!cell(px,py+my+Math.sign(my)*r))py+=my}
function update(d){
 const sp=3*d;let fx=0,fy=0;
 if(keys.KeyW)fx++;if(keys.KeyS)fx--;if(keys.KeyD)fy++;if(keys.KeyA)fy--;
 if(fx||fy){const l=Math.hypot(fx,fy);move((dx*fx+plx/.66*fy)*sp/l,(dy*fx+ply/.66*fy)*sp/l);bob+=d*9}
 if(keys.ArrowLeft)rot(-2.2*d);if(keys.ArrowRight)rot(2.2*d);
 if(keys.Space||keys.Mouse)shoot();
 cool-=d;flash-=d;hurt=Math.max(0,hurt-d);
 if(rl>0){rl-=d;if(rl<=0){ammo=12;rl=0}}
 if(!en.length&&st==='play'){spawnT-=d;if(spawnT<=0){hp=Math.min(100,hp+(wave?25:0));spawn();spawnT=2.2}}
 for(const e of en){e.f-=d;const ex=px-e.x,ey=py-e.y,dist=Math.hypot(ex,ey),v=(1.1+wave*.12)*d;
  if(dist>.9){const mx=ex/dist*v,my=ey/dist*v;if(!cell(e.x+mx,e.y))e.x+=mx;if(!cell(e.x,e.y+my))e.y+=my}
  else{e.at-=d;if(e.at<=0){e.at=.9;hp-=8;hurt=.35;snd(2,.12,.12)}}}
 if(hp<=0){hp=0;die()}
 $('hp').textContent=Math.ceil(hp);$('hpb').style.width=hp+'%';$('ammo').textContent=rl>0?'…':ammo;
 $('wave').textContent=wave;$('left').textContent=en.length;$('score').textContent=score}
function die(){st='dead';if(document.exitPointerLock)document.exitPointerLock();
 $('title').textContent='ВЫ ПОГИБЛИ';$('sub').textContent='Вы дошли до волны '+wave+' и набрали '+score+' очков.';$('go').textContent='Играть снова';$('msg').style.display='flex'}
function draw(){
 g.fillStyle=grC;g.fillRect(0,0,W,H/2);g.fillStyle=grF;g.fillRect(0,H/2,W,H/2);
 const bo=Math.sin(bob)*2;
 for(let x=0;x<W;x++){
  const cx=2*x/W-1,rx=dx+plx*cx,ry=dy+ply*cx;
  let mx=px|0,my=py|0;const ddx=Math.abs(1/rx),ddy=Math.abs(1/ry);
  let sx,sy,sdx,sdy;
  if(rx<0){sx=-1;sdx=(px-mx)*ddx}else{sx=1;sdx=(mx+1-px)*ddx}
  if(ry<0){sy=-1;sdy=(py-my)*ddy}else{sy=1;sdy=(my+1-py)*ddy}
  let side=0,t=0,k;
  while(t++<40){if(sdx<sdy){sdx+=ddx;mx+=sx;side=0}else{sdy+=ddy;my+=sy;side=1}k=cell(mx,my);if(k)break}
  const pd=Math.max(.05,side?sdy-ddy:sdx-ddx);zb[x]=pd;
  let wx=side?px+pd*rx:py+pd*ry;wx-=Math.floor(wx);
  const lh=H/pd,top=(H-lh)/2+bo,c=COL[k]||COL[1];
  let sh=(side?.62:1)/(1+pd*.2);if((wx*4)%1<.05)sh*=.6;
  g.fillStyle=`rgb(${c[0]*sh|0},${c[1]*sh|0},${c[2]*sh|0})`;g.fillRect(x,top,1,lh+1);
  g.fillStyle='rgba(0,0,0,.28)';for(let j=1;j<4;j++)g.fillRect(x,top+lh*j/4,1,1)}
 // sprites
 const iv=1/(plx*dy-dx*ply),list=en.map(e=>{const a=e.x-px,b=e.y-py;return{e,tx:iv*(dy*a-dx*b),ty:iv*(-ply*a+plx*b)}}).filter(s=>s.ty>.15).sort((a,b)=>b.ty-a.ty);
 for(const s of list){const sz=H/s.ty,scx=W/2*(1+s.tx/s.ty),x0=scx-sz/2,spr=s.e.f>0?SPH:SP,y0=(H-sz)/2+bo+sz*.12;
  for(let x=Math.max(0,x0|0);x<Math.min(W,x0+sz);x++){if(s.ty<zb[x])g.drawImage(spr,((x-x0)/sz*64)|0,0,1,64,x,y0,1,sz)}
  g.fillStyle='rgba(0,0,0,.35)';const dk=Math.min(.7,s.ty*.07);g.globalAlpha=dk;g.globalAlpha=1}
 // gun
 const gx=W/2+Math.cos(bob/2)*3,gy=H+Math.abs(Math.sin(bob))*2+(cool>.15?8:0)+(rl>0?30:0);
 g.fillStyle='#d9a37a';g.fillRect(gx-24,gy-46,22,50);
 g.fillStyle='#2b2e31';g.fillRect(gx-11,gy-92,22,92);g.fillStyle='#4a4f54';g.fillRect(gx-11,gy-92,6,92);
 g.fillStyle='#111';g.fillRect(gx-4,gy-96,8,6);
 if(flash>0){g.fillStyle='#ffd45a';g.beginPath();g.arc(gx,gy-102,16,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(gx,gy-102,7,0,7);g.fill()}
 // crosshair
 g.fillStyle='#ffb000';g.fillRect(W/2-1,H/2-8,2,5);g.fillRect(W/2-1,H/2+3,2,5);g.fillRect(W/2-8,H/2-1,5,2);g.fillRect(W/2+3,H/2-1,5,2);
 if(hurt>0){g.fillStyle=`rgba(190,0,0,${hurt*1.2})`;g.fillRect(0,0,W,H)}
 // minimap
 g.globalAlpha=.75;for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=M[y][x]?'#777':'#111';g.fillRect(6+x*3,18+y*3,3,3)}
 g.fillStyle='#e33';for(const e of en)g.fillRect(6+e.x*3-1,18+e.y*3-1,2,2);
 g.fillStyle='#ffb000';g.fillRect(6+px*3-1,18+py*3-1,3,3);g.globalAlpha=1}
let last=0;
function loop(t){const d=Math.min(.05,(t-last)/1000||0);last=t;if(st==='play')update(d);if(st!=='menu')draw();else{draw()}requestAnimationFrame(loop)}
function start(){if(st==='dead'||st==='menu'&&!px)reset();
 if(!ac)try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
 if(ac&&ac.state==='suspended')ac.resume();
 st='play';$('msg').style.display='none';
 try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
$('go').onclick=start;
cv.addEventListener('mousedown',e=>{if(e.button===0)keys.Mouse=true;if(st==='play'){if(!locked)try{cv.requestPointerLock()}catch(e){}shoot()}});
document.addEventListener('mouseup',e=>{if(e.button===0)keys.Mouse=false});
addEventListener('blur',()=>{keys={}});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===cv;
 if(!locked&&st==='play'){st='menu';$('title').textContent='ПАУЗА';$('sub').textContent='Игра приостановлена.';$('go').textContent='Продолжить';$('msg').style.display='flex'}});
document.addEventListener('mousemove',e=>{if(st==='play'&&(locked||e.buttons))rot(e.movementX*.0025)});
addEventListener('keydown',e=>{if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();keys[e.code]=true;if(e.code==='KeyR')reload()});
addEventListener('keyup',e=>keys[e.code]=false);
reset();requestAnimationFrame(loop);
})();
