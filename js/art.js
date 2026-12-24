// Every picture in the game is drawn here in code.
const INK='#1d130c', TAU=Math.PI*2;
let CLOTH={};                       // camo patterns, made once per colour set
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function P(c,fill,fn,lw=4,ink=INK){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
const ell=(x,y,a,b,r=0)=>c=>{c.moveTo(x+a*Math.cos(r),y+a*Math.sin(r));c.ellipse(x,y,a,b,r,0,TAU)};
const box=(x,y,w,h,r=4)=>c=>c.roundRect(x,y,w,h,r);
const poly=(...p)=>c=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath()};
function limb(c,col,w,...p){for(const[s,l]of[[INK,w+7],[col,w]]){c.beginPath();c.moveTo(p[0],p[1]);p.length>4?c.quadraticCurveTo(p[2],p[3],p[4],p[5]):c.lineTo(p[2],p[3]);c.lineCap='round';c.lineWidth=l;c.strokeStyle=s;c.stroke()}}
function shade(hex,k){let h=hex.slice(1);if(h.length==3)h=[...h].map(x=>x+x).join('');return'#'+[0,2,4].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k))).toString(16).padStart(2,'0')).join('')}
function camo(c,cols){ if(!CLOTH[cols]){const q=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d'),k=cols.split(',');g.fillStyle=k[0];g.fillRect(0,0,64,64);
  for(let i=0;i<16;i++){g.fillStyle=k[1+i%2];const x=rnd(i)*64,y=rnd(i+40)*64;for(const dx of[-64,0,64])for(const dy of[-64,0,64]){g.beginPath();g.ellipse(x+dx,y+dy,6+rnd(i+9)*8,4+rnd(i+5)*5,rnd(i+2)*3,0,TAU);g.ellipse(x+dx+6,y+dy+4,5,4,0,0,TAU);g.fill()}}
  CLOTH[cols]=q;} return c.createPattern(CLOTH[cols],'repeat')}
