// The fishin' itself: cast, dive, reel, chop.
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
let W=540,H=960,LX=0,LW=540,T=0,G=null,shake=0,paused=false;
const NEW=()=>({v:1,money:0,earned:0,up:{line:0,cap:0,barb:0,blade:0,motor:0,drill:0,weight:0,bait:0},areas:['pond'],area:'pond',boats:['jon'],boat:'jon',camp:{},look:{camo:0,hair:0,hat:0,acc:0},wear:[],book:{},loot:{},brags:[],casts:0,chops:0,combo:0,deep:0,booms:0,pelicans:0,ape:0,cans:0,best:0,won:false,set:{music:.7,sound:.8,voice:false,tilt:false,tiltS:1,asked:false,shake:true}});
let S=NEW();
try{const o=JSON.parse(localStorage.getItem('wreckneck')||'null');if(o&&o.v==1){const n=NEW();S={...n,...o,up:{...n.up,...o.up},look:{...n.look,...o.look},set:{...n.set,...o.set}}}}catch(e){}
function save(){try{localStorage.setItem('wreckneck',JSON.stringify(S))}catch(e){}}
function resize(){const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;H=innerHeight<520?680:960;W=H*innerWidth/innerHeight;LW=Math.min(W-16,760);LX=(W-LW)/2;ctx.imageSmoothingQuality='high'}
addEventListener('resize',resize);resize();
const PX=18, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), money=n=>'$'+Math.round(n).toLocaleString('en-US');
const coarse=matchMedia('(pointer:coarse)').matches;

/* ---------- input ---------- */
const ptr={x:270,y:480,down:false,touch:coarse,moved:false},keys={};let drillId=null,tiltX=0;
const toG=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
const drillBtn=()=>({x:W-78,y:H-96,r:58});
cv.addEventListener('pointerdown',e=>{Snd.start();ptr.touch=e.pointerType!='mouse';const[x,y]=toG(e);const b=drillBtn();
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(G&&(G.phase=='dive'||G.phase=='reel')&&ptr.touch&&(tiltOn()||Math.hypot(x-b.x,y-b.y)<b.r+18)){drillId=e.pointerId;G.burst=.3;return}
 ptr.id=e.pointerId;ptr.x=ptr.px=x;ptr.y=ptr.py=y;ptr.down=true;ptr.moved=true;ptr.at=performance.now();if(G&&!ptr.touch&&(G.phase=='dive'||G.phase=='reel'))G.burst=.3;if(G&&G.phase=='ready'&&!spotApe(x,y))doCast();if(G&&G.phase=='fling')swipe(x-6,y,x+6,y);if(!G)campTap(x,y)});
cv.addEventListener('pointermove',e=>{if(e.pointerId===drillId)return;if(ptr.touch&&e.pointerId!==ptr.id)return;const[x,y]=toG(e);if(ptr.down&&G&&G.phase=='fling')swipe(ptr.x,ptr.y,x,y);ptr.x=x;ptr.y=y;ptr.moved=true});
const up=e=>{if(e.pointerId===drillId){drillId=null;return}if(e.type=='pointerup'&&ptr.touch&&ptr.down&&G&&(G.phase=='dive'||G.phase=='reel')&&performance.now()-ptr.at<200)G.burst=.3;ptr.down=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button,input')&&e.key!='Escape'){return}if(e.key==' '&&!keys[' ']&&G&&(G.phase=='dive'||G.phase=='reel'))G.burst=.3;keys[e.key]=true;if((e.key==' '||e.key=='Enter')&&G&&G.phase=='ready'&&!paused){doCast();e.preventDefault()}if((e.key=='p'||e.key=='Escape')&&G&&G.phase!='done')setPause(!paused);if([' ','ArrowUp','ArrowDown'].includes(e.key)&&G)e.preventDefault()});
addEventListener('keyup',e=>keys[e.key]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;ptr.down=false;drillId=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&G.phase!='done')setPause(true)});
// Sideways lean from gravity, so it works flat, upright or in landscape. Zero is however the phone is held when casting.
let lean=0,lean0=0,tiltSeen=false;
addEventListener('deviceorientation',e=>{if(e.gamma==null||e.beta==null)return;tiltSeen=true;const r=Math.PI/180,b=e.beta*r,g=e.gamma*r,o=screen.orientation,a=((o?o.angle:window.orientation||0)+360)%360,flat=Math.cos(b)*Math.sin(g);
 lean=Math.asin(clamp(a==90?Math.sin(b):a==270?-Math.sin(b):a==180?-flat:flat,-1,1))/r;const d=lean-lean0;tiltX=clamp(Math.sign(d)*Math.max(0,Math.abs(d)-1.5)*S.set.tiltS/20,-1,1)});
const tiltOn=()=>S.set.tilt&&tiltSeen&&ptr.touch;

/* ---------- starting a cast ---------- */
const boatP=k=>(BOATS.find(b=>b.id==S.boat).p[k]||0);
function gear(vs){ if(vs)return{line:99,cap:18,barb:3,blade:3,speed:1.7,fuel:100,steer:1.5,bait:.3,bumps:5,cash:1,barn:.1,yee:7,dojo:1,pit:1,loot:1,boat:'jon'};
 const u=S.up,c=k=>S.camp[k]||0;return{line:lineFt(u.line),cap:capOf(u.cap)+boatP('cap'),barb:u.barb,blade:u.blade,speed:1+u.motor*.14+boatP('speed'),fuel:fuelOf(u.drill),dia:u.drill>=8,steer:1+u.weight*.12,bumps:1+u.weight,bait:u.bait*.1,cash:(1+u.blade*.08)*(1+c('shack')*.12)*(1+boatP('cash')),barn:c('barn')*.08,yee:5+c('still')*1.5,dojo:c('dojo'),pit:c('pit'),loot:1+c('outhouse')*.3,boat:S.boat}}
function startTrip(vs){
 const area=vs?AREAS.find(a=>a.id==vs.area):AREAS.find(a=>a.id==S.area),g=gear(vs),lim=Math.min(vs?Math.min(300,area.depth):g.line,area.depth);
 G={phase:'ready',vs,area,g,lim,t:0,cam:-H*.66,hook:{x:W/2,y:-90,vx:0},ents:[],caught:[],slots:0,fuel:g.fuel,bumps:g.bumps,money:0,air:[],bits:[],pops:[],pile:[],cols:Array(17).fill(0),newFish:[],loot:[],combo:0,best:0,yee:0,yeeT:0,gust:0,gustIn:5,say:null,sayT:0,slow:1,trail:[],foam:0,maxd:0,stun:0,chops:0,missed:0};
 seed=vs?vs.seed:Math.random()*1e9|0;genWater();if(!vs&&APE_AREAS.includes(area.id)&&Math.random()<.4)G.ape={x:W*.9};talk(pick(SAY.cast));Snd.under(false);Snd.mood='camp';showPlay()}
