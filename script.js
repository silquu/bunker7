(()=>{
const W=640,H=360,cv=document.getElementById('c'),g=cv.getContext('2d');
const $=id=>document.getElementById(id),shopEl=$('shop'),fil='filter' in g;
const M=["1111111111111111","1000000000000001","1022000000003001","1020000110000001","1000000110002001","1000300000002001","1110000000000111","1000000220000001","1000020000200001","1000000000000001","1022000110000301","1000000110000001","1000003000002201","1000000000000001","1000000000000001","1111111111111111"].map(r=>r.split('').map(Number));
const cell=(x,y)=>{const r=M[y|0];return r&&r[x|0]!==undefined?r[x|0]:1};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
function tex(k){const c=document.createElement('canvas');c.width=c.height=64;const t=c.getContext('2d');
 t.fillStyle={1:'#7a7e82',2:'#a5502f',3:'#2f827b'}[k];t.fillRect(0,0,64,64);
 for(let i=0;i<600;i++){t.fillStyle=rnd()<.5?'rgba(0,0,0,.13)':'rgba(255,255,255,.08)';t.fillRect(rnd()*64|0,rnd()*64|0,1+(rnd()*2|0),1)}
 t.fillStyle='rgba(0,0,0,.45)';
 if(k===2){for(let y=0;y<64;y+=16){t.fillRect(0,y,64,2);const o=(y/16)%2?0:16;for(let x=o;x<64;x+=32)t.fillRect(x,y,2,16)}}
 else if(k===1){t.fillRect(0,0,64,2);t.fillRect(0,31,64,2);t.fillRect(31,0,2,64);t.fillRect(62,0,2,64);t.fillStyle='rgba(255,255,255,.2)';[2,34].forEach(x=>[2,33].forEach(y=>t.fillRect(x,y,28,1)))}
 else{t.fillRect(0,30,64,3);t.fillStyle='#a6e0da';for(let x=8;x<64;x+=16){t.fillRect(x,8,2,2);t.fillRect(x,40,2,2)}
  for(let i=0;i<64;i+=8){t.fillStyle=(i/8)%2?'#e8b000':'#222';t.fillRect(i,56,8,8)}}
 return c}
const TX={1:tex(1),2:tex(2),3:tex(3)};
function mk(type,fr,hit){const s=document.createElement('canvas');s.width=s.height=64;const c=s.getContext('2d');
 const P=type?['#8a3030','#4a1717','#b85a42','#ffd23a']:['#587a38','#35501f','#7e9a52','#ff3b2a'],f=v=>hit?'#fff':v,l=fr?3:-3;
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(32,61,18,3,0,0,7);c.fill();
 c.fillStyle=f(P[1]);c.fillRect(20,46+(fr?0:2),9,16-(fr?0:2));c.fillRect(35,46+(fr?2:0),9,16-(fr?2:0));
 c.fillStyle=f(P[0]);c.fillRect(17,22,30,28);c.fillStyle=f(P[1]);c.fillRect(17,42,30,4);c.fillRect(17,22,4,28);
 c.fillStyle=f(P[2]);c.fillRect(24,24,16,3);
 c.fillStyle=f(P[0]);c.fillRect(8,24+l,9,22);c.fillRect(47,24-l,9,22);
 c.fillStyle=f(P[2]);c.fillRect(8,44+l,9,5);c.fillRect(47,44-l,9,5);c.fillRect(22,4,20,20);
 c.fillStyle=f(P[1]);c.fillRect(22,4,20,3);c.fillStyle=f(P[3]);c.fillRect(26,11,5,4);c.fillRect(34,11,5,4);
 if(!hit){c.fillStyle='#000';c.fillRect(27,19,10,3);c.fillStyle='#ddd';c.fillRect(28,19,2,2);c.fillRect(32,19,2,2);c.fillRect(35,19,2,2)}
 return s}
const SP=[[mk(0,0),mk(0,1)],[mk(1,0),mk(1,1)]],SH=[mk(0,0,1),mk(1,0,1)];
function grad(a,b,top){const c=document.createElement('canvas');c.width=1;c.height=H;const t=c.getContext('2d'),r=t.createLinearGradient(0,0,0,H);
 r.addColorStop(0,top?a:b);r.addColorStop(1,top?b:a);t.fillStyle=r;t.fillRect(0,0,1,H);return c}
const CE=grad('#2a3036','#15181b',1),FL=grad('#15181b','#3a3124',0);
const VG=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const t=c.getContext('2d'),r=t.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.65)');t.fillStyle=r;t.fillRect(0,0,W,H);return c})();
const WP=[{n:'Пистолет',dmg:1,cd:.28,mag:12,pel:1,spr:0,rl:1,cost:0,bw:20,len:90,col:'#3a3e42'},
{n:'Дробовик',dmg:1,cd:.85,mag:6,pel:6,spr:.1,rl:1.6,cost:150,bw:34,len:100,col:'#6b4e32'},
{n:'Автомат',dmg:.6,cd:.09,mag:30,pel:1,spr:.025,rl:1.5,cost:250,bw:26,len:96,col:'#2f402f'},
{n:'Рельсотрон',dmg:4,cd:1.1,mag:4,pel:1,spr:0,rl:2,cost:600,bw:30,len:110,col:'#24556a',pierce:1}];
let st='menu',px,py,dx,dy,plx,ply,hp,am,own,cw,up,coins,rl,cool,flash,kick,hurt,wave,en,bob,ac,locked=false,keys={},pitch=0,phase,brk,lastB,fl=[];
const zb=new Float32Array(W),maxHp=()=>100+25*up.hp;
function reset(){px=2.5;py=13.5;dx=1;dy=0;plx=0;ply=.66;up={hp:0,dmg:0,spd:0};hp=100;own=[1,0,0,0];cw=0;am=WP.map(w=>w.mag);coins=0;rl=0;cool=0;flash=0;kick=0;hurt=0;wave=0;en=[];bob=0;pitch=0;phase='fight';brk=0;fl=[];shopEl.style.display='none'}
function rot(a){const c=Math.cos(a),s=Math.sin(a);[dx,dy]=[dx*c-dy*s,dx*s+dy*c];[plx,ply]=[plx*c-ply*s,plx*s+ply*c]}
function spawn(){wave++;phase='fight';shopEl.style.display='none';const n=2+wave*2;
 for(let i=0;i<n;i++){let t=0,x,y;do{x=1+Math.random()*14;y=1+Math.random()*14;t++}while((cell(x,y)||Math.hypot(x-px,y-py)<6)&&t<200);
  const b=wave>=3&&Math.random()<.25?1:0;en.push({x,y,t:b,hp:b?8:3,f:0,at:0,a:0})}
 banner('Волна '+wave)}
function banner(t){const b=$('banner');b.textContent=t;b.style.opacity=1;setTimeout(()=>b.style.opacity=0,1800)}
function snd(f,d,v){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,f)*v;const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}
function hitE(e,d){e.hp-=d;e.f=.08;if(e.hp<=0){en.splice(en.indexOf(e),1);const c=e.t?30:10;coins+=c;fl.push({t:1,s:'+'+c});snd(1.5,.25,.15)}}
function shoot(){if(st!=='play'||cool>0||rl>0)return;const w=WP[cw];if(am[cw]<=0){reload();return}
 am[cw]--;cool=w.cd;flash=.06;kick=1;snd(w.pierce?1.2:3,w.pierce?.3:.15,w.pel>1?.2:.12);
 const dm=1+.25*up.dmg,bd=zb[W>>1];
 for(let p=0;p<w.pel;p++){const a=(Math.random()-.5)*w.spr*2,vo=(Math.random()-.5)*w.spr*H*2,ca=Math.cos(a),sa=Math.sin(a),rx=dx*ca-dy*sa,ry=dx*sa+dy*ca,hits=[];
  for(const e of en){const ex=e.x-px,ey=e.y-py,al=ex*rx+ey*ry,pp=Math.abs(ex*ry-ey*rx),sc=e.t?1.25:1;
   if(al<.2||al>=bd||pp>.3*sc)continue;const sz=H/al,hs=sz*.85*sc,cy=H/2+pitch+sz*.5-hs/2;
   if(Math.abs(cy-H/2-vo)<hs*.5)hits.push([al,e])}
  hits.sort((a,b)=>a[0]-b[0]);for(const h of(w.pierce?hits:hits.slice(0,1)))hitE(h[1],w.dmg*dm)}
 if(am[cw]===0)reload()}
