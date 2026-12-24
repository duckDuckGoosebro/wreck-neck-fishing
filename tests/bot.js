// Test robot: plays the game by itself. Paste into the browser console on the title screen, then run career(20000) to see how many casts the story takes.
window.requestAnimationFrame=()=>0; // the bot owns the clock
window.bot=function(until,max=9000,skill=.8){let n=0;ptr.touch=false;
 while(G&&G.phase!=until&&G.phase!='done'&&n++<max){const h=G.hook;
  if(G.phase=='ready')doCast();
  if(G.phase=='dive'){ptr.moved=true;let best=h.x,bs=1e9;for(let x=LX+20;x<LX+LW;x+=30){let c=Math.abs(x-h.x)*.4;for(const e of G.ents)if(!e.gone&&e.y>h.y-20&&e.y<h.y+330){const d=Math.abs(e.x+(e.dir||0)*(e.v||0)*.3-x);if(d<(e.len||60)*.6+34)c+=600-(e.y-h.y)}if(c<bs){bs=c;best=x}}ptr.x=best;const near=G.ents.some(e=>!e.gone&&e.y>h.y&&e.y<h.y+90&&hit({...e,y:h.y}));ptr.down=near}
  if(G.phase=='reel'){ptr.down=false;ptr.moved=true;const c=G.ents.filter(e=>!e.gone&&(e.chest||e.s&&e.s.tough<=G.g.barb)&&e.y<h.y-10&&e.y>h.y-420).sort((a,b)=>(Math.abs(a.x-h.x)+(h.y-a.y)*.5)-(Math.abs(b.x-h.x)+(h.y-b.y)*.5))[0];ptr.x=c?c.x:W/2}
  if(G.phase=='fling'&&n%9==0){const a=G.air.filter(a=>!a.gone&&!a.food&&!a.half&&!(a.dl>0)&&(!a.bad||a.bad=='rocket')&&a.y<H*.7);if(a.length&&Math.random()<skill){ptr.down=true;const q=a[0],r=a[1]||{x:q.x+80,y:q.y};swipe(q.x-40,q.y,q.x+20,q.y);swipe(q.x,q.y,r.x,r.y);ptr.x=r.x;ptr.y=r.y}}
  update(1/60)}
 return [G&&G.phase,n]};
window.career=function(ms=20000){showResults=()=>{};Snd.play=()=>{};const t0=performance.now(),log=[];S=NEW();let c=0;const seen={};
 while(performance.now()-t0<ms&&c<400){S.area=S.areas[S.areas.length-1];const cap=gear().line;startTrip();const mx=G.lim;bot('x',20000,.75);c++;G.lim>0&&(window.pr=(window.pr||[])).push(G.maxd/mx);if(c%10==1)log.push([c,S.area,mx,Math.round(G.maxd),G.caught.length,G.money,S.money].join(' '));
  for(const b of BRAGS)if(!S.brags.includes(b.id)&&b.test(S)){S.brags.push(b.id);S.money+=b.pay}
  for(let k=0;k<30;k++){const n=AREAS[S.areas.length];if(n&&gear().line>=AREAS[S.areas.length-1].depth*.95){if(needBoat(n)){const q=BOATS.find(b=>b.id==n.boat);if(S.money>=q.cost){S.money-=q.cost;S.boats.push(q.id);S.boat=q.id;continue}}else if(S.money>=n.cost){S.money-=n.cost;S.areas.push(n.id);log.push('--> '+n.id+' at cast '+c);break}}
   const o=UPG.filter(u=>S.up[u.id]<u.max).map(u=>[upCost(u)*(u.id=='line'?.6:u.id=='cap'?.8:1),()=>{const p=upCost(u);if(S.money<p)return 0;S.money-=p;S.up[u.id]++;return 1}]).concat(CAMP.filter(x=>(S.camp[x.id]||0)<3).map(x=>{const l=S.camp[x.id]||0,p=campCost(x,l);return[p*1.2,()=>{if(S.money<p)return 0;S.money-=p;S.camp[x.id]=l+1;return 1}]})).sort((a,b)=>a[0]-b[0]);if(!o.length||!o[0][1]())break}
  if(BOSSES.every(b=>S.book[b.id])){log.push('WON at '+c);break}}
 return{log,c,up:S.up,book:bookCount(S),camp:S.camp,err:null}}
window.scene=function(id,phase,boat,frames=0){S=NEW();S.casts=9;S.up={line:16,cap:9,barb:3,blade:4,motor:4,drill:4,weight:4,bait:4};S.area=id;S.boat=boat||'jon';startTrip();if(phase=='ready'){update(1/60)}else{bot(phase=='dive'?'dive':phase);for(let i=0;i<frames&&G.phase==phase;i++)bot('zz',1,1)}ptr.down=false;render();$('#title').hidden=true;return[G.phase,Math.round(G.hook.y/PX),G.caught.length]}
window.boss=function(i,fr){scene('hole','ready','buggy');G.caught=[{s:BOSSES[i],lb:900,a:0,o:0},...AREAS[7].fish.slice(3,24).map(s=>({s,lb:5,a:0,o:1}))];for(let k=0;k<110;k++)addPile(pick(FOOD));startFling();G.waves.unshift(G.waves.pop());for(let k=0;k<fr;k++)bot('zz',1,.9);render();return G.money}