function txt(c,s,x,y,size,fill='#fff',align='center',lw=size*.17){c.font=`900 ${size}px Impact,"Arial Black",Haettenschweiler,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.strokeText(s,x,y+size*.04);}c.fillStyle=fill;c.fillText(s,x,y)}

/* ---------- critters: 100 units long, facing right ---------- */
function eye(c,x,y,r,s,mad){
  P(c,'#fff',ell(x,y,r,r),2.6);
  c.fillStyle=INK;c.beginPath();c.arc(x+(mad?0:r*.25),y+(mad?0:r*.1),r*(mad?.28:.5),0,TAU);c.fill();
  c.lineWidth=3;c.beginPath();c.moveTo(x-r*1.1,y-r*(mad?1.5:1.2));c.lineTo(x+r*1.1,y-r*(mad?1.1:.75));c.stroke();
}
function extras(c,s,x,y,r,top){
  if(s.fl.includes('3')){P(c,'#fff',ell(x-r*2.1,y-r*.8,r*.8,r*.8),2.4);c.fillStyle=INK;c.beginPath();c.arc(x-r*2,y-r*.7,r*.35,0,TAU);c.fill()}
  if(s.fl.includes('s')){P(c,'#15151c',c=>{c.roundRect(x-r*1.5,y-r*.9,r*2.5,r*1.7,r*.5)},2.4);c.lineWidth=3;c.beginPath();c.moveTo(x-r*1.5,y-r*.4);c.lineTo(x-r*4,y-r*.7);c.stroke();c.strokeStyle='#9fd4ff';c.lineWidth=2;c.beginPath();c.moveTo(x-r*.9,y+r*.2);c.lineTo(x-r*.2,y-r*.5);c.stroke();c.strokeStyle=INK}
  if(s.fl.includes('h')){c.save();c.translate(x-r*1.4,top);c.rotate(-.12);P(c,'#d8362c',c=>{c.moveTo(-14,3);c.quadraticCurveTo(-14,-15,0,-15);c.quadraticCurveTo(12,-15,13,3);c.closePath()},3);P(c,'#fff',c=>{c.moveTo(1,2);c.quadraticCurveTo(2,-12,8,-11);c.quadraticCurveTo(13,-7,13,2);c.closePath()},2.4);P(c,'#a82018',c=>c.roundRect(10,-1,16,5,2.5),2.6);c.restore()}
}
function stripes(c,s,h){ const k=(s.i*7+s.area*3)%5; c.globalAlpha=.55;c.fillStyle=shade(s.c1,.62);
  if(k==0)for(let i=0;i<5;i++){c.beginPath();c.ellipse(-28+i*14,-h*.35,3,h*.55,0,0,TAU);c.fill()}
  if(k==1)for(let i=0;i<11;i++){c.beginPath();c.arc(-32+rnd(s.i+i)*62,-h*.85+rnd(s.i+i+30)*h*.9,1.8+rnd(i)*2,0,TAU);c.fill()}
  if(k==2)c.fillRect(-40,-h*.12,74,h*.2);
  if(k==3)for(let i=0;i<3;i++)c.fillRect(-40,-h*.62+i*h*.27,70,h*.1);
  if(k==4){c.beginPath();c.arc(-24,-h*.15,h*.24,0,TAU);c.fill();c.fillStyle=shade(s.c2,1.1);c.beginPath();c.arc(-24,-h*.15,h*.1,0,TAU);c.fill()}
  c.globalAlpha=1;}
const FORM={bass:{h:21,t:17,e:7},pan:{h:33,t:17,e:8},cat:{h:18,t:15,e:5},gar:{h:11,t:13,e:5},shark:{h:19,t:25,e:5},puff:{h:36,t:11,e:9}};
function fishy(c,s,t,mad){
  const o=FORM[s.shape],h=o.h,w=Math.sin(t*(mad?26:9)+s.i);
  const nose=s.shape=='gar'?36:50;
  // tail
  c.save();c.translate(-36,0);c.scale(.8+.25*w,1);
  P(c,s.shape=='shark'?s.c1:shade(s.c1,.85),s.shape=='shark'?poly(6,-3,-12,-o.t,-20,-o.t-4,-13,0,-17,o.t*.7,-8,o.t*.5,6,4):c=>{c.moveTo(6,-4);c.quadraticCurveTo(-10,-o.t,-23,-o.t);c.quadraticCurveTo(-13,0,-23,o.t);c.quadraticCurveTo(-10,o.t,6,4);c.closePath()});c.restore();
  // top fin
  const fin=shade(s.c1,.72);
  if(s.shape=='shark')P(c,s.c1,poly(-10,-h*.7,-6,-h-19,14,-h*.7));
  else if(s.shape=='gar')P(c,fin,poly(-32,-6,-28,-19,-14,-8));
  else if(s.shape=='cat')P(c,fin,poly(-4,-h*.7,2,-h-13,15,-h*.7));
  else if(s.shape!='puff')P(c,fin,c=>{c.moveTo(-26,-h*.6);for(let i=0;i<6;i++){c.lineTo(-22+i*8,-h-(s.fl.includes('z')?24:11)+i*i*.35);c.lineTo(-17+i*8,-h*.86)}c.closePath()});
  if(s.shape=='puff')P(c,shade(s.c1,.7),c=>{for(let i=0;i<14;i++){const a=i/14*TAU;c.moveTo(Math.cos(a-.12)*34+3,Math.sin(a-.12)*h*.9);c.lineTo(Math.cos(a)*46+3,Math.sin(a)*(h+11));c.lineTo(Math.cos(a+.12)*34+3,Math.sin(a+.12)*h*.9)}},3);
  // belly fin
  P(c,fin,poly(-8,h*.7,-14,h+10,4,h*.8));
  const body=c=>{if(s.shape=='puff'){ell(3,0,38,h)(c);return}c.moveTo(nose,s.shape=='shark'?-3:2);c.bezierCurveTo(nose-10,-h*1.1,0,-h*1.25,-38,-5);c.lineTo(-38,5);c.bezierCurveTo(0,h*1.25,nose-10,h*1.1,nose,2);c.closePath()};
  if(s.shape=='gar'){P(c,s.c1,poly(22,-6,54,-3.5,54,.5,22,2),3);P(c,s.c2,poly(22,2,52,mad?8:2.5,51,mad?11:5.5,20,9),3);if(s.fl.includes('b')){c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.moveTo(32+i*4,0);c.lineTo(34+i*4,5);c.lineTo(36+i*4,0);c.fill()}}}
  P(c,s.c1,body,0);c.save();c.beginPath();body(c);c.clip();
  c.fillStyle=s.c2;c.beginPath();c.ellipse(8,h*.95,50,h*.85,0,0,TAU);c.fill();stripes(c,s,h);
  c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(4,-h*.68,26,h*.16,-.04,0,TAU);c.fill();c.restore();P(c,null,body);
  // gill + side fin
  if(s.shape=='shark'){c.lineWidth=2.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(14-i*5,-6);c.quadraticCurveTo(11-i*5,0,14-i*5,6);c.stroke()}}
  else if(s.shape!='puff'){c.lineWidth=2.8;c.beginPath();c.arc(12,0,h*.62,1.9,4.3);c.stroke()}
  c.save();c.translate(4,h*.25);c.rotate(.5+w*.3);P(c,fin,ell(-8,0,10,5),3);c.restore();
  // face
  const ex=s.shape=='gar'?20:s.shape=='puff'?20:30, ey=-h*.3;
  if(s.shape!='gar'){const mx=nose-(s.shape=='puff'?9:2);
    if(mad){P(c,'#5a1420',ell(mx-8,h*.32,8,h*.24+2),3);P(c,'#f07a80',ell(mx-8,h*.42,5,h*.1+1),0)}
    else{c.lineWidth=3.4;c.beginPath();c.moveTo(mx-1,h*.16);c.quadraticCurveTo(mx-10,h*.42,mx-19,h*.3);c.stroke()}
    if(s.fl.includes('b')){c.fillStyle='#fff';c.lineWidth=1.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(mx-5-i*5,h*.2+i*.6);c.lineTo(mx-7.5-i*5,h*.2+8);c.lineTo(mx-10-i*5,h*.24+i*.6);c.fill();c.stroke()}}}
  if(s.shape=='cat'||s.fl.includes('m')){c.lineWidth=3.6;const mx=nose-6;for(const k of[-1,1]){c.beginPath();c.moveTo(mx,2);c.bezierCurveTo(mx+8*k,14,mx+18*k,2+w*3,mx+22*k,12+w*4);c.stroke()}
    if(s.fl.includes('m'))P(c,'#5a3015',c=>{c.moveTo(mx,2);c.bezierCurveTo(mx+6,-3,mx+14,2,mx+17,9);c.bezierCurveTo(mx+8,9,mx+3,9,mx,6);c.bezierCurveTo(mx-3,9,mx-10,10,mx-19,10);c.bezierCurveTo(mx-14,1,mx-6,-3,mx,2)},2.4)}
  eye(c,ex,ey,o.e,s,mad);
  if(s.shape=='pan'||s.shape=='puff')0;
  extras(c,s,ex,ey,o.e,-h*(s.shape=='puff'?.8:.72));
  if(s.shape=='shark'&&s.name.includes('ammerhead')){P(c,s.c1,c=>c.roundRect(38,-22,13,42,6),3.6);eye(c,45,-19,4.5,s,mad)}
}
function eel(c,s,t,mad){const pts=[];for(let i=0;i<=16;i++)pts.push([46-i*6,Math.sin(t*(mad?20:7)-i*.62)*(2+i*.55)]);
  const line=(w,col)=>{c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
  line(17,INK);line(11,s.c1);c.setLineDash([5,9]);line(5,s.c2);c.setLineDash([]);c.strokeStyle=INK;
  const y=pts[0][1];c.save();c.translate(44,y);P(c,s.c1,ell(0,0,12,9));c.lineWidth=2.6;if(mad)P(c,'#5a1420',ell(6,3,5,4),2.4);else{c.beginPath();c.moveTo(11,2);c.lineTo(2,4);c.stroke()}
  if(s.fl.includes('b')){c.fillStyle='#fff';c.beginPath();c.moveTo(9,3);c.lineTo(7,9);c.lineTo(5,3);c.fill()}
  c.strokeStyle='#e03040';c.lineWidth=2;c.beginPath();c.moveTo(12,1);c.lineTo(18,1+Math.sin(t*14));c.stroke();c.strokeStyle=INK;eye(c,2,-5,4.6,s,mad);extras(c,s,2,-5,4.6,-8);c.restore()}
function gator(c,s,t,mad){const w=Math.sin(t*7+s.i);
  P(c,s.c1,c=>{c.moveTo(-18,-9);c.quadraticCurveTo(-38,-7+w*3,-52,w*9-3);c.quadraticCurveTo(-36,8+w*3,-18,9);c.closePath()});
  for(const[x,k]of[[-14,1],[12,-1]]){c.save();c.translate(x,8);c.rotate(.5+w*.4*k);P(c,shade(s.c1,.85),c=>c.roundRect(-4,-2,8,14,4),3.4);c.restore()}
  P(c,shade(s.c1,.7),c=>{for(let i=0;i<9;i++){const x=-40+i*7.5,y=-6-(i>2?5:i*1.6);c.moveTo(x,y+3);c.lineTo(x+3.5,y-5);c.lineTo(x+7,y+3)}},3);
  const body=c=>{c.moveTo(24,-10);c.bezierCurveTo(8,-17,-10,-14,-24,-8);c.lineTo(-24,7);c.bezierCurveTo(-10,14,8,14,24,8);c.closePath()};
  P(c,s.c1,body,0);c.save();c.beginPath();body(c);c.clip();c.fillStyle=s.c2;c.beginPath();c.ellipse(0,14,32,8,0,0,TAU);c.fill();c.globalAlpha=.3;c.fillStyle=INK;for(let i=0;i<8;i++)c.fillRect(-20+i*6,-9+i%2*5,3,3);c.restore();P(c,null,body);
  const op=mad?.35:.08+Math.max(0,w)*.1;
  c.save();c.translate(19,4);c.rotate(op);P(c,s.c2,c=>{c.moveTo(-3,-1);c.lineTo(31,-1);c.quadraticCurveTo(35,4,30,5);c.lineTo(0,7);c.closePath()},3.4);c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.moveTo(6+i*5,0);c.lineTo(8+i*5,-5);c.lineTo(10+i*5,0);c.fill()}c.restore();
  c.save();c.translate(19,0);c.rotate(-op*.6);P(c,s.c1,c=>{c.moveTo(-4,-11);c.quadraticCurveTo(5,-13,11,-6);c.lineTo(29,-5);c.quadraticCurveTo(36,-6,35,1);c.lineTo(34,3);c.lineTo(-3,4);c.closePath()},3.4);c.fillStyle='#fff';for(let i=0;i<6;i++){c.beginPath();c.moveTo(8+i*4.5,3);c.lineTo(10+i*4.5,8);c.lineTo(12+i*4.5,3);c.fill()}c.fillStyle=INK;c.beginPath();c.arc(31,-3,1.5,0,TAU);c.fill();
  eye(c,3,-12,5.4,s,mad);extras(c,s,3,-12,5.4,-15);c.restore()}
function turtle(c,s,t,mad){const w=Math.sin(t*6+s.i);
  for(const[x,k]of[[-18,1],[14,-1]]){c.save();c.translate(x,8);c.rotate(.6*k+w*.6);P(c,s.c2,ell(0,11,6,13));c.restore()}
  P(c,s.c2,poly(-32,2,-46,7,-32,10));
  c.save();c.translate(33,-3+w);P(c,s.c2,ell(3,0,14,10.5));if(mad)P(c,'#5a1420',ell(12,5,5,4),2.4);else{c.lineWidth=2.8;c.beginPath();c.moveTo(16,2);c.quadraticCurveTo(10,7,5,4);c.stroke()}eye(c,6,-4,5.2,s,mad);extras(c,s,6,-4,5.2,-9);if(s.fl.includes('m'))P(c,'#5a3015',ell(12,3,8,2.6,.2),2);c.restore();
  P(c,shade(s.c2,.85),c=>c.roundRect(-34,4,64,9,4.5));
  const sh=c=>{c.moveTo(-34,8);c.bezierCurveTo(-36,-32,30,-34,32,8);c.closePath()};P(c,s.c1,sh,0);c.save();c.beginPath();sh(c);c.clip();c.lineWidth=2.6;c.strokeStyle=shade(s.c1,.6);for(let i=0;i<4;i++){c.beginPath();c.moveTo(-26+i*17,10);c.lineTo(-20+i*13,-26);c.stroke()}c.beginPath();c.moveTo(-34,-7);c.lineTo(34,-7);c.stroke();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-4,-18,16,4,-.1,0,TAU);c.fill();c.restore();P(c,null,sh)}
function ray(c,s,t,mad){const w=Math.sin(t*6+s.i)*7;
  c.lineWidth=5;c.beginPath();c.moveTo(-24,2);c.quadraticCurveTo(-40,2+w,-52,-4-w);c.stroke();
  const b=c=>{c.moveTo(36,2);c.quadraticCurveTo(20,-14,-4,-26+w);c.quadraticCurveTo(-14,-10,-30,1);c.quadraticCurveTo(-14,12,-4,26-w);c.quadraticCurveTo(20,16,36,2);c.closePath()};
  P(c,s.c1,b,0);c.save();c.beginPath();b(c);c.clip();stripes(c,{...s,i:s.i*2+1},20);c.fillStyle=s.c2;c.globalAlpha=.85;c.beginPath();c.ellipse(8,14,34,9,.1,0,TAU);c.fill();c.restore();P(c,null,b);
  if(mad)P(c,'#5a1420',ell(24,6,6,4),2.4);else{c.lineWidth=3;c.beginPath();c.arc(22,2,6,.3,2.2);c.stroke()}eye(c,16,-6,5.6,s,mad);eye(c,26,-3,4.6,s,mad);extras(c,s,22,-5,5.6,-13)}
function craw(c,s,t,mad){const w=Math.sin(t*10+s.i);
  P(c,shade(s.c1,.85),c=>{c.moveTo(-30,-5);c.lineTo(-48,-13);c.lineTo(-44,0);c.lineTo(-48,13);c.lineTo(-30,5);c.closePath()});
  for(let i=0;i<4;i++)P(c,i%2?s.c2:s.c1,ell(-28+i*8,0,8,9+i*1.4));
  c.lineWidth=3.4;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-4+i*6,8);c.lineTo(-8+i*7,18+w*(i%2?2:-2));c.stroke()}
  P(c,s.c1,ell(10,0,19,13));for(const k of[-1,1]){limb(c,s.c1,4,20,6*k,28,14*k,33,12*k);c.save();c.translate(40,13*k);c.rotate(k*.2+(mad?w*.4:0));P(c,s.c1,ell(0,0,12,7.5));P(c,s.c2,poly(3,0,14,-5,14,4),2.4);c.restore()}
  c.lineWidth=2.4;c.beginPath();c.moveTo(24,-6);c.quadraticCurveTo(34,-26,48,-24+w*2);c.stroke();eye(c,20,-11,5,s,mad);eye(c,11,-12,4.4,s,mad);extras(c,s,18,-11,5,-14)}
function crab(c,s,t,mad){const w=Math.sin(t*10+s.i);
  c.lineWidth=5;for(const k of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(k*22,4+i*4);c.lineTo(k*(38+i),8+i*6+w*(i%2?2:-2));c.lineTo(k*(40-i*2),20+i*4);c.stroke()}
  for(const k of[-1,1]){limb(c,s.c1,5,k*24,-4,k*36,-8,k*36,-18);c.save();c.translate(k*38,-26);c.rotate(k*(.2+w*.15));P(c,s.c2,ell(0,0,9,12));P(c,shade(s.c2,.6),poly(0,-2,-5*k,-14,6*k,-13),2.4);c.restore()}
  P(c,s.c1,c=>{c.moveTo(-30,0);c.quadraticCurveTo(-24,-18,0,-18);c.quadraticCurveTo(24,-18,30,0);c.quadraticCurveTo(20,18,0,18);c.quadraticCurveTo(-20,18,-30,0)});P(c,s.c2,ell(0,12,15,4),0);
  if(mad)P(c,'#5a1420',ell(0,6,8,5),2.6);else{c.lineWidth=3;c.beginPath();c.arc(0,1,8,.4,2.7);c.stroke()}for(const k of[-8,8]){c.lineWidth=5;c.beginPath();c.moveTo(k,-16);c.lineTo(k,-22);c.stroke();eye(c,k,-25,6,s,mad)}extras(c,s,6,-25,6,-30)}
function frog(c,s,t,mad){const w=Math.sin(t*8+s.i);
  for(const k of[-1,1]){c.save();c.translate(-22,6*k+4);c.rotate(k*(.5+w*.3));P(c,shade(s.c1,.85),ell(-10,0,16,7));P(c,s.c2,poly(-22,0,-36,-7,-32,0,-36,7),3);c.restore()}
  P(c,s.c1,ell(0,0,31,21));P(c,s.c2,ell(4,10,22,10),0);P(c,null,ell(0,0,31,21));c.save();c.translate(10,14);c.rotate(.5+w*.3);P(c,s.c1,c=>c.roundRect(-4,0,8,15,4),3);c.restore();
  if(mad)P(c,'#5a1420',ell(18,4,10,7),3);else{c.lineWidth=3.4;c.beginPath();c.moveTo(29,0);c.quadraticCurveTo(16,12,2,4);c.stroke()}
  P(c,s.c1,ell(16,-17,9.5,9.5));eye(c,17,-18,7,s,mad);extras(c,s,17,-18,7,-24)}
function squid(c,s,t,mad){c.save();const w=Math.sin(t*6+s.i);
  for(let i=0;i<6;i++){const y=-13+i*5.2;limb(c,i%2?s.c2:s.c1,4,-2,y,-24,y+Math.sin(t*7+i)*9,-46,y*1.4+Math.sin(t*7+i+1)*8)}
  P(c,s.c1,c=>{c.moveTo(-4,-19);c.bezierCurveTo(24,-30-w*2,48,-16,48,0);c.bezierCurveTo(48,16,24,30+w*2,-4,19);c.quadraticCurveTo(-10,0,-4,-19)});P(c,s.c2,ell(26,-13,12,3.6,.2),0);c.globalAlpha=.4;for(let i=0;i<5;i++)P(c,s.c2,ell(24+rnd(i)*18,-4+rnd(i+4)*14,3,3),0);c.globalAlpha=1;
  if(mad)P(c,'#5a1420',ell(6,10,6,5),2.6);else{c.lineWidth=3;c.beginPath();c.arc(8,6,6,.2,2.6);c.stroke()}eye(c,14,-3,7.5,s,mad);eye(c,1,-3,6.5,s,mad);extras(c,s,12,-3,7,-18);c.restore()}
function ape(c,s,t,mad){const w=Math.sin(t*6);c.save();c.scale(.92,.92);
  limb(c,s.c1,13,-12,24,-18,40,-24+w*5,48);limb(c,s.c1,13,12,24,18,40,24-w*5,48);
  limb(c,s.c1,14,-24,-4,-44,-8,-42,-34+w*8);limb(c,s.c1,14,24,-4,44,-8,42,-34-w*8);
  P(c,s.c1,c=>{for(let i=0;i<=26;i++){const a=i/26*TAU,r=i%2?1:1.13;c.lineTo(Math.cos(a)*29*r,8+Math.sin(a)*29*r)}});P(c,s.c2,ell(0,13,17,18),0);
  P(c,'#ff9a2a',c=>{ell(0,24,37,10)(c)});for(let i=0;i<5;i++)P(c,'#fff',ell(-26+i*13,24+(i%4?3:0),3.6,5),0);P(c,'#ffd040',ell(31,16,8,7),3);P(c,'#e07020',poly(37,15,46,17,37,19),2.4);
  P(c,s.c1,c=>{for(let i=0;i<=22;i++){const a=i/22*TAU,r=i%2?1:1.14;c.lineTo(Math.cos(a)*20*r,-26+Math.sin(a)*20*r)}});P(c,s.c2,ell(0,-23,14,13),3);
  P(c,'#5a1420',ell(0,-15,9,mad?7:4),3);c.fillStyle='#fff';c.fillRect(-5,-19,4,4);c.fillRect(2,-19,4,4);eye(c,-6,-28,5.6,s,mad);eye(c,6,-28,5.6,s,mad);c.restore()}
const PAINT={bass:fishy,pan:fishy,cat:fishy,gar:fishy,shark:fishy,puff:fishy,eel,gator,turt:turtle,ray,craw,crab,frog,squid,ape};
function drawFish(c,s,x,y,t,o={}){ c.save();c.translate(x,y);c.rotate(o.rot||0);const k=(o.len||s.len)/100;
  if(s.fl.includes('g')&&!o.sil){const r=66*k,g=c.createRadialGradient(0,0,4,0,0,r);g.addColorStop(0,s.c2+'aa');g.addColorStop(1,s.c2+'00');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()}
  c.scale(k*(o.dir||1),k);c.lineJoin='round';c.lineCap='round';c.strokeStyle=INK;PAINT[s.shape](c,s,t,o.mad);c.restore()}
const RATIO={bass:.24,pan:.34,cat:.2,gar:.14,shark:.24,puff:.38,eel:.14,gator:.18,turt:.26,ray:.24,craw:.2,crab:.3,frog:.26,squid:.24,ape:.5};

/* ---------- junk, food, hazards ---------- */
function drawJunk(c,k,x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);c.lineJoin='round';
  if(k=='tire'){P(c,'#2c2c30',ell(0,0,32,32),5);for(let i=0;i<12;i++){c.save();c.rotate(i/12*TAU);c.fillStyle='#4c4c52';c.fillRect(24,-3,6,6);c.restore()}P(c,'#6a8a80',ell(0,0,15,15),5)}
  if(k=='can'){P(c,'#d8dce0',box(-12,-20,24,40,5));P(c,'#d83a2c',box(-12,-10,24,20,0),3);c.fillStyle='#fff';c.font='900 9px Impact';c.textAlign='center';c.fillText('BEER',0,4);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-8,-17,4,34)}
  if(k=='boot'){P(c,'#7a4a24',c=>{c.moveTo(-14,-26);c.lineTo(8,-26);c.lineTo(8,4);c.quadraticCurveTo(28,6,28,20);c.lineTo(-14,20);c.closePath()});P(c,'#3a2212',box(-16,18,46,8,3),3);c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(0,-14+i*8);c.lineTo(8,-16+i*8);c.stroke()}}
  if(k=='plate'){P(c,'#f4f0d8',box(-30,-15,60,30,5));c.fillStyle='#e8782a';c.beginPath();c.arc(0,-8,4,0,TAU);c.fill();c.fillStyle='#2f6a3a';c.font='900 15px Impact';c.textAlign='center';c.fillText('YEEHAW',0,10)}
  if(k=='chest'){P(c,'#c8362c',box(-28,-10,56,30,4));P(c,'#f4f0e6',box(-31,-22,62,15,5));P(c,'#ffd040',box(-6,-12,12,12,3),3);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(-20,2);c.lineTo(-20,12);c.stroke()}
  if(k=='dyn'){for(let i=-1;i<2;i++){P(c,'#d8302a',box(i*15-7,-26,14,52,4));c.fillStyle='#f08070';c.fillRect(i*15-4,-22,3,44)}P(c,'#8a8a90',box(-25,-6,50,11,2),3);c.lineWidth=4;c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(4,-40,14,-38);c.stroke();P(c,'#ffe060',c=>{for(let i=0;i<10;i++){const a=i/10*TAU,q=(i%2?5:12)+Math.random()*3;c.lineTo(14+Math.cos(a)*q,-40+Math.sin(a)*q)}c.closePath()},0)}
  if(k=='rocket'){P(c,'#3a68d8',box(-10,-22,20,42,3));P(c,'#f0d040',poly(-13,-20,0,-42,13,-20));c.fillStyle='#fff';for(let i=0;i<3;i++)c.fillRect(-10,-14+i*12,20,5);P(c,null,box(-10,-22,20,42,3));c.lineWidth=4;c.strokeStyle='#8a5a2a';c.beginPath();c.moveTo(0,20);c.lineTo(0,44);c.stroke();P(c,'#ffa030',poly(-7,21,0,34+Math.random()*10,7,21),0)}
  if(k=='beer'){c.scale(1.4,1.4);drawJunk(c,'can',0,0)}
  c.restore()}
function drawFood(c,k,x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);c.lineJoin='round';const g='#d98a2c',lt='#f4b850';
  if(k=='fried'){P(c,g,c=>{c.moveTo(24,0);c.bezierCurveTo(16,-16,-6,-15,-14,-4);c.lineTo(-27,-12);c.lineTo(-23,1);c.lineTo(-27,12);c.lineTo(-14,5);c.bezierCurveTo(-4,15,16,15,24,0)});c.fillStyle=lt;for(let i=0;i<6;i++)c.fillRect(-8+rnd(i)*22,-7+rnd(i+3)*12,4,3);c.lineWidth=2.4;c.strokeStyle=INK;for(const k of[-2,2]){c.beginPath();c.moveTo(13-k,-5-2);c.lineTo(13+k,-5+2);c.stroke()}}
  if(k=='sandwich'){P(c,'#f8ecd0',box(-22,2,44,11,4));P(c,g,box(-25,-4,50,9,4),3);P(c,'#7ac04a',c=>{c.moveTo(-24,-5);for(let i=0;i<6;i++)c.quadraticCurveTo(-20+i*8,2,-16+i*8,-5);c.closePath()},2.4);P(c,'#fff8e4',box(-22,-17,44,12,6));}
  if(k=='sushi'){P(c,'#fff',box(-19,-10,38,22,7));P(c,'#f07a50',box(-21,-15,42,11,5),3);P(c,'#1f3a28',box(-5,-15,10,27,1),3)}
  if(k=='puppy'){for(const[a,b]of[[-10,4],[10,4],[0,-8]]){P(c,g,ell(a,b,11,10));c.fillStyle=lt;c.fillRect(a-4,b-5,5,3)}}
  if(k=='sticks'){for(let i=-1;i<2;i++){c.save();c.rotate(i*.35);P(c,i?g:lt,box(-22,-5+i*6,44,11,4),3.4);c.restore()}}
  if(k=='taco'){P(c,'#7ac04a',ell(0,-5,20,10),3);P(c,g,ell(5,-7,12,8),3);P(c,'#f0c050',c=>{c.moveTo(-25,8);c.bezierCurveTo(-22,-20,22,-20,25,8);c.closePath()})}
  if(k=='char'){P(c,'#2e2622',ell(0,0,20,11));c.fillStyle='#5a4a42';c.fillRect(-8,-5,7,3)}
  if(k=='scrap'){P(c,'#a8adb2',poly(-18,-8,4,-15,19,-2,8,12,-12,10));P(c,'#6a6e74',ell(0,0,5,5),3)}
  c.restore()}
function drawLure(c,x,y,t,drill,tilt){c.save();c.translate(x,y);c.rotate(tilt||0);c.lineJoin='round';
  if(drill){for(let i=0;i<4;i++){const a=(t*30+i*8)%34;c.fillStyle=`rgba(255,${180-i*30},60,.7)`;c.beginPath();c.ellipse((i%2?-1:1)*(8+a*.3),-20-a,7,10,0,0,TAU);c.fill()}
    P(c,'#e8a020',box(-17,-34,34,30,6));P(c,'#2c2c30',box(-13,-6,26,8,2));c.save();P(c,'#c8d0d8',poly(-12,2,12,2,0,42));c.lineWidth=3.4;for(let i=0;i<4;i++){const y=4+((i*10+t*160)%34),w=11*(1-(y-2)/40);c.beginPath();c.moveTo(-w,y);c.lineTo(w,y+5);c.stroke()}c.restore()}
  else{P(c,'#e8362c',c=>{c.moveTo(0,-30);c.bezierCurveTo(16,-20,13,4,0,8);c.bezierCurveTo(-13,4,-16,-20,0,-30)});P(c,'#ffe060',ell(0,-3,8,8),0);P(c,null,c=>{c.moveTo(0,-30);c.bezierCurveTo(16,-20,13,4,0,8);c.bezierCurveTo(-13,4,-16,-20,0,-30)});P(c,'#fff',ell(5,-17,5,5),2.4);c.fillStyle=INK;c.beginPath();c.arc(6,-16,2.2,0,TAU);c.fill();
    for(const[w,col]of[[9,INK],[4,'#dfe6ea']]){c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.beginPath();c.moveTo(0,8);c.lineTo(0,20);c.arc(-10,20,10,0,2.6);c.moveTo(0,20);c.arc(10,20,10,Math.PI,.55,true);c.stroke()}}
  c.restore()}

/* ---------- Bubba-To. Feet at 0,0; about 210 tall ---------- */
function drawBubba(c,x,y,z,t,pose,look,o={}){
  const cols=WEAR.camo.items[look.camo][1],hair=WEAR.hair.items[look.hair][1],hi=look.hair,hat=WEAR.hat.items[look.hat][1],acc=WEAR.acc.items[look.acc][1];
  const skin=o.soot?'#6a5a50':'#eeb083',skd=shade(skin,.84),gi='#26262e';
  const wild=pose=='cheer'||pose=='slash',jig=Math.sin(t*(wild?16:4))*(wild?5:1.6),bob=Math.sin(t*(wild?11:2.6))*(wild?5:1.8);
  const cloth=camo(c,cols);
  c.save();c.translate(x,y);c.scale(z*(o.flip?-1:1),z);c.lineJoin='round';c.lineCap='round';
  // legs + bare feet
  for(const k of[-1,1]){P(c,skin,ell(k*24+k*7,-6,18,8),4);c.lineWidth=2.2;for(let i=0;i<2;i++){c.beginPath();c.moveTo(k*(36+i*5),-9);c.lineTo(k*(36+i*5),-4);c.stroke()}
    P(c,cloth,c=>{c.moveTo(k*2,-58);c.lineTo(k*44,-58);c.lineTo(k*40,-12);c.lineTo(k*37,-16);c.lineTo(k*32,-11);c.lineTo(k*26,-15);c.lineTo(k*20,-10);c.lineTo(k*8,-13);c.closePath()})}
  P(c,'#9aa0a6',c=>c.roundRect(-34,-36,16,13,1),2.4); // duct tape knee
  c.translate(0,bob*.6);
  // machete on far hand / back arm
  const armA={idle:[-46,-108,-64,-86,-56,-58],cast:[-46,-112,-66,-146,-40,-172],reel:[-46,-108,-50,-74,-4,-88],slash:[-46,-112,-78,-120,-88,-90+jig],cheer:[-46,-112,-84,-140,-70,-186+jig]}[pose]||[-46,-108,-64,-86,-56,-58];
  const armB={idle:[46,-108,66,-86,58,-60],cast:[46,-112,70,-150,54,-178],reel:[46,-108,64,-80,38,-92],slash:[46,-112,84,-150,74+Math.sin(t*18)*26,-186+Math.cos(t*18)*12],cheer:[46,-112,84,-140,74,-188-jig]}[pose]||[46,-108,66,-86,58,-60];
  // back mullet
  const sway=Math.sin(t*3)*3+(wild?jig:0);
  P(c,hi==6?'#ff8a20':hair,c=>{c.moveTo(-34,-176);c.bezierCurveTo(-50,-150,-44+sway,-124,-52+sway,-104);c.lineTo(-36+sway,-112);c.lineTo(-28+sway,-98);c.lineTo(-14+sway,-110);c.lineTo(0+sway,-96);c.lineTo(14+sway,-110);c.lineTo(28+sway,-98);c.lineTo(36+sway,-112);c.lineTo(50+sway,-104);c.bezierCurveTo(44+sway,-124,50,-150,34,-176);c.closePath()});
  if(hi==2){P(c,hair,c=>{c.moveTo(-30,-186);c.bezierCurveTo(-74,-190,-76+sway*2,-150,-66+sway*2,-126);c.bezierCurveTo(-60,-150,-52,-164,-28,-170);c.closePath()});P(c,'#d83a2c',ell(-33,-178,6,9),3)}
  if(hi==3)for(let i=0;i<8;i++)P(c,hair,ell(-44+i*12.5+sway,-108+(i%2)*6,9,9),3);
  if(hi==6)for(let i=0;i<6;i++)P(c,i%2?'#ffd040':'#ff5a18',poly(-44+i*15+sway,-112,-36+i*15+sway*2,-88-Math.random()*9,-28+i*15+sway,-112),0);
  limb(c,skin,20,...armA);
  // torso: sleeveless gi, gut hanging out
  P(c,gi,c=>{c.moveTo(-40,-128);c.quadraticCurveTo(0,-142,40,-128);c.bezierCurveTo(62,-104,60,-60,42,-50);c.lineTo(-42,-50);c.bezierCurveTo(-60,-60,-62,-104,-40,-128)});
  c.lineWidth=3;for(const k of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(k*(42+i*3),-126+i*7);c.lineTo(k*(50+i*3),-130+i*8);c.stroke()}
  P(c,skd,poly(-13,-134,13,-134,0,-104),3);c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-5+i*3,-124+i%2*5);c.lineTo(-3+i*3,-119+i%2*5);c.stroke()}
  P(c,cloth,poly(-18,-137,-10,-137,4,-104,-3,-98),3);P(c,cloth,poly(18,-137,10,-137,-5,-104,3,-98),3);
  P(c,skin,ell(0,-68+jig*.6,45+Math.abs(jig)*.4,25-jig*.35));c.fillStyle=skd;c.beginPath();c.ellipse(0,-54+jig*.6,34,8,0,0,TAU);c.fill();P(c,'#8a4a34',ell(3,-65+jig,3.6,4.6),2.2);
  P(c,'#9aa0a6',c=>{c.save();c.translate(-34,-104);c.rotate(-.3);c.rect(-9,-5,20,10);c.restore()},2.4);
  P(c,'#d8c8a0',ell(26,-108,6,5,.4),0);
  P(c,cloth,c=>c.roundRect(-45,-55,90,12,4),3.6);P(c,'#e0b030',ell(0,-49,12,10),3.4);txt(c,'#1',0,-49,11,'#5a3a10','center',0);
  P(c,cloth,poly(-20,-46,-32,-26,-22,-22,-12,-44),3);
  if(acc=='chain'||acc=='tooth'){c.strokeStyle='#e8b830';c.lineWidth=4;c.beginPath();c.arc(0,-130,24,.35,2.8);c.stroke();if(acc=='tooth')for(let i=0;i<5;i++){const a=.5+i*.53;P(c,'#fff',poly(Math.cos(a)*24-4,-130+Math.sin(a)*24,Math.cos(a)*24+4,-130+Math.sin(a)*24,Math.cos(a)*34,-130+Math.sin(a)*36),2.4)}else P(c,'#e8b830',ell(0,-104,7,7),3)}
  // head
  c.save();c.translate(0,bob*.4);
  for(const k of[-1,1])P(c,skin,ell(k*37,-168,8,10));
  P(c,skin,c=>{c.moveTo(-36,-178);c.bezierCurveTo(-38,-212,38,-212,36,-178);c.bezierCurveTo(38,-150,30,-130,0,-129);c.bezierCurveTo(-30,-130,-38,-150,-36,-178)});
  c.save();c.beginPath();c.moveTo(-36,-160);c.bezierCurveTo(-34,-138,-24,-129,0,-129);c.bezierCurveTo(24,-129,34,-138,36,-160);c.quadraticCurveTo(18,-152,0,-157);c.quadraticCurveTo(-18,-152,-36,-160);c.clip();c.fillStyle='rgba(70,45,30,.36)';c.fillRect(-40,-164,80,40);c.fillStyle='rgba(40,25,15,.6)';for(let i=0;i<44;i++)c.fillRect(-34+rnd(i)*68,-158+rnd(i+60)*28,1.8,2.6);c.restore();
  // hair front
  P(c,hair,c=>{c.moveTo(-37,-168);c.bezierCurveTo(-46,-216,-14,-220,0,-214);c.bezierCurveTo(14,-220,46,-216,37,-168);c.lineTo(31,-184);c.lineTo(20,-190);c.lineTo(10,-186);c.lineTo(-2,-192);c.lineTo(-14,-186);c.lineTo(-24,-191);c.lineTo(-31,-183);c.closePath()});
  // mouth
  if(wild||pose=='cast'){P(c,'#5a1420',c=>{c.moveTo(-15,-149);c.quadraticCurveTo(0,-153,15,-149);c.quadraticCurveTo(12,-132,0,-132);c.quadraticCurveTo(-12,-132,-15,-149)},3.4);c.fillStyle='#fff';c.fillRect(-9,-149,7,5);c.fillRect(3,-149,6,5)}
  else{c.lineWidth=3.6;c.beginPath();c.moveTo(-12,-146);c.quadraticCurveTo(4,-138,14,-149);c.stroke();c.lineWidth=2.6;c.strokeStyle='#d8b850';c.beginPath();c.moveTo(9,-146);c.lineTo(31,-152+Math.sin(t*2)*2);c.stroke();c.strokeStyle=INK}
  // eyes: permanent squint
  if(acc!='avi'&&acc!='pink'&&acc!='weld')for(const k of[-1,1]){P(c,'#fff',ell(k*14,-172,9,o.soot?9:5),2.8);c.fillStyle=INK;c.beginPath();c.arc(k*14+1,-172,3,0,TAU);c.fill();c.lineWidth=4;c.beginPath();c.moveTo(k*4,-179);c.lineTo(k*24,-182);c.stroke()}
  else{const col=acc=='pink'?'#ff70b0':acc=='weld'?'#2a5a3a':'#1c2a34';for(const k of[-1,1]){P(c,col,acc=='weld'?ell(k*15,-171,14,14):c=>{c.moveTo(k*3,-179);c.lineTo(k*31,-180);c.bezierCurveTo(k*32,-160,k*8,-156,k*3,-179)},acc=='weld'?5:3.4,acc=='avi'?'#a88430':INK);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.beginPath();c.moveTo(k*15-6,-168);c.lineTo(k*15+2,-176);c.stroke()}c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-4,-178);c.lineTo(4,-178);c.stroke()}
  P(c,skd,ell(0,-160,8,7),3.2);
  if(acc=='mask')P(c,'#a8aeb4',c=>{c.moveTo(-36,-164);c.quadraticCurveTo(0,-170,36,-164);c.bezierCurveTo(34,-138,20,-128,0,-128);c.bezierCurveTo(-20,-128,-34,-138,-36,-164)});
  HATS[hat](c,cloth,t,sway);
  c.restore();
  // front arm + tool
  const hx=armB[4],hy=armB[5];
  if(pose=='slash'||pose=='cheer'||pose=='idle'){c.save();c.translate(hx,hy);c.rotate(pose=='idle'?2.5:pose=='slash'?Math.sin(t*18)*.9:.3+jig*.03);
    P(c,'#cfd8de',c=>{c.moveTo(-5,-10);c.lineTo(-7,-78);c.quadraticCurveTo(10,-96,15,-70);c.lineTo(9,-10);c.closePath()});c.fillStyle='#fff';c.fillRect(-3,-68,3,52);c.lineWidth=2.4;c.beginPath();c.moveTo(12,-50);c.lineTo(8,-46);c.lineTo(12,-42);c.stroke();P(c,'#9aa0a6',box(-7,-12,18,26,3));for(let i=0;i<3;i++){c.lineWidth=2;c.beginPath();c.moveTo(-7,-6+i*7);c.lineTo(11,-9+i*7);c.stroke()}P(c,'#2f7a4a',ell(4,-32,4.6,3),2);c.restore()}
  else{c.save();c.translate(hx,hy);c.rotate(pose=='cast'?-.5+Math.sin(t*9)*.3:.75);P(c,'#7a4a24',box(-4,-14,9,34,3),3.4);P(c,'#c0c8d0',ell(9,2,8,8),3);c.lineWidth=5;c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(2,-70,14,-118);c.stroke();c.restore()}
  limb(c,skin,20,...armB);for(const a of[armA,armB])P(c,skin,ell(a[4],a[5],12,11),3.6);
  // tattoo + cut sleeves
  c.save();c.translate(-60,-96);txt(c,'MAW',0,0,9,'#3a5a88','center',0);c.restore();
  c.restore();
}
const HATS={
 band:(c,p,t,s)=>{P(c,p,c=>{c.moveTo(-39,-184);c.quadraticCurveTo(0,-194,39,-184);c.lineTo(39,-196);c.quadraticCurveTo(0,-207,-39,-196);c.closePath()});P(c,'#b8bec4',box(-15,-203,30,14,3),3);txt(c,'BASS',0,-196,9,'#333','center',0);P(c,p,c=>{c.moveTo(-38,-190);c.quadraticCurveTo(-60,-196+s,-78,-180+s*2);c.lineTo(-72,-172+s*2);c.quadraticCurveTo(-56,-184+s,-38,-184);c.closePath()},3)},
 trucker:(c,p)=>{P(c,p,c=>{c.moveTo(-40,-188);c.bezierCurveTo(-42,-228,42,-228,40,-188);c.closePath()});P(c,'#f8f4e8',c=>{c.moveTo(-24,-190);c.quadraticCurveTo(-24,-222,0,-222);c.quadraticCurveTo(24,-222,24,-190);c.closePath()},3);txt(c,'BAIT',0,-203,14,'#d8362c','center',0);P(c,'#d8362c',c=>{c.moveTo(-40,-186);c.quadraticCurveTo(0,-206,40,-186);c.quadraticCurveTo(0,-172,-40,-186)})},
 straw:c=>{P(c,'#e8c868',ell(0,-190,62,13));P(c,'#e8c868',c=>{c.moveTo(-32,-192);c.bezierCurveTo(-34,-228,34,-228,32,-192);c.closePath()});P(c,'#b83a2c',box(-33,-200,66,9,2),3);c.lineWidth=2.4;c.beginPath();c.moveTo(40,-186);c.lineTo(56,-176);c.moveTo(-44,-192);c.lineTo(-58,-198);c.stroke()},
 rag:(c,p,t,s)=>{P(c,p,c=>{c.moveTo(-39,-184);c.bezierCurveTo(-44,-222,44,-222,39,-184);c.quadraticCurveTo(0,-196,-39,-184)});P(c,p,poly(-38,-190,-62,-200+s,-58,-184+s),3);P(c,p,poly(-38,-188,-60,-176+s,-50,-170+s),3)},
 cowboy:c=>{P(c,'#8a5a30',c=>{c.moveTo(-30,-192);c.bezierCurveTo(-34,-238,-12,-232,0,-224);c.bezierCurveTo(12,-232,34,-238,30,-192);c.closePath()});P(c,'#8a5a30',c=>{c.moveTo(-68,-202);c.quadraticCurveTo(-40,-180,0,-186);c.quadraticCurveTo(40,-180,68,-202);c.quadraticCurveTo(50,-172,0,-176);c.quadraticCurveTo(-50,-172,-68,-202)});P(c,'#e0b030',box(-31,-200,62,7,2),2.6)},
 beer:c=>{P(c,'#f0c030',c=>{c.moveTo(-41,-186);c.bezierCurveTo(-44,-230,44,-230,41,-186);c.closePath()});for(const k of[-1,1]){drawJunk(c,'can',k*48,-198,k*.15,.8);c.lineWidth=4;c.strokeStyle='#e86a80';c.beginPath();c.moveTo(k*46,-182);c.quadraticCurveTo(k*52,-150,k*12,-146);c.stroke();c.strokeStyle=INK}},
 bass:(c,p,t)=>{drawFish(c,SPECIES[11],0,-212,t,{len:112})},
 possum:(c,p,t)=>{const w=Math.sin(t*3)*3;P(c,null,c=>{c.moveTo(-30,-200);c.quadraticCurveTo(-60,-200,-56+w,-168)},9);c.strokeStyle='#f0a8a0';c.lineWidth=4;c.beginPath();c.moveTo(-30,-200);c.quadraticCurveTo(-60,-200,-56+w,-168);c.stroke();c.strokeStyle=INK;P(c,'#a8a4a0',ell(-4,-206,36,17));for(const x of[14,32])P(c,'#443c3a',ell(x,-228,6,7),3);P(c,'#f4f0ec',c=>{c.moveTo(6,-222);c.quadraticCurveTo(30,-232,40,-216);c.lineTo(54,-206);c.quadraticCurveTo(34,-196,12,-202);c.closePath()});P(c,'#f0a0a0',ell(53,-206,4,4),2.4);c.fillStyle=INK;for(const x of[24,36]){c.beginPath();c.arc(x,-215,3,0,TAU);c.fill()}},
 crown:c=>{P(c,'#f4c430',poly(-34,-190,-40,-232,-18,-212,0,-240,18,-212,40,-232,34,-190));for(const[x,q]of[[-18,'#e03a3a'],[0,'#3a8ae0'],[18,'#3ac060']])P(c,q,ell(x,-200,5,5),2.4)}
};

/* ---------- boats. 0,0 = middle at the waterline, about 380 wide ---------- */
const DECK={jon:-22,tube:-12,pontoon:-34,airboat:-26,bass:-28,truck:-58,buggy:-112};
function drawBoat(c,id,x,y,z,t,front){c.save();c.translate(x,y);c.scale(z,z);c.lineJoin='round';
 const sign=(x,y,s,w=74)=>{P(c,'#f4f0e0',box(x-w/2,y-12,w,24,2),3);txt(c,s,x,y,11,'#c0281e','center',0)};
 const B={
 jon(){if(!front){P(c,'#3a3a40',box(-196,-52,22,40,4));P(c,'#c8362c',box(-201,-62,32,18,5));limb(c,'#55555c',5,-184,-14,-184,34);return}
  P(c,'#8f9f98',c=>{c.moveTo(-180,-26);c.lineTo(176,-32);c.quadraticCurveTo(168,14,128,20);c.lineTo(-160,20);c.closePath()});c.fillStyle='#6f7f78';c.fillRect(-168,2,306,6);P(c,'#9aa0a6',c=>{c.save();c.translate(70,-6);c.rotate(-.1);c.rect(-22,-8,44,15);c.restore()},2.6);txt(c,'REEL MESS',-50,-8,22,'#f4e6b0','center',4);
  P(c,'#d83a2c',box(96,-58,54,32,4));P(c,'#f4f0e6',box(92,-68,62,13,4))},
 tube(){if(!front){limb(c,'#8a6a40',4,130,-10,138,-110);drawJunk(c,'can',140,-122,.1,1.2);return}
  P(c,'#2a2a2e',c=>c.roundRect(-150,-24,300,48,24),5);c.strokeStyle='#55555c';c.lineWidth=5;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-120+i*30,-18);c.lineTo(-114+i*30,16);c.stroke()}txt(c,'BIG RIG RADIAL',0,2,20,'#e8e0c8','center',4)},
 pontoon(){if(!front){for(const x of[-160,-60,60,160])limb(c,'#c8ccd0',5,x,-34,x,-292);P(c,'#3a7a5a',box(-186,-312,372,24,6));P(c,'#e8e0c8',c=>{for(let i=0;i<12;i++){c.moveTo(-186+i*31,-290);c.quadraticCurveTo(-170+i*31,-268,-155+i*31,-290)}},3);
   c.lineWidth=7;c.strokeStyle='#d8c8a0';for(const k of[-1,1]){c.beginPath();c.moveTo(k*10,-314);c.quadraticCurveTo(k*46,-326,k*52,-366);c.moveTo(k*36,-330);c.lineTo(k*30,-356);c.moveTo(k*47,-345);c.lineTo(k*70,-358);c.stroke()}c.strokeStyle=INK;return}
  P(c,'#a87a48',box(-196,-38,392,16,3));P(c,'#c8d0d4',box(-186,-20,372,34,17));sign(-120,-54,'NO TRESPASSIN',96);sign(118,-54,'KEEP OUT');sign(0,-3,'SERIOUSLY',66)},
 airboat(){if(!front){c.save();c.translate(-126,-104);P(c,null,ell(0,0,72,72),12);P(c,null,ell(0,0,72,72),6,'#b0b8c0');c.lineWidth=3;for(let i=0;i<6;i++){c.save();c.rotate(i*Math.PI/6);c.beginPath();c.moveTo(-70,0);c.lineTo(70,0);c.stroke();c.restore()}c.rotate(t*26);P(c,'#e8b830',box(-64,-7,128,14,7),3);P(c,'#d83a2c',ell(0,0,11,11));c.restore();for(const x of[-160,-92])limb(c,'#80888e',5,x,-20,-126,-90);P(c,'#3a7ad0',poly(-196,-20,-206,-130,-186,-130,-180,-20));return}
  P(c,'#d85a24',c=>{c.moveTo(-190,-28);c.lineTo(160,-28);c.quadraticCurveTo(200,-26,196,-6);c.lineTo(168,16);c.lineTo(-186,16);c.closePath()});P(c,'#ffd050',poly(-180,-14,60,-14,30,4,-180,4),0);txt(c,'SWAMP THANG',86,-6,20,'#fff','center',4)},
 bass(){if(!front){P(c,'#22242c',box(-206,-66,36,52,8));txt(c,'350',-188,-44,14,'#ff4a3a','center',0);limb(c,'#c8ccd0',4,-140,-24,-140,-170);c.save();c.translate(-138,-168);const w=Math.sin(t*5)*5;P(c,'#2a5ab8',c=>{c.moveTo(0,0);c.quadraticCurveTo(-34,-8+w,-78,4+w);c.lineTo(-78,52+w);c.quadraticCurveTo(-34,40+w,0,48);c.closePath()});drawFish(c,SPECIES[11],-38,26+w*.5,t,{len:52,dir:-1});c.restore();return}
  c.save();c.shadowColor=`hsl(${t*90%360} 100% 60%)`;c.shadowBlur=30;P(c,`hsl(${t*90%360} 100% 60%)`,box(-160,12,300,8,4),0);c.restore();
  P(c,'#b8203a',c=>{c.moveTo(-186,-34);c.lineTo(196,-40);c.quadraticCurveTo(170,6,120,16);c.lineTo(-176,16);c.closePath()});P(c,'#f0c040',poly(-180,-12,150,-20,130,-6,-178,0),0);for(let i=0;i<16;i++){c.fillStyle=`rgba(255,255,255,${.3+.5*Math.abs(Math.sin(t*3+i))})`;c.fillRect(-170+rnd(i)*300,-28+rnd(i+7)*36,3,3)}txt(c,'BASS-ACKWARDS',-14,3,16,'#fff','center',4)},
 truck(){if(!front){P(c,'#2f6ab0',c=>{c.moveTo(66,-62);c.lineTo(78,-148);c.lineTo(150,-148);c.lineTo(178,-92);c.lineTo(178,-62);c.closePath()});P(c,'#bfe4f4',poly(88,-98,94,-136,142,-136,162,-98),3.4);for(const x of[60,72])limb(c,'#c8ccd0',6,x,-60,x,-190);return}
  P(c,'#2f6ab0',box(-196,-74,392,46,8));P(c,'#e8ecf0',box(-196,-52,392,8,0),0);P(c,'#ffe890',box(184,-70,12,18,3),3);for(const x of[-118,118]){drawJunk(c,'tire',x,-8,t*.6,1.45)}P(c,'#f08030',box(-70,-8,140,22,11));txt(c,"DON'T ASK",0,3,16,'#fff','center',4);txt(c,'FLOATS',0,-61,15,'#fff','center',3)},
 buggy(){if(!front){for(const x of[-110,110])limb(c,'#d8a020',8,x,-114,x*.7,-270);limb(c,'#d8a020',8,-77,-270,77,-270);for(let i=0;i<4;i++){P(c,'#ffe890',ell(-54+i*36,-282,13,13));}return}
  P(c,'#4f6a2a',c=>{c.moveTo(-190,-128);c.lineTo(180,-128);c.lineTo(200,-84);c.lineTo(-190,-84);c.closePath()});P(c,'#fff',c=>{c.moveTo(110,-104);for(let i=0;i<7;i++){c.lineTo(118+i*11,-86);c.lineTo(124+i*11,-104)}c.closePath()},3);P(c,'#ff3a2a',ell(150,-116,7,5),3);txt(c,'BUSTED BUDGET',-50,-106,22,'#ffd040','center',5);for(const x of[-122,122]){limb(c,'#777',9,x*.7,-84,x,-30);drawJunk(c,'tire',x,-26,t*.5,2.2)}}};
 B[id]();c.restore()}

/* ---------- places ---------- */
function tree(c,k,x,y,z,t,s){c.save();c.translate(x,y);c.scale(z,z);c.lineJoin='round';const w=Math.sin(t*.8+s)*3;
 if(k=='cypress'||k=='dead'){P(c,k=='dead'?'#2a1a18':'#6a5a44',c=>{c.moveTo(-34,0);c.quadraticCurveTo(-13,-40,-11,-200);c.lineTo(9,-200);c.quadraticCurveTo(12,-40,34,0);c.closePath()});
  for(const q of[-1,1])limb(c,k=='dead'?'#2a1a18':'#6a5a44',7,0,-150-q*12,q*40,-172,q*70,-196+q*10);
  if(k=='cypress'){for(const[a,b,r]of[[-52,-200,40],[50,-208,44],[0,-236,56]])P(c,'#4a7038',ell(a+w,b,r*1.25,r*.62));c.strokeStyle='#8ba077';c.lineWidth=5;for(let i=0;i<9;i++){const a=-92+i*23,l=34+rnd(s+i)*52;c.beginPath();c.moveTo(a+w,-190+Math.abs(i-4)*-3);c.quadraticCurveTo(a+w*2,-180+l*.5,a+w*3,-186+l);c.stroke()}c.strokeStyle=INK}}
 if(k=='pine'){P(c,'#6a4a2c',box(-7,-60,14,60,2));for(let i=0;i<4;i++)P(c,i%2?'#3a6a3a':'#447a42',poly(-52+i*11,-40-i*42,w*.4*i,-116-i*42,52-i*11,-40-i*42))}
 if(k=='palm'){c.lineCap='round';for(const[l,col]of[[21,INK],[14,'#a07a4c']]){c.lineWidth=l;c.strokeStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-90,16+w,-190);c.stroke()}for(let i=0;i<7;i++){c.save();c.translate(16+w,-190);c.rotate(-2.9+i*.5+w*.01);P(c,i%2?'#4f9a48':'#3f8440',c=>{c.moveTo(0,0);c.quadraticCurveTo(44,-26,88,10);c.quadraticCurveTo(44,4,0,0)},3.6);c.restore()}for(const q of[-6,8])P(c,'#7a4a24',ell(16+w+q,-184,8,8),3)}
 if(k=='oak'){P(c,'#6a4a2c',c=>{c.moveTo(-16,0);c.lineTo(-8,-90);c.lineTo(10,-90);c.lineTo(18,0);c.closePath()});for(const[a,b,r]of[[-38,-104,38],[38,-106,40],[0,-140,48]])P(c,'#5a8a3c',ell(a+w*.5,b,r,r*.8));P(c,'#6fa048',ell(-6,-150,26,14),0)}
 c.restore()}
function trailer(c,x,y,z,col,sunk){c.save();c.translate(x,y);c.scale(z,z);c.rotate(sunk?.09:0);c.lineJoin='round';P(c,'#777',box(-104,-14,208,10,2),3);P(c,col,box(-120,-94,240,82,8));P(c,shade(col,.8),c=>c.rect(-118,-44,236,12),0);P(c,'#b8bcc0',poly(-126,-92,-116,-106,116,-106,126,-92));P(c,'#bfe4ee',box(-98,-80,44,30,3),3);P(c,'#ffe8a0',box(52,-80,44,30,3),3);P(c,'#8a5a34',box(-22,-80,34,66,3),3);P(c,'#ffd040',ell(5,-46,3,3),2);c.lineWidth=2;c.beginPath();c.moveTo(-76,-80);c.lineTo(-76,-50);c.moveTo(74,-80);c.lineTo(74,-50);c.stroke();for(let i=0;i<3;i++)P(c,'#a0744a',box(-28-i*3,-12+i*5,46+i*6,6,1),2.6);c.restore()}
function cloud(c,x,y,z,col='#fff'){c.save();c.translate(x,y);c.scale(z,z);c.fillStyle=col;c.beginPath();for(const[a,b,r]of[[-44,4,26],[-14,-12,34],[24,-6,30],[52,6,20]]){c.moveTo(a+r,b);c.arc(a,b,r,0,TAU)}c.rect(-60,2,124,24);c.fill();c.restore()}
const SCENE_TREE={farm:'oak',pines:'pine',cypress:'cypress',beach:'palm',night:'cypress',trailers:'oak',spring:'palm',dead:'dead'};
function drawSky(c,a,W,y0,t){ // y0 = screen height of the waterline
 const g=c.createLinearGradient(0,y0-900,0,y0);g.addColorStop(0,a.sky[0]);g.addColorStop(1,a.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,Math.max(0,y0)+2);
 const night=a.scene=='night',dead=a.scene=='dead';
 if(night)for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,230,${.3+.6*Math.abs(Math.sin(t+i))})`;c.fillRect(rnd(i)*W,y0-1000+rnd(i+99)*820,3,3)}
 const sx=W*.78,sy=y0-560;c.fillStyle=night?'rgba(240,240,255,.15)':'rgba(255,245,200,.25)';for(const r of[110,80]){c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill()}P(c,night?'#f4f0d8':dead?'#ff9050':'#ffec90',ell(sx,sy,54,54),0);
 for(let i=0;i<6;i++)cloud(c,((rnd(i+3)*1.4*W+t*(5+i*2))%(W+300))-150,y0-300-rnd(i)*620,.8+rnd(i+8)*.8,night?'rgba(120,110,170,.45)':dead?'rgba(60,20,30,.5)':'rgba(255,255,255,.85)');
 if(y0<-20)return;
 // far shore
 const far=night?'#2c2a4c':dead?'#451c20':shade(a.scene=='beach'?'#8ec8b0':'#86a870',.95);c.fillStyle=far;c.beginPath();c.moveTo(0,y0);for(let x=0;x<=W+40;x+=40)c.lineTo(x,y0-64-rnd(Math.floor(x/40)+a.depth)*46);c.lineTo(W,y0);c.fill();
 c.save();if(night){c.filter='none'}
 const n=Math.ceil(W/150);for(let i=0;i<=n;i++){const x=i*150+rnd(i+a.depth)*60-20;if(Math.abs(x-W/2)<120&&a.scene!='cypress')continue;tree(c,SCENE_TREE[a.scene],x,y0+4,.62+rnd(i+5)*.4,t,i)}
 const L=W/2-Math.min(W*.36,300),R=W/2+Math.min(W*.36,300);
 if(a.scene=='farm'){c.save();c.translate(L,y0);c.scale(.75,.75);P(c,'#b8382c',poly(-70,0,-70,-90,-40,-136,40,-136,70,-90,70,0));P(c,'#fff',box(-24,-58,48,58,1),3);c.lineWidth=4;c.beginPath();c.moveTo(-24,-58);c.lineTo(24,0);c.moveTo(24,-58);c.lineTo(-24,0);c.stroke();c.restore();for(let i=0;i<5;i++){P(c,'#e0d0b0',box(R-70+i*34,y0-40,8,40,1),3);if(i<4)P(c,'#e0d0b0',box(R-66+i*34,y0-30,32,6,1),2.4)}}
 if(a.scene=='pines'){for(const x of[L-10,L+160])limb(c,'#c8b890',5,x,y0,x,y0-120);P(c,'#f0c030',box(L-14,y0-136,180,34,3));txt(c,'BASS OR BUST OPEN',L+76,y0-119,16,'#a02018','center',0);trailer(c,R,y0,.6,'#a8d0c0')}
 if(a.scene=='beach'){P(c,'#a07a4c',box(R-90,y0-66,W-R+140,14,2));for(let x=R-80;x<W+20;x+=56)P(c,'#8a6438',box(x,y0-54,12,60,1),3);for(let i=0;i<4;i++){const x=R-60+i*44,b=Math.sin(t*3+i)*2;P(c,['#f06a8a','#40b8d8','#f0c040','#7ad06a'][i],box(x-9,y0-98+b,18,30,5),3);P(c,'#f8b898',ell(x,y0-108+b,10,10),3);P(c,'#f4e8c0',ell(x,y0-116+b,15,4),2.6)}}
 if(a.scene=='night'){c.save();c.translate(L,y0-6);P(c,'#c87838',ell(0,-38,32,34));P(c,'#c87838',poly(-12,-70,12,-70,6,-92,-6,-92));c.lineWidth=7;c.beginPath();c.moveTo(4,-90);c.quadraticCurveTo(50,-110,56,-50);c.stroke();P(c,'#d8f0f0',box(46,-44,22,38,4),3);P(c,'#ff9030',ell(0,-2,30,8+Math.sin(t*9)*2),0);c.restore();for(let i=0;i<14;i++){const q=.5+.5*Math.sin(t*2+i*2);c.fillStyle=`rgba(230,255,120,${q})`;c.beginPath();c.arc((rnd(i)*W+Math.sin(t*.5+i)*30),y0-40-rnd(i+30)*200,3.4,0,TAU);c.fill()}}
 if(a.scene=='trailers'){trailer(c,L,y0+34,.85,'#e8b0a0',1);trailer(c,R,y0+44,.8,'#a0c8d8',1)}
 if(a.scene=='spring'){for(const[x,z]of[[L-30,1.2],[R+20,1]]){P(c,'#b8b0a0',ell(x,y0,80*z,42*z));P(c,'#d0c8b8',ell(x-10,y0-16,40*z,14*z),0)}}
 if(a.scene=='dead'&&Math.sin(t*1.7)>.985){c.fillStyle='rgba(255,220,200,.35)';c.fillRect(0,0,W,y0)}
 c.restore();
}
function waves(c,W,y,t,col,amp=6){c.beginPath();c.moveTo(0,y+50);for(let x=0;x<=W+20;x+=20)c.lineTo(x,y+Math.sin(x*.025+t*2)*amp);c.lineTo(W,y+50);c.closePath();c.fillStyle=col;c.fill()}
function deepProp(c,k,x,y,z,t){c.save();c.translate(x,y);c.scale(z,z);c.lineJoin='round';c.globalAlpha=.5;
 k%=7;if(k==0){c.rotate(.2);P(c,'#a84a34',c=>{c.moveTo(-80,0);c.lineTo(-80,-30);c.lineTo(-20,-34);c.lineTo(0,-64);c.lineTo(46,-64);c.lineTo(62,-32);c.lineTo(82,-28);c.lineTo(82,0);c.closePath()});P(c,'#5a7a80',poly(-8,-34,6,-56,40,-56,50,-34),3);for(const q of[-48,48])drawJunk(c,'tire',q,2,0,.7)}
 if(k==1){c.rotate(-.15);P(c,'#8a6a88',box(-70,-44,140,38,12));P(c,'#a080a0',box(-60,-22,120,24,8));for(const q of[-1,1])P(c,'#8a6a88',box(q*70-14,-34,28,38,10))}
 if(k==2){c.globalAlpha=.28;for(let i=0;i<3;i++)P(c,'#6a5a48',ell(-34+i*34,-i%2*16,36,26))}
 if(k==3)drawJunk(c,'tire',0,0,.4,1.3);
 if(k==4){c.rotate(.3);P(c,'#c8c8c0',box(-30,-80,60,90,5));c.lineWidth=3;c.beginPath();c.moveTo(-30,-48);c.lineTo(30,-48);c.stroke();P(c,'#777',box(16,-70,6,16,2),2)}
 if(k==5){for(let i=0;i<6;i++){c.strokeStyle=i%2?'#4a7a3a':'#5a8a44';c.lineWidth=9;c.beginPath();c.moveTo(-36+i*14,20);c.quadraticCurveTo(-50+i*16+Math.sin(t+i)*10,-40,-30+i*13+Math.sin(t+i)*18,-90-i%3*16);c.stroke()}}
 if(k==6){c.rotate(-.3);limb(c,'#6a4a2c',16,-90,0,90,-14);limb(c,'#6a4a2c',8,20,-8,50,-50)}
 c.restore()}