let seed=1;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
function genWater(){const a=G.area,n=a.fish.length,end=G.lim*PX+500,den=540/LW/(1+G.g.barn);
 for(let y=300;y<end;y+=(62+R()*52)*den*(1+y/PX/800)){const d=y/PX/a.depth;let c=a.fish.filter((s,i)=>{const q=i/n*.92;return i<n-1&&d>=q-.05&&d<=q+.4});if(!c.length)c=a.fish.slice(0,3);
  let s=c[Math.floor(Math.pow(R(),1-Math.min(.5,G.g.bait*.6))*c.length)];if(s.tough&&R()<.35)s=c[0];addFish(s,y)}
 const king=a.fish[n-1];if(G.lim/a.depth>.9)addFish(king,a.depth*PX*.97);
 if(a.id=='hole'&&!G.vs)BOSSES.forEach(b=>{if(b.depth<G.lim)addFish(b,b.depth*PX)});
 for(let y=700;y<end-300;y+=800+R()*900)G.ents.push({junk:JUNK[R()*JUNK.length|0],x:LX+60+R()*(LW-120),y,r:R()*6,vx:R()*40-20,rad:28});
 for(let y=900+R()*600;y<end-400;y+=(2600+R()*2400)/G.g.loot)G.ents.push({chest:1,x:LX+60+R()*(LW-120),y,r:0,vx:0,rad:34});
 G.props=[];for(let y=700,i=0;y<end;y+=620,i++)G.props.push([rnd(i+a.depth)*7|0,i%2?LX+LW*.86:LX+LW*.12,y])}
function addFish(s,y){const m=s.len*.5+10;G.ents.push({s,x:LX+m+R()*Math.max(1,LW-2*m),y,dir:R()<.5?-1:1,v:(38+R()*70+Math.min(70,G.area.depth*.05))*(s.boss?.6:1),o:R()*9,len:s.len*(.9+R()*.2)})}
function talk(l){if(!G)return;G.say=l;G.sayT=2.2;Snd.say(l)}
function pop(x,y,s,col='#ffe060',size=30){G.pops.push({x,y,s,col,size,t:0})}
function bits(x,y,cols,n=12,sp=300,grav=700){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(.3+Math.random());G.bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,g:grav,r:3+Math.random()*6,col:cols[i%cols.length],t:0,l:.5+Math.random()*.5})}}
function rumble(n){if(S.set.shake)shake=Math.max(shake,n)}

function spotApe(x,y){const a=G.ape;if(!a||a.seen||Math.hypot(x-a.x,y-(sc(0)-95))>90)return false;a.seen=1;S.ape++;const v=G.area.base*20;S.money+=v;S.earned+=v;save();talk('Cousin Ricky was RIGHT!');pop(a.x,sc(0)-215,'SKUNK APE! +'+money(v),'#8aff8a',34);Snd.play('chest');return true}
function doCast(){if(G.phase!='ready')return;lean0=clamp(lean,-25,25);tiltX=0;G.phase='cast';G.t=0;Snd.play('cast');talk(pick(SAY.cast))}
const sc=y=>y-G.cam;
// Tap for a short burst, hold to keep going. A jerry can tops up a dry tank while you're still on the trigger.
const trigger=()=>drillId!=null||keys[' ']||(ptr.down&&!ptr.touch)||G.burst>0;
function drilling(){if(G.stun>0||G.hook.y<=120||!trigger()||(G.phase=='reel'&&G.slots>=G.g.cap))return false;
 if(G.fuel<=0&&!G.vs&&S.cans>0&&!G.canned){G.canned=1;S.cans--;G.fuel=CAN;pop(W/2,H*.3,`JERRY CAN! ${S.cans} left`,'#ffb040',34);Snd.play('chest');save()}
 return G.fuel>0}
function steer(dt){const h=G.hook,mx=330*G.g.steer;let want;
 const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);
 if(kx){want=kx*mx;ptr.moved=false}else if(tiltOn())want=tiltX*mx*1.3;else if(ptr.moved)want=clamp((ptr.x-h.x)*9,-mx,mx);else want=0;
 h.vx+=(want-h.vx)*Math.min(1,dt*12);
 const a=G.area;if(a.gust&&h.y>300){G.gustIn-=dt;if(G.gustIn<=0){G.gustIn=7+Math.random()*4;G.gust=1.7;G.gd=Math.random()<.5?-1:1;pop(W/2,H*.2,a.gust,'#fff',40);Snd.play('thunder');rumble(5)}}
 let push=0;if(G.gust>0){G.gust-=dt;push=(a.wobble?Math.sin(T*7)*300:G.gd*190)/G.g.steer}
 const bs=G.caught.find(c=>c.s&&c.s.boss);if(bs)push+=Math.sin(T*3.1)*190/G.g.steer;
 h.x=clamp(h.x+(h.vx+push)*dt,LX+16,LX+LW-16)}
function hit(e,r=13){const h=G.hook;if(e.s){const q=RATIO[e.s.shape];return Math.pow((h.x-e.x)/(e.len*.44+r),2)+Math.pow((h.y-e.y)/(e.len*q*.85+r),2)<1}return Math.hypot(h.x-e.x,h.y-e.y)<e.rad+r}
function takeChest(e){e.gone=1;const left=TREASURE.filter(t=>!S.loot[t.id]&&!G.loot.includes(t)),cash=Math.round(G.area.base*(6+Math.random()*8));G.money+=G.vs?0:cash;
 if(left.length&&!G.vs&&Math.random()<.75){const t=pick(left);G.loot.push(t);pop(G.hook.x,sc(e.y)-40,t.name+'!','#ffe060',24)}else pop(G.hook.x,sc(e.y)-40,'+'+money(cash),'#ffe060',30);Snd.play('chest');bits(e.x,e.y,['#ffe060','#fff'],14)}
function grab(e){const s=e.s;G.caught.push({s,junk:e.junk,lb:s?s.len*(.05+.0009*s.len)*(e.len/s.len)**3:0,a:Math.random()*TAU,o:Math.random()*9});G.slots++;e.gone=1;Snd.play('hook',Math.min(16,G.caught.length));bits(e.x,e.y,['#fff','#bfe8f0'],6,160,-60)}
function startReel(line){if(G.phase!='dive')return;G.phase='reel';G.t=0;G.gust=0;talk(line);if(G.lim-G.hook.y/PX<3)0}