function reload(){if(rl>0||am[cw]===WP[cw].mag)return;rl=WP[cw].rl}
function sw(i){cw=i;rl=0;cool=.3}
function key(c){if(c<=4){const i=c-1;if(own[i])sw(i);else if(phase==='break'&&coins>=WP[i].cost){coins-=WP[i].cost;own[i]=1;sw(i)}}
 else if(phase==='break'){if(c===8){if(coins>=50&&hp<maxHp()){coins-=50;hp=maxHp()}}
  else{const k=['hp','dmg','spd'][c-5],cost=[80,120,80][c-5]*(1+up[k]);if(up[k]<5&&coins>=cost){coins-=cost;up[k]++;if(k==='hp')hp+=25}}}}
function shopHTML(){const row=(k,t,c,ok)=>`<div class="it${ok?'':' no'}"><span>${k} · ${t}</span><span>${c}</span></div>`;
 let h=`<b>МАГАЗИН</b> — ${Math.ceil(brk)} с<br><small>Enter — пропустить</small>`;
 WP.forEach((w,i)=>h+=row(i+1,w.n,own[i]?(i===cw?'в руках':'есть'):w.cost,own[i]||coins>=w.cost));
 [['+25 макс. HP','hp',80],['+25% урон','dmg',120],['+10% скорость','spd',80]].forEach((u,i)=>{const c=u[2]*(1+up[u[1]]),m=up[u[1]]>=5;h+=row(5+i,`${u[0]} (${up[u[1]]}/5)`,m?'макс':c,!m&&coins>=c)});
 return h+row(8,'Лечение',50,coins>=50&&hp<maxHp())}
