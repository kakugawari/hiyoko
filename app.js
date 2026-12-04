{
const MIN=60000,HOUR=60*MIN,DAY=24*HOUR;
const W=80,H=60,SC=5;
const cv=document.getElementById('lcd'),ctx=cv.getContext('2d');
cv.width=W*SC;cv.height=H*SC;
const $=id=>document.getElementById(id);
const OL='#3b2433';

/* ---------- ドット絵ビルダー ---------- */
const G=(w,h)=>({w,h,a:new Array(w*h).fill(0)});
const sp=(g,x,y,c)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<g.w&&y<g.h)g.a[y*g.w+x]=c};
const each=(g,f)=>{for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)f(x,y,y*g.w+x)};
const ell=(g,cx,cy,rx,ry,c)=>each(g,(x,y,i)=>{const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)g.a[i]=c});
const shadeE=(g,cx,cy,rx,ry,base,c)=>each(g,(x,y,i)=>{if(g.a[i]!==base)return;const dx=(x+.5-cx+1.5)/rx,dy=(y+.5-cy+1.5)/ry;if(dx*dx+dy*dy>1)g.a[i]=c});
const rect=(g,x0,y0,w,h,c)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)sp(g,x,y,c)};
const tri=(g,p,c)=>each(g,(x,y,i)=>{const px=x+.5,py=y+.5,s=(a,b,d,e,f,h)=>(a-f)*(e-h)-(d-f)*(b-h);
  const d1=s(px,py,p[0],p[1],p[2],p[3]),d2=s(px,py,p[2],p[3],p[4],p[5]),d3=s(px,py,p[4],p[5],p[0],p[1]);
  if(!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)))g.a[i]=c});
const pts=(g,l,c)=>{for(let k=0;k<l.length;k+=2)sp(g,l[k],l[k+1],c)};
function outline(g){const b=g.a.slice(),w=g.w;each(g,(x,y,i)=>{if(b[i])return;if((x>0&&b[i-1])||(x<w-1&&b[i+1])||(y>0&&b[i-w])||(y<g.h-1&&b[i+w]))g.a[i]=OL})}
function bake(g,o){
  if(o!==false)outline(g);
  let x0=g.w,y0=g.h,x1=-1,y1=-1;each(g,(x,y,i)=>{if(g.a[i]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}});
  const w=x1-x0+1,h=y1-y0+1,c=document.createElement('canvas');c.width=w*SC;c.height=h*SC;const t=c.getContext('2d');
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=g.a[(y+y0)*g.w+x+x0];if(v){t.fillStyle=v;t.fillRect(x*SC,y*SC,SC,SC)}}
  return{w,h,cv:c};
}
function fromStr(rows,pal){const w=Math.max(...rows.map(r=>r.length)),g=G(w,rows.length);rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])sp(g,x,y,pal[ch])}));return bake(g,false)}