function update(dt){ T+=dt;shake=Math.max(0,shake-dt*30);if(!G||paused)return;
 G.t+=dt;G.sayT-=dt;G.soot=Math.max(0,(G.soot||0)-dt);const h=G.hook,g=G.g;
 for(const p of G.pops)p.t+=dt;G.pops=G.pops.filter(p=>p.t<1.1);
 for(const b of G.bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=b.g*dt}G.bits=G.bits.filter(b=>b.t<b.l);
 if(G.phase=='ready'){h.x=W/2+84;h.y=-120;if(ptr.touch&&!coarse)0}
 if(G.phase=='cast'){const k=Math.min(1,G.t/.75);h.x=W/2+84*(1-k);h.y=-190-Math.sin(k*Math.PI)*130+k*200;if(k>=1){G.phase='dive';G.t=0;h.y=10;h.x=W/2;ptr.moved=!ptr.touch&&ptr.moved;Snd.play('splash');Snd.under(true);Snd.mood='deep';bits(h.x,0,['#fff','#cfeef4'],22,380)}}
 if(G.phase=='dive'||G.phase=='reel'){
  steer(dt);G.stun-=dt;const dr=G.dr=drilling();G.burst=Math.max(0,(G.burst||0)-dt);if(dr)G.fuel=Math.max(0,G.fuel-BURN*(G.phase=='reel'?1.6:1)*dt);
  for(const e of G.ents){if(e.s){e.x+=e.dir*e.v*dt;const m=e.len*.5;if(e.x<LX+m){e.x=LX+m;e.dir=1}if(e.x>LX+LW-m){e.x=LX+LW-m;e.dir=-1}}else{e.x+=e.vx*dt;e.r+=dt*.4*(e.junk?1:0);if(e.x<LX+30||e.x>LX+LW-30)e.vx*=-1}}
  const near=G.ents.filter(e=>!e.gone&&Math.abs(e.y-h.y)<230&&hit(e));
  if(G.phase=='dive'){
   h.y+=370*(1+(g.speed-1)*.5)*(dr?1.35:1)*(G.stun>0?.3:1)*dt*Math.min(1,.4+G.t);G.maxd=Math.max(G.maxd,h.y/PX);
   for(const e of near){if(e.chest){takeChest(e);continue}
    if(e.cool>T)continue;
    if(dr){if(e.s&&e.s.boss){startReel('Whoa now!');continue}e.gone=1;const v=e.s?e.s.v*(g.dia?.2:.1):1;G.money+=v;pop(e.x,sc(e.y),'CHUM +'+money(Math.max(1,v)),'#ffb0a0',20);bits(e.x,e.y,['#e0503a','#ffc0a0','#fff'],14);Snd.play('chop');rumble(4);continue}
    if(e.junk){e.gone=1;G.stun=.55;G.lim=Math.max(h.y/PX+2,G.lim-8);pop(e.x,sc(e.y),'SNAG! -8 ft','#ff9a80',26);Snd.play('bump');rumble(7);continue}
    if(G.bumps>0&&!e.s.boss){G.bumps--;e.cool=T+1.5;e.dir=e.x<h.x?-1:1;e.v=420;pop(h.x,sc(h.y)-50,'BUMP! '+(G.bumps?G.bumps+' left':'last one!'),'#8ae0ff',26);Snd.play('bump');rumble(4);break}
    bite(e);startReel(e.s.tough>g.barb?pick(SAY.bite):e.s.boss?e.s.line:pick(SAY.hook));break}
   if(G.phase=='dive'&&h.y>=G.lim*PX){startReel(pick(SAY.bottom))}
  }else{
   const full=G.slots>=g.cap;if(full&&!G.wasFull){G.wasFull=1;talk(pick(SAY.full))}
   h.y-=(full?Math.max(900,560*g.speed):340*(.55+g.speed*.45))*Math.min(1,.15+G.t*1.1)*(dr?0:1)*dt;
   if(dr&&!G.held){G.held=1;pop(W/2,H*.4,"HOLDIN' THE LINE!",'#ffb040',34)}if(!dr)G.held=0;
   if(!full)for(const e of near){if(e.chest){takeChest(e);continue}if(e.cool>T)continue;if(dr&&e.s&&e.s.tough>g.barb){e.gone=1;bits(e.x,e.y,['#e0503a','#fff'],12);Snd.play('chop');continue}if(G.slots>=g.cap)break;if(e.junk){grab(e);continue}bite(e)}
   if(h.y<=0)startFling();
  }
  G.cam+=((G.phase=='dive'?h.y-H*.22:Math.max(-H*.66,h.y-H*.66))-G.cam)*Math.min(1,dt*(G.phase=='dive'?6:4.5));
 }
 if(G.phase=='fling')flingTick(dt)}
function bite(e){if(e.s.tough>G.g.barb){e.cool=T+1.2;const lost=Math.min(3,G.caught.length);G.caught.splice(-lost,lost);G.slots=G.caught.length;Snd.play('bite');rumble(12);pop(G.hook.x,sc(G.hook.y)-50,lost?`CHOMP! LOST ${lost}`:'CHOMP!','#ff7050',38);pop(G.hook.x,sc(G.hook.y)-14,`needs hook ${'★'.repeat(e.s.tough)}`,'#fff',20);if(G.phase=='reel')talk(pick(SAY.bite));bits(e.x,e.y,['#fff','#e05040'],14)}else{grab(e);if(e.s.boss){talk(e.s.line);rumble(14)}}}

/* ---------- the chop ---------- */
function startFling(){G.phase='fling';G.t=0;G.cam=-(H-120);Snd.under(false);Snd.mood='chop';Snd.play('splash');G.pops=[];G.bits=[];
 const q=G.caught.slice().sort(()=>Math.random()-.5).sort((a,b)=>((a.s&&a.s.boss)||0)-((b.s&&b.s.boss)||0));G.waves=[];let n=0;
 while(q.length){const s=q[0].s;const k=s&&s.boss?1:Math.min(q.length,3+(Math.random()*4|0));const w=q.splice(0,k);n++;
  if(n>1&&Math.random()<Math.min(.75,.3+n*.05))w.push({bad:pick(['dyn','rocket','dyn','beer'])});G.waves.push(w)}
 G.waveIn=.5;if(!G.waves.length){finish();return}talk(pick(SAY.toss));Snd.play('yee')}
function launch(o,late){const big=o.s?o.s.len:60,g=880*(1-G.g.pit*.07),hgt=H*(.46+Math.random()*.36),m=Math.min(LW*.4,90+big*.2);
 const x=LX+m+Math.random()*(LW-2*m),vy=-Math.sqrt(2*g*hgt);G.air.push({...o,x,y:H-90,vx:(W/2-x)*(.15+Math.random()*.35)+(Math.random()-.5)*60,vy,g,r:Math.random()*6,vr:(Math.random()-.5)*(o.s&&o.s.boss?1:5),hp:o.s?o.s.hp:1,max:o.s?o.s.hp:1,cool:0,dl:late})}
function flingTick(dt){
 G.foam=Math.max(0,G.foam-dt);if(G.yeeT>0){G.yeeT-=dt;G.yee=Math.max(0,G.yeeT/G.g.yee)}
 const d=dt*(G.yeeT>0?.6:1);
 if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)endCombo()}
 G.waveIn-=d;const left=G.air.filter(a=>!a.food).length;
 if(G.waves.length&&(G.waveIn<=0||left==0&&G.waveIn<1.6)){G.waves.shift().forEach((o,i)=>launch(o,i*.11));G.waveIn=2.5;Snd.play('splash')}
 if(G.area.pelican&&!G.bird&&Math.random()<dt*.16&&left){const s=Math.random()<.5?-1:1;G.bird={x:s>0?-60:W+60,y:H*(.2+Math.random()*.25),s,got:null};Snd.play('bird')}
 const b=G.bird;if(b){b.x+=b.s*250*d;b.y+=Math.sin(T*4)*30*d;if(!b.got){const f=G.air.find(a=>a.s&&!a.s.boss&&!a.food&&Math.hypot(a.x-b.x,a.y-b.y)<70);if(f){b.got=f;G.air.splice(G.air.indexOf(f),1);pop(b.x,b.y,'THIEF!','#ff9a80',28);Snd.play('bird')}}if(b.x<-90||b.x>W+90)G.bird=null}
 for(const a of G.air){if(a.dl>0){a.dl-=d;continue}a.x+=a.vx*d;a.vy+=a.g*d;a.y+=a.vy*d;a.r+=a.vr*d;
  if(a.food){a.t+=d;const k=a.t/.75;if(k>=1){a.gone=1;addPile(a.food,a.fx)}}
  else{if(a.x<LX+20)a.vx=Math.abs(a.vx);if(a.x>LX+LW-20)a.vx=-Math.abs(a.vx);
   if(a.vy>0&&a.y>H-70){a.gone=1;if(a.half)continue;if(a.s||a.junk){bits(a.x,-20,['#fff','#cfeef4'],12,260);if(a.s){G.missed++;Snd.play('miss');pop(a.x,H-150,a.s.boss?'GOT AWAY!':'MISSED','#cfd8e0',22);if(Math.random()<.3)talk(pick(SAY.miss))}}}}}
 G.air=G.air.filter(a=>!a.gone);G.trail=G.trail.filter(p=>T-p.t<.14);
 if(!G.waves.length&&!G.air.length&&!G.bird){G.end=(G.end||0)+dt;if(G.end>.7)finish()}else G.end=0}