function move(mx,my){const r=.22;if(!cell(px+mx+Math.sign(mx)*r,py))px+=mx;if(!cell(px,py+my+Math.sign(my)*r))py+=my}
function update(d){
 const sp=3*(1+.1*up.spd)*d;let fx=0,fy=0;
 if(keys.KeyW)fx++;if(keys.KeyS)fx--;if(keys.KeyD)fy++;if(keys.KeyA)fy--;
 if(fx||fy){const l=Math.hypot(fx,fy);move((dx*fx+plx/.66*fy)*sp/l,(dy*fx+ply/.66*fy)*sp/l);bob+=d*9}
 if(keys.ArrowLeft)rot(-2.2*d);if(keys.ArrowRight)rot(2.2*d);
 if(keys.ArrowUp)pitch=Math.min(110,pitch+160*d);if(keys.ArrowDown)pitch=Math.max(-110,pitch-160*d);
 if(keys.Space||keys.Mouse)shoot();
 cool-=d;flash-=d;kick=Math.max(0,kick-d*6);hurt=Math.max(0,hurt-d);
 if(rl>0){rl-=d;if(rl<=0){am[cw]=WP[cw].mag;rl=0}}
 if(phase==='fight'&&!en.length){if(wave===0)spawn();else{phase='break';brk=20;const b=20+wave*10;coins+=b;hp=Math.min(maxHp(),hp+25);banner('Волна пройдена! +'+b);shopEl.style.display='block';lastB=-1}}
 if(phase==='break'){brk-=d;if(brk<=0||keys.Enter){spawn()}else if(Math.ceil(brk)!==lastB){lastB=Math.ceil(brk);shopEl.innerHTML=shopHTML()}}
 for(const e of en){e.f-=d;const ex=px-e.x,ey=py-e.y,dist=Math.hypot(ex,ey),v=(e.t?.8:1.1+wave*.1)*d;
  if(dist>(e.t?1.1:.9)){const mx=ex/dist*v,my=ey/dist*v;if(!cell(e.x+mx,e.y))e.x+=mx;if(!cell(e.x,e.y+my))e.y+=my;e.a+=d}
  else{e.at-=d;if(e.at<=0){e.at=.9;hp-=e.t?14:8;hurt=.35;snd(2,.12,.12)}}}
 for(const f of fl)f.t-=d;fl=fl.filter(f=>f.t>0);
 if(hp<=0){hp=0;die()}
 const w=WP[cw];$('hp').textContent=Math.ceil(hp);$('hpb').style.width=hp/maxHp()*100+'%';$('ammo').textContent=rl>0?'…':am[cw];$('mag').textContent=w.mag;$('wn').textContent=w.n;
 $('wave').textContent=wave;$('left').textContent=en.length;$('score').textContent=coins}