function eyes(g,xs,y,mood,big){
  for(const x of xs){
    if(mood==='s'){for(let i=-1;i<=(big?2:1);i++)sp(g,x+i,y+(big?2:1),OL)}
    else if(mood==='j'){if(big)pts(g,[x-1,y+2,x,y+1,x+1,y+1,x+2,y+2],OL);else pts(g,[x-1,y+1,x,y,x+1,y+1],OL)}
    else if(big){rect(g,x,y,2,3,OL);sp(g,x+1,y,'#ffffff')}
    else{sp(g,x,y,OL);sp(g,x,y+1,OL)}
  }
}
/* キャラクター(オリジナル) */
const CH={
  egg(m){const g=G(22,24);ell(g,11,12,7,9,'#fff7e8');shadeE(g,11,12,7,9,'#fff7e8','#ecd6b5');
    ell(g,7,9,1.4,1.4,'#ff9fbe');ell(g,13,6,1.3,1.3,'#7fd0f0');ell(g,14,14,1.6,1.6,'#ffd75e');ell(g,7,16,1.2,1.2,'#9be38f');ell(g,8,6,1.2,.8,'#ffffff');
    if(m==='c')pts(g,[4,12,5,11,6,12,7,11,8,12,9,11,10,12,11,11,12,12,13,11,14,12,15,11,16,12,17,11,18,12],OL);return g},
  baby(m){const g=G(20,16);pts(g,[9,2,10,1,10,2],'#ffb3c9');ell(g,9.5,8.5,7,5.5,'#ffb3c9');shadeE(g,9.5,8.5,7,5.5,'#ffb3c9','#ff8db0');ell(g,6.5,6,1.5,1,'#ffe6ee');
    eyes(g,[7,12],7,m,false);sp(g,5,10,'#ff6f9c');sp(g,14,10,'#ff6f9c');
    if(m==='j')rect(g,9,10,2,2,'#e2384f');else if(m!=='s')rect(g,9,10,2,1,OL);return g},
  child(m){const g=G(26,26);ell(g,8.5,21,2.6,1.6,'#f0a92e');ell(g,16.5,21,2.6,1.6,'#f0a92e');
    ell(g,12.5,14,8.5,7.2,'#ffd95e');shadeE(g,12.5,14,8.5,7.2,'#ffd95e','#f2b53b');ell(g,9,10,1.8,1.2,'#fff4c4');
    rect(g,12,4,1,3,'#3c8f5a');ell(g,10,3.5,2.2,1.2,'#6cc46a');ell(g,15,3.5,2.2,1.2,'#6cc46a');
    eyes(g,[9,15],12,m,true);sp(g,7,16,'#ff8a7a');sp(g,18,16,'#ff8a7a');
    if(m==='j')rect(g,12,17,2,2,'#e2384f');else if(m!=='s')rect(g,12,17,2,1,OL);return g},
  a(m){const g=G(32,30);ell(g,27.5,21,1.8,4.5,'#ffa64d');sp(g,27,17,'#fff1da');sp(g,28,17,'#fff1da');
    tri(g,[4,13,7,3,13,9],'#ffa64d');tri(g,[27,13,24,3,18,9],'#ffa64d');tri(g,[6.5,10.5,7.5,6,10.5,9],'#ff9fb5');tri(g,[24.5,10.5,23.5,6,20.5,9],'#ff9fb5');
    ell(g,15.5,17,11,9.5,'#ffa64d');shadeE(g,15.5,17,11,9.5,'#ffa64d','#e9802f');ell(g,15.5,21.5,6.2,4.4,'#fff1da');ell(g,10,12,2,1.2,'#ffd3a5');
    rect(g,15,8,2,3,'#d9661c');rect(g,12,9,1,2,'#d9661c');rect(g,19,9,1,2,'#d9661c');
    eyes(g,[10,20],14,m,true);rect(g,15,19,2,1,'#ff6f91');sp(g,7,19,'#ff8a7a');sp(g,24,19,'#ff8a7a');
    if(m==='j')rect(g,14,20,4,2,'#e2384f');else pts(g,[14,21,15,20,16,20,17,21],OL);return g},
  b(m){const g=G(34,26);ell(g,10,22,2.8,1.6,'#9277d9');ell(g,24,22,2.8,1.6,'#9277d9');
    rect(g,17,3,1,4,'#6d55b8');ell(g,17.5,3,2,2,'#ffd95e');
    ell(g,17,15,13,8,'#b9a0f2');shadeE(g,17,15,13,8,'#b9a0f2','#9277d9');ell(g,10,12,1.6,1,'#e0d4fc');ell(g,24,19,2,1.2,'#d6c6fa');
    eyes(g,[12,22],13,m,false);if(m!=='s'){sp(g,11,12,OL);sp(g,23,12,OL)}
    if(m==='j')rect(g,16,17,3,2,'#e2384f');else if(m!=='s')pts(g,[15,18,16,17,17,18,18,17,19,18],OL);return g}
};
const CACHE={};
const charSpr=(k,m)=>CACHE[k+m]||(CACHE[k+m]=bake(CH[k](m)));
const NAME={egg:'たまご',baby:'ぽよ',child:'ぴこ',a:'ねこまる',b:'ぶよん'};

