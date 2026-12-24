// All sound is made on the spot: plucked banjo strings, a stompin' bass and cartoon effects.
const Snd={ctx:null,mus:null,fx:null,lp:null,step:0,next:0,mood:'camp',
 start(){ if(this.ctx){if(this.ctx.state=='suspended')this.ctx.resume();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const x=this.ctx=new A();
  this.lp=x.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=9000;this.mus=x.createGain();this.fx=x.createGain();this.mus.connect(this.lp);this.lp.connect(x.destination);this.fx.connect(x.destination);
  this.noise=x.createBuffer(1,x.sampleRate,x.sampleRate);const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  this.str={};this.vol();this.next=x.currentTime+.1;setInterval(()=>this.tick(),60)},
 vol(){if(this.ctx){this.mus.gain.value=S.set.music*.22;this.fx.gain.value=S.set.sound*.5}},
 string(m){ if(this.str[m])return this.str[m];const x=this.ctx,sr=x.sampleRate,f=440*Math.pow(2,(m-69)/12),n=Math.round(sr/f),b=x.createBuffer(1,sr*1.1|0,sr),d=b.getChannelData(0),r=new Float32Array(n);
  for(let i=0;i<n;i++)r[i]=Math.random()*2-1;for(let i=0,j=0;i<d.length;i++){const k=(j+1)%n;d[i]=r[j];r[j]=(r[j]+r[k])*.4965;j=k}return this.str[m]=b},
 pluck(m,when,g=.6){const x=this.ctx,s=x.createBufferSource(),v=x.createGain();s.buffer=this.string(m);v.gain.value=g;s.connect(v);v.connect(this.mus);s.start(when)},
 tick(){const x=this.ctx;if(x.state!='running'||document.hidden){this.next=x.currentTime+.1;return}
  const fast=this.mood=='chop'?1.25:this.mood=='deep'?.92:1, dt=60/132/2/fast;
  // G G C G / G G D D / C C G G / D C G G, forward banjo roll
  const ch=[0,0,5,0,0,0,7,7,5,5,0,0,7,5,0,0],roll=[0,7,12,16,7,12,16,19];
  while(this.next<x.currentTime+.25){const bar=(this.step>>3)%16,b=this.step%8,r=55+ch[bar];let n=r+roll[(b*(bar%4==3?3:1)+(bar%2?2:0))%8];if(b==3&&bar%2)n+=2;
   if(this.mood!='camp'||b!=6)this.pluck(n,this.next+(b%2?dt*.12:0),b%4==0?.7:.45);
   if(b%4==0)this.pluck(r-(b?17:12)-(b?0:12)+ (b?0:0),this.next,.9);
   if(b%4==2&&this.mood!='deep')this.hiss(this.next,.05,.16,2600,this.mus);
   if(b==0&&bar%8==7)this.pluck(r+24,this.next+dt,.5);
   this.next+=dt;this.step++}},
 hiss(at,len,g,f,out,to){const x=this.ctx,s=x.createBufferSource(),v=x.createGain(),q=x.createBiquadFilter();s.buffer=this.noise;q.type='bandpass';q.frequency.setValueAtTime(f,at);if(to)q.frequency.exponentialRampToValueAtTime(to,at+len);v.gain.setValueAtTime(g,at);v.gain.exponentialRampToValueAtTime(.001,at+len);s.connect(q);q.connect(v);v.connect(out||this.fx);s.start(at,Math.random()*.4,len+.05)},
 tone(f,to,len,g=.3,type='square',d=0){const x=this.ctx,o=x.createOscillator(),v=x.createGain(),at=x.currentTime+d;o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),at+len);v.gain.setValueAtTime(g,at);v.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(v);v.connect(this.fx);o.start(at);o.stop(at+len+.02)},
 under(on){if(this.ctx)this.lp.frequency.setTargetAtTime(on?650:9000,this.ctx.currentTime,.25)},
 play(k,n=0){ if(!this.ctx||this.ctx.state!='running')return;const t=this.ctx.currentTime;
  ({click:()=>this.tone(500,260,.06,.25),
   splash:()=>{this.hiss(t,.6,1.2,1400,null,300)},cast:()=>this.hiss(t,.35,.8,500,null,3000),
   hook:()=>{this.tone(300+n*22,620+n*26,.1,.3,'triangle')},bite:()=>{this.tone(160,60,.3,.6,'sawtooth');this.hiss(t,.12,.9,2200)},
   bump:()=>this.tone(190,80,.16,.5,'triangle'),swipe:()=>this.hiss(t,.12,.4,3000,null,900),
   chop:()=>{this.hiss(t,.09,1,1800+n*120);this.tone(240+n*40,90,.12,.4,'triangle')},fry:()=>this.hiss(t,.4,.25,6000),
   boom:()=>{this.hiss(t,1.1,2.2,260,null,60);this.tone(110,28,.8,.9,'sine')},
   cash:()=>{this.tone(1200,1300,.07,.2);this.tone(1700,1750,.16,.2,'square',.07)},combo:()=>{for(let i=0;i<3;i++)this.tone(520+i*130+n*30,560+i*130+n*30,.09,.22,'square',i*.06)},
   yee:()=>{this.tone(300,900,.28,.4,'sawtooth');this.tone(900,420,.4,.35,'sawtooth',.28)},miss:()=>this.tone(300,120,.3,.25,'triangle'),
   chest:()=>[0,4,7,12].forEach((m,i)=>this.tone(520*Math.pow(2,m/12),520*Math.pow(2,m/12),.14,.25,'triangle',i*.08)),
   bird:()=>{this.tone(700,300,.2,.35,'sawtooth');this.tone(650,280,.2,.3,'sawtooth',.2)},thunder:()=>this.hiss(t,1.4,1.4,180,null,50)}[k]||(()=>{}))()},
 say(line){ if(S.set.voice&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(line);u.rate=.95;u.pitch=.6;u.volume=S.set.sound;speechSynthesis.speak(u)}}
};