function die(){st='dead';if(document.exitPointerLock)document.exitPointerLock();
 $('title').textContent='ВЫ ПОГИБЛИ';$('sub').textContent='Вы дошли до волны '+wave+'. Монет собрано: '+coins+'.';$('go').textContent='Играть снова';$('msg').style.display='flex'}
function gun(){const w=WP[cw],s=1.3,bw=w.bw*s,len=w.len*s,gx=W/2+Math.cos(bob/2)*5,gy=H+Math.abs(Math.sin(bob))*3+kick*16+(rl>0?60:0);
 g.fillStyle='#c98f68';g.fillRect(gx-bw/2-36,gy-70,32,80);g.fillStyle='#8a5a3a';g.fillRect(gx-bw/2-36,gy-70,7,80);
 const r=g.createLinearGradient(gx-bw/2,0,gx+bw/2,0);r.addColorStop(0,'#0a0a0a');r.addColorStop(.3,w.col);r.addColorStop(1,'#060606');
 g.fillStyle=r;g.fillRect(gx-bw/2,gy-len,bw,len);g.fillStyle='#000';g.fillRect(gx-3,gy-len-5,6,7);
 if(cw===2){g.fillStyle='#151a15';g.fillRect(gx-8,gy-40,16,50)}
 if(w.pierce){g.fillStyle=rl>0?'#245':'#6ff';g.fillRect(gx-2,gy-len+12,4,len-34)}
 if(flash>0){g.fillStyle='#ffd45a';g.beginPath();g.arc(gx,gy-len-12,22,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(gx,gy-len-12,9,0,7);g.fill()}}
function draw(){
 const bo=Math.sin(bob)*2,hz=H/2+pitch+bo;
 g.drawImage(CE,0,0,1,H,0,hz-H,W,H);g.drawImage(FL,0,0,1,H,0,hz,W,H);
 for(let x=0;x<W;x++){
  const cx=2*x/W-1,rx=dx+plx*cx,ry=dy+ply*cx;let mx=px|0,my=py|0;const ddx=Math.abs(1/rx),ddy=Math.abs(1/ry);let sx,sy,sdx,sdy;
  if(rx<0){sx=-1;sdx=(px-mx)*ddx}else{sx=1;sdx=(mx+1-px)*ddx}
  if(ry<0){sy=-1;sdy=(py-my)*ddy}else{sy=1;sdy=(my+1-py)*ddy}
  let side=0,t=0,k;while(t++<40){if(sdx<sdy){sdx+=ddx;mx+=sx;side=0}else{sdy+=ddy;my+=sy;side=1}k=cell(mx,my);if(k)break}
  const pd=Math.max(.05,side?sdy-ddy:sdx-ddx);zb[x]=pd;
  let wx=side?px+pd*rx:py+pd*ry;wx-=Math.floor(wx);const lh=H/pd,top=hz-lh/2;
  g.drawImage(TX[k]||TX[1],(wx*64)|0,0,1,64,x,top,1,lh);
  g.fillStyle=`rgba(6,7,8,${Math.min(.88,pd*.085+(side?.22:0))})`;g.fillRect(x,top,1,lh)}
 const iv=1/(plx*dy-dx*ply),list=en.map(e=>{const a=e.x-px,b=e.y-py;return{e,tx:iv*(dy*a-dx*b),ty:iv*(-ply*a+plx*b)}}).filter(s=>s.ty>.15).sort((a,b)=>b.ty-a.ty);
 for(const s of list){const e=s.e,sc=e.t?1.25:1,sz=H/s.ty,hs=sz*.85*sc,x0=W/2*(1+s.tx/s.ty)-hs/2,y0=hz+sz*.5-hs,spr=e.f>0?SH[e.t]:SP[e.t][((e.a*4)|0)%2];
  if(fil)g.filter=`brightness(${Math.max(.35,1-s.ty*.09)})`;
  for(let x=Math.max(0,Math.ceil(x0));x<Math.min(W,x0+hs);x++)if(s.ty<zb[x])g.drawImage(spr,((x-x0)/hs*64)|0,0,1,64,x,y0,1,hs);
  if(fil)g.filter='none'}
 g.drawImage(VG,0,0);gun();
 g.fillStyle='#ffb000';g.fillRect(W/2-1,H/2-10,2,6);g.fillRect(W/2-1,H/2+4,2,6);g.fillRect(W/2-10,H/2-1,6,2);g.fillRect(W/2+4,H/2-1,6,2);
 g.font='bold 22px "Russo One",Impact,sans-serif';g.fillStyle='#ffd23a';for(const f of fl){g.globalAlpha=Math.min(1,f.t*1.5);g.fillText(f.s,W/2+22,H/2-14-(1-f.t)*40)}g.globalAlpha=1;
 if(hurt>0){g.fillStyle=`rgba(190,0,0,${hurt*1.2})`;g.fillRect(0,0,W,H)}
 g.globalAlpha=.75;for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=M[y][x]?'#777':'#111';g.fillRect(8+x*3,24+y*3,3,3)}
 g.fillStyle='#e33';for(const e of en)g.fillRect(8+e.x*3-1,24+e.y*3-1,2,2);g.fillStyle='#ffb000';g.fillRect(8+px*3-1,24+py*3-1,3,3);g.globalAlpha=1}