/* こもの */
const ONI=(()=>{const g=G(18,16);tri(g,[9,1,1,14,17,14],'#ffffff');pts(g,[7,6,11,8,6,10],'#ecebf2');rect(g,6,10,6,5,'#2e4a3a');return bake(g)})();
const CAKE=(()=>{const g=G(18,16);rect(g,2,6,14,8,'#ffe0a3');rect(g,2,6,14,2,'#fffdf7');rect(g,2,10,14,1,'#fffdf7');sp(g,5,10,'#ff4d5e');sp(g,12,10,'#ff4d5e');ell(g,9,4,2.8,2.6,'#ff4d5e');pts(g,[8,4,10,3],'#ffd0d6');rect(g,8,1,3,1,'#5bbf5f');return bake(g)})();
const POOP=(()=>{const g=G(16,14);ell(g,8,11,6.5,2.5,'#a06a3a');ell(g,8,8,4.8,2.2,'#a06a3a');ell(g,8,5.2,3.2,1.8,'#a06a3a');pts(g,[9,2,8,3,9,3],'#a06a3a');pts(g,[6,7,5,10,7,4],'#c98d55');return bake(g)})();
const SYR=(()=>{const g=G(22,9);rect(g,5,2,10,5,'#d8f1ff');rect(g,5,3,6,3,'#ff7aa8');rect(g,15,4,4,1,'#c9c0c9');rect(g,19,2,1,5,'#c9c0c9');rect(g,1,4,4,1,'#9aa7b0');return bake(g)})();
function heart(c){const g=G(15,14);ell(g,4.5,5,3.4,3.1,c);ell(g,10.5,5,3.4,3.1,c);tri(g,[1.2,6,13.8,6,7.5,13],c);if(c!=='#e6dce3')sp(g,4,4,'#ffffff');return bake(g)}
const HEART=heart('#ff5f96'),HEART0=heart('#e6dce3');
const P={k:OL,w:'#ffffff',y:'#ffd23f',r:'#ff5a6e',b:'#5cc8ff',p:'#ff7fae',o:'#ffa24a',s:'#b8b0b8',g:'#3c8f5a',l:'#a9e27a',n:'#2e4a3a'};
const STAR=fromStr(["..y..","..y..","yywyy","..y..","..y.."],P);
const ICONS={
  food:fromStr(["....k....","...kwk...","..kwwwk..",".kwwwwwk.",".kwwwwwk.","kwwnnnwwk","kwwnnnwwk","kkkkkkkkk"],P),
  light:fromStr(["..kkkkk..",".kyyyyyk.","kywyyyyyk","kywyyyyyk","kyyyyyyyk",".kyyyyyk.","..kkkkk..","..ksssk..","...kkk..."],P),
  play:fromStr(["..kkkkk..",".krrwrrk.","krrrwrrrk","kwwwwwwwk","krrrwrrrk",".krrwrrk.","..kkkkk.."],P),
  med:fromStr(["..kkkkk..","..kbbbk..",".kkkkkkk.",".kwwrwwk.",".kwrrrwk.",".kwwrwwk.",".kwwwwwk.",".kkkkkkk."],P),
  clean:fromStr(["....k....","...kbk...","..kbbbk..",".kbwbbbk.",".kbwbbbk.",".kbbbbbk.","..kbbbk..","...kkk..."],P),
  info:fromStr([".kk...kk.","kppk.kppk","kwppppppk","kpppppppk",".kpppppk.","..kpppk..","...kpk...","....k...."],P),
  disc:fromStr([".kkkkkkk.","koooooook","kooowoook","kooowoook","koooooook","kooowoook",".kkkkkkk.","..kk.....",".kk......"],P),
  call:fromStr(["....k....","...kyk...","..kyyyk..","..kywyk..",".kyywyyk.",".kyyyyyk.","kkkkkkkkk","...krk...","....k...."],P)
};
const MENU=['food','light','play','med','clean','info','disc','call'];
const LABEL={food:'ごはん',light:'でんき',play:'あそぶ',med:'くすり',clean:'そうじ',info:'ようす',disc:'しつけ',call:'よびだし'};

/* ---------- 保存 ---------- */
const KEY='tenorin-c1';
const fresh=t=>({stage:'egg',form:'',born:t,stageAt:t,last:t,hunger:3,happy:3,weight:5,disc:0,poop:0,poopAge:0,nextPoop:45,hT:0,pT:0,sick:0,hz:0,sz:0,fake:false,fz:0,snackHeat:0,shT:0,sleeping:false,light:true,lightOn:0,miss:0,shell:0,sound:true});
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.born)S=fresh(Date.now());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- おと ---------- */
let ac=null;
function audio(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})}
function tone(f,d,at=0,type='square',v=.05){if(!S.sound||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
const SFX={
  press:()=>tone(1900,.035),
  bad:()=>{tone(220,.12);tone(180,.16,.13)},
  call:()=>{for(let i=0;i<3;i++)tone(2200,.08,i*.16)},
  eat:()=>{for(let i=0;i<3;i++){tone(330,.07,i*.6);tone(260,.07,i*.6+.12)}},
  joy:()=>[880,1100,1320,1760].forEach((f,i)=>tone(f,.1,i*.09)),
  clean:()=>{for(let i=0;i<12;i++)tone(500+i*80,.05,i*.12,'triangle',.05)},
  med:()=>{tone(700,.1);tone(500,.15,.5)},
  hatch:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.12,i*.12)),
  win:()=>{tone(1320,.08);tone(1760,.12,.09)},
  lose:()=>tone(300,.18),
  scold:()=>{tone(900,.08);tone(600,.2,.1)}
};