function addPile(f,x){const n=G.cols.length;let best=0,bs=1e9;for(let i=0;i<n;i++){const v=G.cols[i]+Math.abs(i-(n-1)/2)*1.05+Math.random()*1.4;if(v<bs){bs=v;best=i}}
 G.pile.push({f,x:(best-(n-1)/2)*19+Math.random()*8-4,y:-G.cols[best]*13,r:(Math.random()-.5)*.9});G.cols[best]++;Snd.play('fry')}
const pileAt=()=>[W/2+(W<620?70:120),H-120+DECK[G.g.boat]];
function plate(f,x,y){const[px,py]=pileAt(),tt=.75,g=1500;G.air.push({food:f,x,y,t:0,r:0,vr:9,g,vx:(px-x)/tt,vy:(py-30-y-.5*g*tt*tt)/tt,dl:0})}
function earn(v,x,y,col){v*=G.g.cash*(G.yeeT>0?2:1);G.money+=v;pop(x,y,'+'+money(Math.max(1,v)),col||'#ffe060',Math.min(44,22+Math.log10(1+v)*5))}
function endCombo(){const n=G.combo;G.comboT=0;if(n>=3){const bon=G.comboV*.1*n;G.money+=bon;pop(W/2,H*.3,`${n}x COMBO! +${money(bon)}`,'#7af0ff',46);Snd.play('combo',n);if(n>=4)talk(pick(SAY.combo))}G.best=Math.max(G.best,n);G.combo=0;G.comboV=0}
function chop(a,ang,pay=1,food){
 const s=a.s;if(s&&a.hp>chopOf(G.g.blade)&&pay==1){a.hp-=chopOf(G.g.blade);a.cool=T+.15;a.vy=Math.min(a.vy,-430-Math.random()*120);a.vr=(Math.random()-.5)*5;a.vx+=(Math.random()-.5)*160;const v=s.v*.06;earn(v,a.x,a.y-30,'#fff');bits(a.x,a.y+G.cam,['#e0503a','#ffb0a0','#fff'],10);star(a.x,a.y,s.boss?70:40);Snd.play('chop',4);rumble(s.boss?8:4);plate(pick(FOOD),a.x,a.y);if(s.boss&&Math.random()<.12)G.air.push({bad:'dyn',x:a.x,y:a.y,vx:(Math.random()-.5)*400,vy:-500,g:880,r:0,vr:4,hp:1,cool:T+.5,dl:0});return}
 a.gone=1;G.combo++;G.comboT=.42+G.g.dojo*.09;
 if(!s){pop(a.x,a.y,'CLANK +$1','#cfd8e0',22);G.money+=1;Snd.play('bump');bits(a.x,a.y+G.cam,['#ffe060','#fff'],10);plate('scrap',a.x,a.y);return}
 const v=s.v*pay;G.comboV=(G.comboV||0)+v*G.g.cash;earn(v,a.x,a.y-20);G.chops++;Snd.play('chop',Math.min(8,G.combo));star(a.x,a.y,24+s.len*.25);bits(a.x,a.y+G.cam,['#e0503a','#ff9a80',s.c1,s.c2],16,360);if(s.len>130)rumble(5);
 for(const k of[-1,1])G.air.push({s,half:k,cut:ang-a.r,x:a.x,y:a.y,vx:a.vx+Math.cos(ang+Math.PI/2)*k*130,vy:a.vy*.3-140+Math.sin(ang+Math.PI/2)*k*130,g:1000,r:a.r,vr:k*4,dl:0,cool:1e9});
 const n=s.boss?16:s.len>190?4:s.len>130?2:1;for(let i=0;i<n;i++)plate(food||FOOD[(s.i+i)%FOOD.length],a.x+(Math.random()-.5)*50,a.y);
 const lb=a.lb*1;if(!G.vs){if(!S.book[s.id]){S.book[s.id]={n:0,lb:0};G.newFish.push(s);pop(a.x,a.y-56,'NEW! '+s.name,'#8aff8a',24)}const q=S.book[s.id];q.n++;q.lb=Math.max(q.lb,lb)}
 if(s.boss){pop(W/2,H*.4,s.name+' FRIED!','#ffe060',50);rumble(20);Snd.play('yee')}
 if(G.yeeT<=0){G.yee+=.075;if(G.yee>=1){G.yee=1;G.yeeT=G.g.yee;pop(W/2,H*.42,'HOLD MY BEER!','#ffcf30',58);pop(W/2,H*.49,'double cash, slow motion','#fff',24);Snd.play('yee');rumble(8)}}}
function star(x,y,r){G.bits.push({x,y:y+G.cam,vx:0,vy:0,g:0,star:r,col:'#fff',t:0,l:.16,r:Math.random()*3})}
function swipe(x0,y0,x1,y1){G.trail.push({x:x1,y:y1,t:T});if(Math.hypot(x1-x0,y1-y0)>70&&!(G.sw>T)){G.sw=T+.16;Snd.play('swipe')}
 const ang=Math.atan2(y1-y0,x1-x0),wide=8+G.g.dojo*7+G.g.blade*1.5;
 const dist=(px,py)=>{const dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1,k=clamp(((px-x0)*dx+(py-y0)*dy)/l,0,1);return Math.hypot(px-x0-dx*k,py-y0-dy*k)};
 const b=G.bird;if(b&&dist(b.x,b.y)<46){G.bird=null;S.pelicans+=G.vs?0:1;bits(b.x,b.y+G.cam,['#fff','#e8e8e0'],20,260,120);pop(b.x,b.y,'SHOO!','#fff',34);Snd.play('bird');if(b.got)G.air.push({...b.got,x:b.x,y:b.y,vx:0,vy:-420})}
 for(const a of G.air.slice()){if(a.gone||a.food||a.half||a.dl>0||a.cool>T)continue;const r=a.s?Math.max(24,a.len||a.s.len*.36):34;if(dist(a.x,a.y)>r+wide)continue;if(a.bad)kaboom(a);else chop(a,ang)}}