let last=0;
function loop(t){const d=Math.min(.05,(t-last)/1000||0);last=t;if(st==='play')update(d);draw();requestAnimationFrame(loop)}
function start(){if(st==='dead')reset();
 if(!ac)try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
 if(ac&&ac.state==='suspended')ac.resume();
 st='play';$('msg').style.display='none';try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
$('go').onclick=start;
cv.addEventListener('mousedown',e=>{if(e.button===0)keys.Mouse=true;if(st==='play'){if(!locked)try{cv.requestPointerLock()}catch(e){}shoot()}});
document.addEventListener('mouseup',e=>{if(e.button===0)keys.Mouse=false});
addEventListener('blur',()=>{keys={}});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===cv;
 if(!locked&&st==='play'){st='menu';$('title').textContent='ПАУЗА';$('sub').textContent='Игра приостановлена.';$('go').textContent='Продолжить';$('msg').style.display='flex'}});
document.addEventListener('mousemove',e=>{if(st==='play'&&(locked||e.buttons)){rot(e.movementX*.0025);pitch=Math.max(-110,Math.min(110,pitch-e.movementY*.4))}});
addEventListener('keydown',e=>{if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();keys[e.code]=true;
 if(e.code==='KeyR')reload();const m=/^(Digit|Numpad)([1-8])$/.exec(e.code);if(m&&st==='play'&&!e.repeat){key(+m[2]);if(phase==='break')shopEl.innerHTML=shopHTML()}});
addEventListener('keyup',e=>keys[e.code]=false);
reset();requestAnimationFrame(loop);
})();