/* ---------- じかんの すすみ(とじていても すすむ) ---------- */
const RATE={baby:{h:25,p:35,poop:[40,70]},child:{h:55,p:70,poop:[80,140]},adult:{h:80,p:100,poop:[110,180]}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let live=false,anim=null;
function grow(st,t){S.stage=st;S.stageAt=t;if(st==='adult')S.form=S.miss<=3?'a':'b';if(live){startAnim('evolve',2200);SFX.hatch()}}
function minuteTick(t){
  if(S.stage==='egg')return;
  const hr=new Date(t).getHours(),night=hr>=21||hr<7;
  if(night&&!S.sleeping){S.sleeping=true;S.lightOn=0;S.fake=false}
  if(!night&&S.sleeping){S.sleeping=false;S.light=true}
  if(S.stage==='baby'&&t-S.stageAt>=HOUR)grow('child',t);
  else if(S.stage==='child'&&t-S.stageAt>=DAY)grow('adult',t);
  if(S.snackHeat>0&&++S.shT>=30){S.shT=0;S.snackHeat--}
  if(S.sleeping){if(S.light&&live&&++S.lightOn===30)S.miss++;return}
  const R=RATE[S.stage==='adult'?'adult':S.stage];
  if(++S.hT>=R.h){S.hT=0;if(S.hunger>0)S.hunger--}
  if(++S.pT>=R.p*(S.sick?.6:1)){S.pT=0;if(S.happy>0)S.happy--}
  if(--S.nextPoop<=0){if(S.poop<4)S.poop++;S.nextPoop=rnd(R.poop[0],R.poop[1])}
  if(S.poop>0){if(++S.poopAge>=120&&!S.sick){S.sick=2;S.poopAge=0}}else S.poopAge=0;
  if(S.hunger===0){S.hz++;if(S.hz===15)S.miss++;if(S.hz>=180&&!S.sick){S.sick=2;S.hz=16}}else S.hz=0;
  if(S.happy===0){if(++S.sz===15)S.miss++}else S.sz=0;
  if(S.fake){if(++S.fz>=15){S.fake=false}}
  else if(S.hunger>0&&S.happy>0&&!S.sick&&S.disc<100&&Math.random()<1/150){S.fake=true;S.fz=0}
}
function catchUp(){
  const now=Date.now();
  if(S.stage==='egg'){if(now-S.born>=60000){S.stage='baby';S.stageAt=S.born+60000;S.last=S.stageAt;S.nextPoop=rnd(40,70);if(live){startAnim('hatch',2200);SFX.hatch()}}else{S.last=now;return}}
  if(now-S.last>14*DAY)S.last=now-14*DAY;
  let n=0;while(S.last+MIN<=now){S.last+=MIN;minuteTick(S.last);n++}
  if(n)save();
}
const needsCall=()=>S.stage!=='egg'&&(S.sleeping?S.light:(S.hunger===0||S.happy===0||S.sick>0||S.fake));

/* ---------- がめん ---------- */
const R=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x*SC,y*SC,w*SC,h*SC)};
const D=(s,x,y,a)=>{if(a!=null)ctx.globalAlpha=a;ctx.drawImage(s.cv,Math.round(x)*SC,Math.round(y)*SC);ctx.globalAlpha=1};
const DC=(s,x,y,w)=>{const cw=Math.max(0,Math.min(s.w,w));if(cw)ctx.drawImage(s.cv,0,0,cw*SC,s.h*SC,x*SC,y*SC,cw*SC,s.h*SC)};
function T(t,x,y,size=6,col=OL,align='center'){ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=`800 ${size*SC}px "Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP",sans-serif`;ctx.fillText(t,x*SC,y*SC)}
function rr(x,y,w,h,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x*SC,y*SC,w*SC,h*SC,r*SC);ctx.fill()}
const GROUND=46;