function kaboom(a){a.gone=1;if(a.bad=='beer'){G.foam=2.2;pop(a.x,a.y,'SPRAYED!','#ffe8a0',40);Snd.play('splash');bits(a.x,a.y+G.cam,['#fff8dc','#f0c850'],40,520);return}
 Snd.play('boom');rumble(26);const near=G.air.filter(f=>f!=a&&!f.gone&&!f.food&&!f.half&&!f.bad&&!(f.dl>0)&&!(f.s&&f.s.boss));
 bits(a.x,a.y+G.cam,a.bad=='rocket'?['#ff5a8a','#5ad0ff','#ffe060','#7aff8a']:['#ffb030','#ff5a20','#ffe890','#4a4038'],70,720,300);
 if(a.bad=='rocket'){pop(a.x,a.y,'FREEDOM!','#7ad0ff',54);near.forEach(f=>{f.hp=1;chop(f,Math.random()*3,1.0001)})}
 else{if(!G.vs)S.booms++;G.soot=3;G.combo=0;G.comboT=0;pop(a.x,a.y,'KABOOM!','#ff8a30',60);talk(pick(SAY.boom));near.forEach(f=>{chop(f,Math.random()*3,.3,'char')});G.combo=0;G.comboT=0}}
function finish(){if(G.phase=='done')return;if(G.comboT>0)endCombo();G.phase='done';Snd.mood='camp';Snd.under(false);
 if(!G.caught.length)talk(pick(SAY.skunk));G.money=Math.round(G.money);
 if(!G.vs){S.money+=G.money;S.earned+=G.money;S.casts++;S.chops+=G.chops;S.combo=Math.max(S.combo,G.best);S.deep=Math.max(S.deep,Math.round(G.maxd));S.best=Math.max(S.best,G.money);G.loot.forEach(t=>S.loot[t.id]=1);save()}
 Snd.play('cash');showResults()}

/* ---------- drawing ---------- */
function bubbaOn(x,y,z,pose,soot){drawBubba(ctx,x,y,z,T,pose,S.look,{soot})}
function bubble(x,y,s){ctx.font='900 21px "Arial Black",Impact,sans-serif';const w=Math.min(ctx.measureText(s).width+34,W-20);x=clamp(x,w/2+10,W-w/2-10);P(ctx,'#fffdf0',box(x-w/2,y-24,w,48,16),4);P(ctx,'#fffdf0',poly(x-10,y+22,x+12,y+22,x-2,y+40),0);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-10,y+24);ctx.lineTo(x-2,y+40);ctx.lineTo(x+12,y+24);ctx.stroke();ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y+1,w-20)}
function boatScene(y0,pose){const z=Math.min(1,W/430),rock=Math.sin(T*1.6)*.025+(pose=='slash'?Math.sin(T*8)*.02:0),id=G?G.g.boat:S.boat,bx=W/2;
 ctx.save();ctx.translate(bx,y0+Math.sin(T*1.6)*4);ctx.rotate(rock);drawBoat(ctx,id,0,0,z,T,false);const zz=z*.86;bubbaOn(id=='truck'||id=='bass'?-46*z:id=='airboat'?-10:-30*z,DECK[id]*z,zz,pose,G&&G.soot>0);
 if(G&&G.pile.length){const px=(W<620?70:120);for(const p of G.pile.slice(-220))drawFood(ctx,p.f,px+p.x*z,DECK[id]*z-8+p.y*z,p.r,.85*z)}
 drawBoat(ctx,id,0,0,z,T,true);ctx.restore()}
function render(){const k=cv.height/H;ctx.setTransform(k,0,0,k,0,0);ctx.lineJoin='round';
 if(!G){drawCamp();return}
 ctx.save();if(shake>0){ctx.translate(W/2+(Math.random()-.5)*shake,H/2+(Math.random()-.5)*shake);ctx.scale(1.03,1.03);ctx.translate(-W/2,-H/2)}
 const y0=-G.cam,a=G.area,h=G.hook,depth=Math.max(0,G.cam/PX/a.depth);
 if(y0>-60)drawSky(ctx,a,W,y0,T);
 if(G.ape&&y0>-60){const p=G.ape;if(p.seen){p.x+=(p.x<W/2?-1:1)*2.2}drawFish(ctx,APE,p.x+Math.sin(T*.7)*8,y0-95,p.seen?T*2:T*.5)}
 // water
 if(y0<H){const top=Math.max(0,y0),mix=(d)=>{const p=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16)),A=p(a.water[0]),B=p(a.water[1]),q=clamp(d,0,1);return`rgb(${A.map((v,i)=>v+(B[i]-v)*q|0)})`};
  const g=ctx.createLinearGradient(0,top,0,H);g.addColorStop(0,mix(depth*1.15));g.addColorStop(1,mix((depth+H/PX/a.depth)*1.15));
  if(G.phase=='ready'||G.phase=='cast'||G.phase=='fling'||G.phase=='done')boatScene(y0,G.phase=='ready'?'reel':G.phase=='cast'?'cast':G.phase=='done'?'cheer':ptr.down?'slash':'cheer');
  else if(y0>-200)boatScene(y0,'reel');
  waves(ctx,W,y0+2,T+1,shade(a.water[0],1.25),5);ctx.fillStyle=g;ctx.fillRect(0,y0+12,W,H-y0);
  if(G.phase!='fling'&&G.phase!='done')under(y0,a,depth)}
 if(G.phase!='fling'&&G.phase!='done'){
  if(G.phase=='cast'||G.phase=='dive'||G.phase=='reel'){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;ctx.beginPath();const rx=W/2+50,ry=Math.max(-20,y0-190);ctx.moveTo(G.phase=='cast'||y0>-200?rx:h.x*.7+rx*.3,ry);ctx.quadraticCurveTo(h.x,ry+(sc(h.y)-ry)*.4,h.x,sc(h.y)-26);ctx.stroke()}
  G.caught.forEach((c,i)=>{const ring=1+Math.floor(i/7),an=c.a+Math.sin(T*3+c.o)*.2,rr=16+ring*13,x=h.x+Math.cos(an)*rr,y=sc(h.y)+26+Math.abs(Math.sin(an))*rr*1.2+ring*7;if(c.s)drawFish(ctx,c.s,x,y,T+c.o,{len:Math.min(c.s.len,c.s.boss?230:92),rot:-Math.PI/2+Math.sin(T*8+c.o)*.25+(Math.cos(an)*.6),mad:1});else drawJunk(ctx,c.junk,x,y,an,.8)});
  drawLure(ctx,h.x+(G.dr?Math.sin(T*70)*2:0),sc(h.y),T,G.dr&&G.phase!='cast'&&(G.g.dia?2:1),clamp(-h.vx/900,-.5,.5))}
 drawBits();
 if(G.phase=='fling'||G.phase=='done')drawAir();
 ctx.restore();hud()}
function under(y0,a,depth){
 for(const[k,x,y]of G.props){const sy=sc(y);if(sy>-120&&sy<H+120)deepProp(ctx,k,x,sy,LW/560,T)}
 // light rays, specks
 const lit=clamp(1-depth*2.2,0,1);if(lit>0){ctx.save();ctx.globalAlpha=.13*lit;ctx.fillStyle='#fffbd0';for(let i=0;i<7;i++){const x=W*(i/6)+Math.sin(T*.3+i)*40;ctx.beginPath();ctx.moveTo(x,Math.max(y0+12,0));ctx.lineTo(x+46,Math.max(y0+12,0));ctx.lineTo(x-70,H);ctx.lineTo(x-190,H);ctx.fill()}ctx.restore()}
 ctx.fillStyle='rgba(255,255,230,.2)';for(let i=0;i<46;i++){const y=((rnd(i)*H*2-G.cam*(.6+rnd(i+5)*.4)+T*8)%H+H)%H;if(y>y0+14)ctx.fillRect((rnd(i+50)*W+Math.sin(T+i)*12),y,2.5+rnd(i)*3,2.5+rnd(i)*3)}
 // banks either side
 ctx.fillStyle=a.bank;ctx.strokeStyle=INK;ctx.lineWidth=5;for(const s of[-1,1]){ctx.beginPath();const ed=s<0?LX-8:LX+LW+8;ctx.moveTo(s<0?-20:W+20,Math.max(y0+6,-20));const st=Math.floor(G.cam/60)*60;for(let y=st-60;y<G.cam+H+120;y+=60)if(y>-10)ctx.lineTo(ed-s*(rnd(y/60+s*50)*22-6),sc(y));ctx.lineTo(s<0?-20:W+20,H+20);ctx.closePath();ctx.fill();ctx.stroke();
  if(LX>40)for(let y=Math.floor(G.cam/170)*170;y<G.cam+H+170;y+=170){if(y<60)continue;const q=rnd(y+s),x=s<0?LX*(.1+q*.75):LX+LW+LX*(.15+q*.75);ctx.fillStyle=shade(a.bank,.72);ctx.beginPath();ctx.ellipse(x,sc(y),30+q*36,18+q*16,q,0,TAU);ctx.fill();ctx.fillStyle=shade(a.bank,1.2);ctx.beginPath();ctx.ellipse(x-8,sc(y)-6,14+q*14,6,q,0,TAU);ctx.fill();ctx.fillStyle=a.bank}}
 if(a.id=='pond'||a.id=='glades')for(let i=0;i<W/90;i++){const x=i*90+30+rnd(i)*40;if(Math.abs(x-W/2)>150&&Math.abs(x-W/2)<LW/2-30&&y0>-20)P(ctx,'#5a9a3a',ell(x,y0+8+Math.sin(T*2+i)*3,30,8),3)}
 const draw=e=>{const y=sc(e.y);if(e.gone||y<-160||y>H+160)return;if(e.s){drawFish(ctx,e.s,e.x,y,T+e.o,{len:e.len,dir:e.dir});if(e.s.tough>G.g.barb){const q=1+Math.sin(T*8)*.12;ctx.save();ctx.translate(e.x,y-e.len*RATIO[e.s.shape]-24);ctx.scale(q,q);P(ctx,'#ff4a30',poly(0,-15,16,12,-16,12),3.4);txt(ctx,'!',0,3,19,'#fff','center',0);ctx.restore()}}
  else if(e.chest){ctx.fillStyle=`rgba(255,230,120,${.25+.15*Math.sin(T*5)})`;ctx.beginPath();ctx.arc(e.x,y,52,0,TAU);ctx.fill();drawJunk(ctx,'chest',e.x,y,Math.sin(T*2)*.1)}else drawJunk(ctx,e.junk,e.x,y,e.r)};
 const dk=a.dark?clamp((G.hook.y/PX/a.depth-a.dark)/.15,0,.9):0,glow=e=>e.chest||e.s&&(e.s.fl.includes('g')||e.s.boss);
 G.ents.forEach(e=>{if(!(dk&&glow(e)))draw(e)});
 if(dk){const x=G.hook.x,y=sc(G.hook.y),g=ctx.createRadialGradient(x,y,70,x,y,360);g.addColorStop(0,'rgba(2,6,14,0)');g.addColorStop(1,`rgba(2,6,14,${dk})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);G.ents.forEach(e=>{if(glow(e))draw(e)})}
 // depth marks
 for(let ft=Math.max(25,Math.floor(G.cam/PX/25)*25);ft<(G.cam+H)/PX;ft+=25){ctx.globalAlpha=.55;txt(ctx,ft+' ft',LX+12,sc(ft*PX),17,'#fff','left',4);ctx.globalAlpha=1}
 const ly=sc(G.lim*PX);if(ly<H){ctx.setLineDash([16,12]);ctx.strokeStyle='#ffe060';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(LX,ly);ctx.lineTo(LX+LW,ly);ctx.stroke();ctx.setLineDash([]);txt(ctx,G.lim>=a.depth?'BOTTOM OF THE HOLE':'END OF YER STRING',W/2,ly+26,26,'#ffe060')}}
function drawBits(){for(const b of G.bits){const y=b.y-G.cam;ctx.globalAlpha=1-b.t/b.l;if(b.star){P(ctx,'#fff',c=>{for(let i=0;i<16;i++){const q=i/16*TAU+b.r,r=b.star*(i%2?.45:1.25);c.lineTo(b.x+Math.cos(q)*r,y+Math.sin(q)*r)}c.closePath()},5)}else{ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,y,b.r,0,TAU);ctx.fill();if(b.r>6){ctx.lineWidth=2;ctx.strokeStyle=INK;ctx.stroke()}}}ctx.globalAlpha=1}
function drawAir(){const f=2;
 if(G.bird){const b=G.bird,w=Math.sin(T*9);ctx.save();ctx.translate(b.x,b.y);ctx.scale(b.s,1);ctx.lineCap='round';if(b.got)drawFish(ctx,b.got.s,34,34,T,{len:70,mad:1,rot:1.2});P(ctx,'#f4f0e8',ell(0,0,40,22));P(ctx,'#d8d0c0',poly(-20,-4,18,-6,-10,-46*w-10));P(ctx,'#f4f0e8',ell(36,-16,15,13));P(ctx,'#f0a030',c=>{c.moveTo(48,-20);c.lineTo(86,-10);c.quadraticCurveTo(66,16,46,-8);c.closePath()});ctx.fillStyle=INK;ctx.beginPath();ctx.arc(39,-19,3,0,TAU);ctx.fill();ctx.restore()}
 for(const a of G.air){if(a.dl>0)continue;
  if(a.food)drawFood(ctx,a.food,a.x,a.y,a.r,1.25);
  else if(a.half){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.r+a.cut);ctx.beginPath();ctx.rect(-400,a.half>0?0:-400,800,400);ctx.clip();ctx.rotate(-a.cut);drawFish(ctx,a.s,0,0,T,{mad:1});ctx.restore();}
  else if(a.bad)drawJunk(ctx,a.bad,a.x,a.y,a.r,1.35);
  else if(a.s){drawFish(ctx,a.s,a.x,a.y,T,{rot:a.r,mad:1});if(a.max>1&&a.hp>0){const w=a.s.boss?170:54,y=a.y-a.s.len*.4-14;P(ctx,'#3a1a14',box(a.x-w/2,y,w,11,5),3);P(ctx,'#ff5a3a',box(a.x-w/2,y,w*a.hp/a.max,11,5),0)}}
  else drawJunk(ctx,a.junk,a.x,a.y,a.r,1.2)}
 const t=G.trail;if(t.length>1){for(const[w,c]of[[22,INK],[15,G.yeeT>0?'#ffcf30':'#fff'],[5,'#bfe8ff']]){ctx.strokeStyle=c;ctx.lineCap='round';for(let i=1;i<t.length;i++){ctx.lineWidth=w*i/t.length;ctx.beginPath();ctx.moveTo(t[i-1].x,t[i-1].y);ctx.lineTo(t[i].x,t[i].y);ctx.stroke()}}}
 if(G.foam>0){ctx.globalAlpha=Math.min(1,G.foam);for(let i=0;i<34;i++){const x=rnd(i)*W,y=rnd(i+70)*H+(2.2-G.foam)*60,r=26+rnd(i+20)*50;ctx.fillStyle=i%3?'rgba(255,250,230,.8)':'rgba(240,200,90,.55)';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}ctx.globalAlpha=1}
}
function bar(x,y,w,h,v,col,label){P(ctx,'#2a1c12',box(x,y,w,h,h/2),4);if(v>0)P(ctx,col,box(x+2,y+2,Math.max(h-4,(w-4)*clamp(v,0,1)),h-4,(h-4)/2),0);txt(ctx,label,x+w/2,y+h/2,h*.62,'#fff','center',4)}
function hud(){const p=G.phase,x0=Math.max(14,LX),w=Math.min(LW,W-28),top=14;
 if(p=='dive'||p=='reel'){const n=Math.max(0,Math.round(G.hook.y/PX));txt(ctx,n+' ft',W/2,top+26,48);
  bar(x0,top+58,w*.47,24,G.slots/G.g.cap,G.slots>=G.g.cap?'#ff6a3a':'#6ac04a',`STRINGER ${G.slots}/${G.g.cap}`);bar(x0+w*.53,top+58,w*.47,24,G.fuel/G.g.fuel,G.fuel<15?'#ff4a30':'#f0a020',`FUEL ${Math.ceil(G.fuel)}L${!G.vs&&S.cans?' +'+S.cans+(S.cans>1?' CANS':' CAN'):''}`);if(p=='dive')txt(ctx,'BUMPS LEFT: '+G.bumps,W/2,top+100,20,G.bumps?'#8ae0ff':'#ff9a80');
  if(ptr.touch&&(G.fuel>0||!G.vs&&S.cans>0&&!G.canned)){const b=drillBtn();ctx.globalAlpha=.85;P(ctx,drillId!=null?'#ffcf30':'#e8762a',ell(b.x,b.y,b.r,b.r),6);txt(ctx,'DRILL',b.x,b.y,28);ctx.globalAlpha=1}
  if(!G.vs&&S.casts<3){const s=p=='dive'?(tiltOn()?'TILT to steer. DODGE everything!':ptr.touch?'DRAG to steer. DODGE everything!':'MOVE THE MOUSE to steer. DODGE everything!'):'NOW GRAB \'EM ALL!',q=tiltOn()?'TAP or HOLD anywhere to drill through':ptr.touch?'TAP or HOLD the DRILL to bust through':'Click or hold (or SPACE) to drill through';if(G.t<4){txt(ctx,s,W/2,H*.58,Math.min(32,W/23));txt(ctx,p=='dive'?q:'DRILL now to hang down there longer',W/2,H*.58+38,Math.min(24,W/24),'#ffe060')}}}
 if(p=='ready'){if(tiltOn()){const w=200,y=H*.955;P(ctx,'#2a1c12',box(W/2-w/2,y-9,w,18,9),4);P(ctx,'#ffd040',ell(W/2+clamp(lean/20*S.set.tiltS,-1,1)*(w/2-10),y,13,13),4);txt(ctx,'TILT',W/2,y-26,20)}txt(ctx,G.area.name.toUpperCase(),W/2,top+76,Math.min(50,W/11),'#ffe060');txt(ctx,`String reaches ${G.lim} of ${G.area.depth} ft`,W/2,top+116,23);const q=1+Math.sin(T*5)*.04;ctx.save();ctx.translate(W/2,H*.86);ctx.scale(q,q);txt(ctx,ptr.touch?'TAP TO CAST!':'CLICK TO CAST!',0,0,54);ctx.restore()}
 if(p=='fling'){txt(ctx,money(G.money),W/2,top+30,54,'#ffe060');bar(W/2-130,top+66,260,24,G.yee,G.yeeT>0?'#ffcf30':'#d8562a',G.yeeT>0?'HOLD MY BEER! x2':'YEEHAW');if(G.combo>1)txt(ctx,G.combo+'x',W/2,top+124,44,'#7af0ff');
  if(!G.vs&&S.casts<3&&G.t<5){txt(ctx,ptr.touch?'SWIPE TO CHOP!':'HOLD CLICK AND SWIPE TO CHOP!',W/2,H*.5,Math.min(38,W/14));txt(ctx,'Dynamite burns your supper',W/2,H*.5+40,Math.min(24,W/21),'#ffb080')}}
 for(const o of G.pops){ctx.globalAlpha=clamp((1.1-o.t)*3,0,1);const s=Math.min(o.size,o.size*(W-20)/Math.max(1,o.s.length*o.size*.52)),k=o.t<.12?.5+o.t*5:1.05;ctx.save();ctx.translate(clamp(o.x,Math.min(W/2,o.s.length*s*.25+6),Math.max(W/2,W-o.s.length*s*.25-6)),o.y-o.t*46);ctx.scale(k,k);txt(ctx,o.s,0,0,s,o.col);ctx.restore()}ctx.globalAlpha=1;
 if(G.say&&G.sayT>0){const y0=sc(0);bubble(W/2+(p=='dive'||p=='reel'?0:-30),p=='dive'?H*.86:p=='reel'?H*.17:p=='fling'?H-44:Math.max(150,y0+DECK[G.g.boat]-240),G.say)}
}

/* ---------- camp ---------- */
let campHits=[];
function drawCamp(){const g=ctx.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,'#4f8fc8');g.addColorStop(.6,'#f4a868');g.addColorStop(1,'#ffe0a0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 const hz=H*.47;P(ctx,'#fff0b0',ell(W*.72,hz-90,60,60),0);for(let i=0;i<5;i++)cloud(ctx,(rnd(i+3)*1.4*W+T*(4+i))%(W+300)-150,60+rnd(i)*180,.7+rnd(i+8)*.6,'rgba(255,240,220,.8)');
 ctx.fillStyle='#6a8a58';ctx.beginPath();ctx.moveTo(0,hz+30);for(let x=0;x<=W+40;x+=40)ctx.lineTo(x,hz-40-rnd(x/40)*40);ctx.lineTo(W,hz+30);ctx.fill();
 for(let i=0;i<W/130+1;i++)tree(ctx,i%3?'pine':'cypress',i*130+rnd(i)*40,hz+16,.75+rnd(i+4)*.35,T,i);
 const gr=ctx.createLinearGradient(0,hz,0,H);gr.addColorStop(0,'#8a9a50');gr.addColorStop(.5,'#6f7f3a');gr.addColorStop(1,'#4a5628');ctx.fillStyle=gr;ctx.fillRect(0,hz,W,H);
 ctx.fillStyle='#a8875a';ctx.beginPath();ctx.ellipse(W/2,H*.7,W*.42,H*.07,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(60,40,20,.25)';for(let i=0;i<40;i++)ctx.fillRect(rnd(i)*W,hz+20+rnd(i+44)*H*.45,8,3);
 const z=clamp(W/900,.56,1.05),cx=W/2,sp=Math.min(W,1100);campHits=[];
 const put=(id,x,y,q,f)=>{const l=S.camp[id]||0;ctx.save();ctx.translate(x,y);ctx.scale(z*q,z*q);if(l)f(l);else{ctx.globalAlpha=.75;P(ctx,'#b08a50',box(-6,-46,11,46,1),3);P(ctx,'#d8b070',box(-48,-84,96,44,3),4);txt(ctx,CAMP.find(c=>c.id==id).name.split(' ').pop().toUpperCase(),0,-68,15,INK,'center',0);txt(ctx,'COMIN\' SOON',0,-52,10,'#a03020','center',0);ctx.globalAlpha=1}
  if(l>1){for(let i=0;i<l;i++)txt(ctx,'★',(i-(l-1)/2)*20,12,20,'#ffd040')}ctx.restore();campHits.push([x-60*z,y-130*z,120*z,140*z,id])};
 trailer(ctx,cx+sp*.03,H*.545,1.25*z,'#d8e0c8');ctx.save();ctx.translate(cx+sp*.03,H*.545-138*z);ctx.scale(z,z);P(ctx,'#b0b8c0',c=>{c.arc(60,-2,22,2.4,5.4);c.closePath()},4);ctx.restore();
 put('dojo',cx-sp*.36,H*.57,1.05,()=>{P(ctx,'#c89a5a',box(-64,-76,128,76,2));for(let i=0;i<4;i++){ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-64+i*34,-76);ctx.lineTo(-64+i*34,0);ctx.stroke()}P(ctx,'#3a2a20',box(-18,-52,36,52,1));P(ctx,'#b8302a',c=>{c.moveTo(-86,-70);c.quadraticCurveTo(-60,-82,-46,-108);c.lineTo(46,-108);c.quadraticCurveTo(60,-82,86,-70);c.closePath()});txt(ctx,'DOJO (KEEP OUT)',0,-86,14,'#ffe060');});
 put('barn',cx+sp*.38,H*.57,1,()=>{P(ctx,'#a83a2c',poly(-54,0,-54,-64,-30,-100,30,-100,54,-64,54,0));P(ctx,'#f0e4c8',box(-20,-46,40,46,1),3);txt(ctx,'BAIT',0,-72,21,'#fff');P(ctx,'#f08a80',c=>{c.moveTo(-44,2);c.quadraticCurveTo(-34,-18,-24,0)},0);ctx.lineWidth=9;ctx.strokeStyle='#e88a80';ctx.beginPath();ctx.moveTo(60,0);ctx.quadraticCurveTo(68,-20+Math.sin(T*3)*4,78,-2);ctx.stroke()});
 put('outhouse',cx-sp*.17,H*.6,.95,()=>{P(ctx,'#a87a4a',box(-26,-92,52,92,2));P(ctx,'#7a5a34',poly(-36,-88,-26,-108,34,-100,36,-86));P(ctx,'#8a6238',box(-18,-78,36,76,2),3);P(ctx,'#ffe890',c=>{c.arc(0,-60,9,.6,5.2);c.quadraticCurveTo(-1,-60,7,-55)},3);const q=(T*.6)%1;ctx.globalAlpha=1-q;ctx.strokeStyle='#90a040';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(30,-96-q*30);ctx.quadraticCurveTo(40,-108-q*30,32,-120-q*30);ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle=INK});
 put('still',cx-sp*.36,H*.735,1.1,()=>{P(ctx,'#c87838',ell(0,-40,32,36));P(ctx,'#e8a060',ell(-10,-52,7,12,.4),0);P(ctx,'#c87838',poly(-12,-72,12,-72,6,-94,-6,-94));ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(4,-92);ctx.quadraticCurveTo(54,-112,58,-50);ctx.stroke();P(ctx,'#e0f4f4',box(46,-42,26,42,4),3);txt(ctx,'XXX',59,-20,12,'#a03020','center',0);P(ctx,'#ff9030',ell(0,-3,28,7+Math.sin(T*9)*2),0)});
 put('shack',cx+sp*.36,H*.74,1.15,()=>{P(ctx,'#58a0a8',box(-58,-74,116,74,3));P(ctx,'#2a2018',box(-44,-60,88,32,2),3);P(ctx,'#f4e8c8',box(-52,-30,104,9,2),3);for(let i=0;i<8;i++)P(ctx,i%2?'#f4f0e4':'#d8362c',box(-62+i*15.5,-90,15.5,24,3),3);txt(ctx,'FISH FRY',0,-104,24,'#ffe060');drawFood(ctx,'fried',-20,-38,0,.6);drawFood(ctx,'sandwich',18,-38,0,.6);for(let i=0;i<3;i++){const q=(T*.5+i/3)%1;ctx.fillStyle=`rgba(255,255,255,${.4*(1-q)})`;ctx.beginPath();ctx.arc(38+Math.sin(q*6)*8,-96-q*60,7+q*14,0,TAU);ctx.fill()}});
 put('pit',cx-sp*.2,H*.765,.85,()=>{drawJunk(ctx,'tire',-22,-10,.2,.9);drawJunk(ctx,'tire',22,-10,.9,.9);for(let i=0;i<3;i++)P(ctx,['#ff5a1a','#ff9a28','#ffe060'][i],c=>{const w=30-i*9,q=74-i*20+Math.sin(T*11+i)*7;c.moveTo(-w,-14);c.quadraticCurveTo(-w*.7,-q*.6,Math.sin(T*7+i)*6,-q-10);c.quadraticCurveTo(w*.7,-q*.6,w,-14);c.closePath()},i?0:4)});
 for(const[x,y]of[[-.27,.66],[.25,.665],[.21,.8]]){ctx.save();ctx.translate(cx+sp*x,H*y);ctx.scale(z*.8,z*.8);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-30);ctx.stroke();P(ctx,'#f078a8',ell(0,-38,17,11),3);ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(12,-42);ctx.quadraticCurveTo(26,-50,16,-66);ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#f078a8';ctx.stroke();ctx.strokeStyle=INK;ctx.restore()}
 bubbaOn(cx,H*.7,Math.min(1.05,z*1.35),campMood>T?'cheer':'idle');campHits.push([cx-60,H*.7-200,120,200,'bubba']);
 if(campSay&&campSayT>T)bubble(cx,H*.7-Math.min(1.05,z*1.35)*262,campSay)}
let campSay='',campSayT=0,campMood=0;
function campTap(x,y){for(const[a,b,w,h,id]of campHits)if(x>a&&x<a+w&&y>b&&y<b+h){if(id=='bubba'){campSay=pick(SAY.camp);campSayT=T+3;campMood=T+1;Snd.say(campSay);Snd.play('click')}else openShop('camp');return}}

let last=0;function loop(n){const dt=Math.min(.034,(n-last)/1000||0);last=n;update(dt);render();requestAnimationFrame(loop)}