function drawRoom(){
  const h=new Date().getHours(),night=h>=18||h<5,eve=!night&&h>=16;
  R(0,12,80,36,'#ffeedd');
  for(let y=14;y<40;y+=6)for(let x=(y%12===2?5:2);x<80;x+=6)R(x,y,1,1,'#ffd6bd');
  R(54,15,21,15,'#ffffff');R(55,16,19,13,night?'#2b3a7a':eve?'#ffb27d':'#8fd6ff');
  if(night){R(58,18,1,1,'#fff');R(70,20,1,1,'#fff');R(61,26,1,1,'#fff');R(67,17,3,3,'#ffe9a0');R(68,17,2,1,'#2b3a7a')}
  else{R(57,24,7,2,'#fff');R(59,23,3,1,'#fff');R(66,19,5,2,'#fff');if(!eve)R(70,17,3,3,'#ffe066')}
  R(64,16,1,13,'#ffffff');R(55,22,19,1,'#ffffff');
  R(0,40,80,8,'#eab98b');R(0,40,80,1,'#c98a5e');R(0,44,80,1,'#d9a273');
  for(let x=7;x<80;x+=16){R(x,41,1,3,'#d9a273');R(x+8,45,1,3,'#d9a273')}
}
function drawBars(){
  R(0,0,80,12,'#fff6fa');R(0,48,80,12,'#fff6fa');R(0,11,80,1,'#f6d5e4');R(0,48,80,1,'#f6d5e4');
  const call=needsCall(),bl=Math.floor(performance.now()/400)%2;
  MENU.forEach((k,i)=>{
    const cx=[10,30,50,70][i%4],cy=i<4?6:54,ic=ICONS[k];
    let a=.3;
    if(k==='call'){if(call){a=1;if(bl)rr(cx-8,cy-5,16,10,3,'#ffc2cf')}}
    else if(sel===i&&mode!=='egg'){a=1;rr(cx-8,cy-5,16,10,3,'#ffd3e6')}
    D(ic,cx-ic.w/2,cy-ic.h/2,a);
  });
}
const curKey=()=>S.stage==='adult'?S.form||'a':S.stage;
const curMood=()=>S.sleeping?'s':'n';
const poopPos=[[64,33],[50,33],[64,22],[50,22]];

let px=20,mode='main',sel=null,opt=0,page=0,game=null,beatLast=0,clockT=0;
function startAnim(type,dur,extra){anim=Object.assign({type,t0:performance.now(),dur},extra||{})}
function draw(){
  const now=performance.now(),beat=Math.floor(now/500),bob=beat%2;
  ctx.clearRect(0,0,cv.width,cv.height);
  drawBars();
  if(!S.light&&!['status','reset','sub','clock'].includes(mode)){
    R(0,12,80,36,'#15132a');
    if(S.sleeping&&S.stage!=='egg'){T('Z',58,24+bob,5,'#8f86c9');T('z',64,19-bob,4,'#8f86c9')}
    return;
  }
  drawRoom();
  if(mode==='status')return drawStatus();
  if(mode==='reset')return drawPanel(['たまごから','やりなおす?'],['はい','いいえ']);
  if(mode==='sub')return drawSub();
  if(mode==='clock'){const d=new Date();rr(14,19,52,22,5,'rgba(255,255,255,.92)');T(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),40,30.5,13);if(now-clockT>3000)mode='main';return}
  if(mode==='game')return drawGame(now,bob);

  if(anim){const e=now-anim.t0;
    if(e>=anim.dur){const t=anim.type;anim=null;if(t==='clean')S.poop=0;save()}
    else return drawAnim(e,bob);
  }
  if(S.stage==='egg'){
    const left=60000-(Date.now()-S.born),s=charSpr('egg',left<15000?'c':'n');
    const wob=left<15000?(Math.floor(now/150)%2?1:-1):(beat%6===0?1:0);
    D(s,40-s.w/2+wob,GROUND-s.h);return;
  }
  for(let i=0;i<S.poop;i++){const[x,y]=poopPos[i];D(POOP,x,y);T('~',x+5+bob,y-2,4,'#a06a3a')}
  const s=charSpr(curKey(),S.fake&&bob?'j':curMood());
  const maxX=(S.poop?48:78)-s.w;
  if(beat!==beatLast){beatLast=beat;if(!S.sleeping)px+=rnd(-1,1)*3}
  px=Math.max(2,Math.min(maxX,px));
  D(s,px,GROUND-s.h-(!S.sleeping&&bob?1:0));
  if(S.sleeping){T('Z',px+s.w+3,GROUND-s.h-2+bob,5,'#6d5fb0');T('z',px+s.w+8,GROUND-s.h-7-bob,4,'#6d5fb0')}
  if(S.sick){T('@',px+s.w+2,GROUND-s.h-2,6,'#7a5fd0')}
}
function drawAnim(e,bob){
  const a=anim,k=curKey(),s=charSpr(k,'n'),y0=GROUND-s.h;
  if(a.type==='eat'){
    const st=Math.floor(e/700);D(charSpr(k,Math.floor(e/250)%2?'j':'n'),14,y0);
    if(st<3)DC(a.food,44,GROUND-a.food.h,a.food.w-st*Math.ceil(a.food.w/3));
  }else if(a.type==='no'){D(s,40-s.w/2+(Math.floor(e/120)%2?2:-2),y0);T('×',40+s.w/2+5,y0,7,'#e2384f')}
  else if(a.type==='scold'){D(charSpr(k,'s'),40-s.w/2+(Math.floor(e/150)%2?1:-1),y0);T('!',40+s.w/2+4,y0-2,9,'#ff7a2a')}
  else if(a.type==='joy'){const up=Math.floor(e/250)%2;D(charSpr(k,'j'),40-s.w/2,y0-(up?4:0));D(STAR,14,up?16:22);D(STAR,62,up?22:16)}
  else if(a.type==='clean'){
    const wx=e/a.dur*96-8;D(s,px,y0);
    for(let i=0;i<S.poop;i++){const[x,y]=poopPos[i];if(x+8>wx)D(POOP,x,y)}
    R(wx,12,6,36,'#7fd0ff');R(wx+6,12,2,36,'#c5ecff');for(let y=14;y<48;y+=4)R(wx-1-(y%8?1:0),y,2,2,'#ffffff');
  }else if(a.type==='med'){D(s,14,y0);D(SYR,Math.max(14+s.w,62-e/a.dur*48),y0+s.h/2-4)}
  else if(a.type==='hatch'||a.type==='evolve'){
    if(e<a.dur*.7){if(Math.floor(e/150)%2)R(0,12,80,36,'#ffffff');else D(a.type==='hatch'?charSpr('egg','c'):s,40-s.w/2,y0)}
    else{D(charSpr(k,'j'),40-s.w/2,y0);D(STAR,16,18);D(STAR,60,20)}
  }
}
function drawPanel(lines,opts){
  rr(6,14,68,32,5,'rgba(255,255,255,.94)');
  lines.forEach((l,i)=>T(l,40,20+i*8,6));
  if(opts)opts.forEach((o,i)=>{const x=24+i*32;if(opt===i)rr(x-12,36,24,8,3,'#ffd3e6');T(o,x,40,5.5)});
}
function drawSub(){
  rr(6,14,68,32,5,'rgba(255,255,255,.94)');
  const items=SUB[subKey];
  items.forEach((it,i)=>{const x=24+i*32;if(opt===i){rr(x-14,17,28,26,4,'#ffd3e6');T('▼',x,15.5,3.5,'#ff5f96')}
    if(it.spr)D(it.spr,x-it.spr.w/2,20);T(it.label,x,39,5)});
}
function drawStatus(){
  rr(6,14,68,32,5,'rgba(255,255,255,.95)');
  if(page===0){const s=charSpr(curKey(),'n');D(s,20-s.w/2,32-s.h/2);
    T(NAME[curKey()],52,20,6);T(Math.floor((Date.now()-S.born)/DAY)+'さい',52,29,5.5);T(S.weight+'g',52,37,5.5);}
  else if(page===1||page===2){T(page===1?'おなか':'ごきげん',40,20,6);const v=page===1?S.hunger:S.happy;for(let i=0;i<4;i++)D(i<v?HEART:HEART0,11+i*15,28)}
  else{T('しつけ',40,20,6);rr(12,29,56,8,4,'#efe3ea');if(S.disc)rr(12,29,56*S.disc/100,8,4,'#ffa24a');T(S.disc+'%',40,42.5,4.5)}
  for(let i=0;i<4;i++)rr(31+i*5,44,3,1.5,1,i===page?'#ff5f96':'#e6dce3');
}
function drawGame(now,bob){
  const g=game,s=charSpr(curKey(),g.phase==='show'&&g.win?'j':'n'),y0=GROUND-s.h;
  for(let i=0;i<5;i++)rr(28+i*5,14,3,3,1.5,g.res[i]===1?'#ff5f96':g.res[i]===0?'#9a8f98':'#ffffff');
  if(g.phase==='ask'){D(s,40-s.w/2,y0);if(bob){T('◀',8,30,7,'#ff5f96');T('▶',72,30,7,'#ff5f96')}}
  else if(g.phase==='show'){D(s,g.dir<0?6:74-s.w,y0);T(g.win?'○':'×',40,26,12,g.win?'#ff5f96':'#6a6070');
    if(now-g.t>1100){g.round++;if(g.round>=5){g.phase='end';g.t=now}else g.phase='ask'}}
  else{rr(16,18,48,22,5,'rgba(255,255,255,.94)');T(g.wins+' / 5',40,25,7);T(g.wins>=3?'かち!':'ざんねん',40,34,5.5);
    if(now-g.t>1600){mode='main';if(g.wins>=3){S.happy=Math.min(4,S.happy+1);S.weight=Math.max(5,S.weight-1);startAnim('joy',1600);SFX.joy()}else startAnim('no',1200);save()}}
}

/* ---------- そうさ ---------- */
let subKey='food';
const SUB={food:[{label:'ごはん',spr:ONI,k:'meal'},{label:'おやつ',spr:CAKE,k:'snack'}],light:[{label:'つける',spr:ICONS.light,k:'on'},{label:'けす',spr:fromStr(["..kkkkk..",".kssssk.","kssssssk","kssssssk","kssssssk",".kssssk.","..kkkkk..","..ksssk..","...kkk..."],P),k:'off'}]};
const busy=()=>!!anim;
function doItem(k){
  if(k==='food'||k==='light'){if(k==='food'&&(S.sleeping||!S.light))return SFX.bad();subKey=k;opt=0;mode='sub';return}
  if(k==='info'){mode='status';page=0;return}
  if(S.sleeping||!S.light)return SFX.bad();
  if(k==='play'){game={round:0,wins:0,res:[],phase:'ask',dir:0,win:false,t:0};mode='game'}
  else if(k==='med'){if(S.sick){S.sick--;startAnim('med',1500);SFX.med()}else{startAnim('no',1200);SFX.bad()}}
  else if(k==='clean'){startAnim('clean',1600);SFX.clean()}
  else if(k==='disc'){if(S.fake){S.fake=false;S.disc=Math.min(100,S.disc+25);startAnim('scold',1400);SFX.scold()}else{startAnim('no',1200);SFX.bad()}}
}
function doSub(){
  const k=SUB[subKey][opt].k;mode='main';
  if(k==='on'||k==='off'){S.light=k==='on';if(S.light)S.lightOn=0;return}
  if(k==='meal'){if(S.hunger>=4){startAnim('no',1200);SFX.bad()}else{S.hunger++;S.weight++;startAnim('eat',2400,{food:ONI});SFX.eat()}}
  else{S.happy=Math.min(4,S.happy+1);S.weight+=2;if(++S.snackHeat>=5&&!S.sick){S.sick=1;S.snackHeat=0}startAnim('eat',2400,{food:CAKE});SFX.eat()}
}
function guess(d){const g=game;if(g.phase!=='ask')return;g.dir=Math.random()<.5?-1:1;g.win=g.dir===d;if(g.win)g.wins++;g.res[g.round]=g.win?1:0;g.phase='show';g.t=performance.now();(g.win?SFX.win:SFX.lose)()}
function resetNow(){const k={shell:S.shell,sound:S.sound};S=Object.assign(fresh(Date.now()),k);anim=null;sel=null;mode='main';SFX.hatch()}

function press(b){
  audio();
  if(mode==='game'){if(b==='C'){SFX.press();mode='main';return}SFX.press();return guess(b==='A'?-1:1)}
  if(b!=='C'&&busy())return SFX.bad();
  SFX.press();
  if(mode==='clock'){mode='main';return}
  if(mode==='reset'){if(b==='A')opt=1-opt;else if(b==='B'){if(opt===0)resetNow();else mode='main'}else mode='main';return}
  if(mode==='status'){if(b==='C'){mode='main';return}page++;if(page>3)mode='main';return}
  if(mode==='sub'){if(b==='A')opt=(opt+1)%SUB[subKey].length;else if(b==='B')doSub();else mode='main';return}
  if(S.stage==='egg'){if(b==='B'){mode='clock';clockT=performance.now()}return}
  if(b==='A')sel=sel==null?0:(sel+1)%7;
  else if(b==='B'){if(sel==null){mode='clock';clockT=performance.now()}else doItem(MENU[sel])}
  else sel=null;
}
['A','B','C'].forEach(k=>{const el=$('b'+k);el.addEventListener('click',()=>{press(k);save();draw()})});
addEventListener('keydown',e=>{const k={a:'A',b:'B',c:'C',ArrowLeft:'A',Enter:'B',Escape:'C'}[e.key];if(k){press(k);save();draw()}});
cv.addEventListener('click',e=>{
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
  if(mode==='main'&&S.stage!=='egg'&&(y<12||y>=48)){
    const i=Math.min(3,Math.floor(x/20))+(y>=48?4:0);if(i===7)return;
    if(sel===i)press('B');else{audio();SFX.press();sel=i}save();draw();
  }else if(mode==='status'){press('A');draw()}
});

/* リセット(ながおし) */
let holdT=null;const hole=$('hole');
hole.addEventListener('pointerdown',e=>{e.preventDefault();hole.classList.add('hold');holdT=setTimeout(()=>{hole.classList.remove('hold');audio();SFX.call();mode='reset';opt=1;anim=null;draw()},1500)});
['pointerup','pointerleave','pointercancel'].forEach(t=>hole.addEventListener(t,()=>{clearTimeout(holdT);hole.classList.remove('hold')}));
hole.addEventListener('contextmenu',e=>e.preventDefault());

/* いろ */
const SHELLS=[['#ffe3ec','#ffadc6','#e57fa3','#fff1f6'],['#e6f6ff','#9fd4f2','#5fa9d6','#f1faff'],['#f0fbe0','#b9e08e','#86b85a','#f7fdee'],['#fff5d6','#ffd36e','#e6a93a','#fffaea'],['#f1eaff','#c5b2f0','#9a82d8','#f8f4ff'],['#fbfaf6','#ebe5da','#bfb6a6','#ffffff']];
function applyShell(){const s=SHELLS[S.shell%SHELLS.length],d=$('dev').style;['--hi','--s1','--s2','--fp'].forEach((v,i)=>d.setProperty(v,s[i]))}
$('ring').addEventListener('click',()=>{audio();SFX.press();S.shell=(S.shell+1)%SHELLS.length;applyShell();save()});
const sndBtn=$('snd'),sndLabel=()=>sndBtn.textContent='おと '+(S.sound?'オン':'オフ');
sndBtn.addEventListener('click',()=>{S.sound=!S.sound;audio();sndLabel();SFX.press();save()});

/* ひとこと */
function message(){
  if(mode==='game')return 'A=ひだり B=みぎ どっちを むくかな?';
  if(mode==='sub')return 'Aで えらんで Bで けってい';
  if(mode==='status')return 'Aで つぎ Cで もどる';
  if(mode==='reset')return 'Aで えらんで Bで けってい';
  if(S.stage==='egg')return 'たまごが うごいてる…もうすぐ うまれるよ';
  if(sel!=null)return '「'+LABEL[MENU[sel]]+'」 Bで けってい';
  if(S.sleeping)return S.light?'ねむそう。でんきを けしてあげて':'すやすや…';
  if(!S.light)return 'まっくらだよ。でんきを つけよう';
  if(S.sick)return 'ぐあいが わるそう。くすりを あげよう';
  if(S.hunger===0)return 'おなかが ぺこぺこ!';
  if(S.happy===0)return 'あそんで ほしいみたい';
  if(S.fake)return 'よんでるけど…わがままかも?';
  if(S.poop)return 'うんちを そうじしよう';
  return NAME[curKey()]+'は げんきだよ(Aで メニュー)';
}

/* ---------- ループ ---------- */
let wasCall=false;
function tick(){catchUp();const c=needsCall();if(c&&!wasCall&&document.visibilityState==='visible')SFX.call();wasCall=c;$('msg').textContent=message()}
applyShell();sndLabel();catchUp();save();live=true;wasCall=needsCall();tick();draw();
/* テストから中身をのぞく入口 */
window.__app={state:()=>S,set:o=>{Object.assign(S,o);save()},tick:()=>{tick();draw()},mode:()=>mode,sel:()=>sel,anim:()=>anim};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
setInterval(tick,1000);setInterval(draw,100);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')tick();else save()});
addEventListener('pagehide',save);
}
