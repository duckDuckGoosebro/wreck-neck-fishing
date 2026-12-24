// All the words and numbers. Species line: Name:shape:colour:second colour:length:flags
// flags: tN = needs barb level N, h hat, s shades, m moustache, g glows, 3 third eye, b big teeth
const FISH_TEXT = {
pond: `Bluegill:pan:#4a82b5:#f2a33c:58:
Pumpkinseed:pan:#d98a2b:#58b0a0:56:
Golden Shiner:bass:#d8b23a:#f5e6a0:52:
Tadpole Named Kevin:frog:#5a6b3a:#a8b56a:44:
Green Sunfish:pan:#5c8a3a:#e0c050:60:
Crawdad:craw:#b8402a:#e88050:56:
Black Crappie:pan:#6b7565:#dfe4cf:66:
Bullfrog:frog:#5f8f35:#d6d982:64:
Yellow Perch:bass:#d9b030:#4d6b30:66:
Mud Minnow:bass:#8a6b45:#c9ac7c:46:
Redear Sunfish:pan:#8d9a55:#e05a3a:66:
Largemouth Bass:bass:#5f8a3c:#e9e6bd:92:
Pond Slider:turt:#4f7a3a:#d9c04a:74:
Yellow Bullhead:cat:#a8893a:#f0dfa0:80:m
Brown Bullhead:cat:#7a5636:#d9bd92:84:m
Grass Carp:bass:#93995c:#e5dfb0:104:
Goldfish Somebody Flushed:pan:#f58220:#ffd070:70:
Softshell Turtle:turt:#8a7a4a:#c9b887:88:
Church Picnic Bass:bass:#4f8f5a:#f4efc6:102:h
Snapping Turtle:turt:#5a5238:#a39058:98:t1b
Koi That Got Loose:pan:#f4f0e6:#e8502a:88:
Water Snake:eel:#6b4a30:#b99058:108:t1
Chain Pickerel:gar:#6f8f35:#dfd98a:108:b
Uncle Dale's Carp:bass:#b08540:#f0d9a0:122:h
Whiskered Mudcat:cat:#59482f:#c4a777:132:m
Ol' One-Eye the Pond King:bass:#2f5f38:#e8d27a:178:t2hm`,
lake: `Spotted Bass:bass:#6a9148:#eef0cf:78:
White Crappie:pan:#c9d2cc:#6d7f78:66:
Warmouth:pan:#8b6a32:#d9b060:64:
Redbreast Sunfish:pan:#5f8a9a:#ef7a2a:64:
Threadfin Shad:bass:#b9cbd6:#f4f7f8:50:
Bowfin:gar:#5d7a45:#b9c98a:100:b
White Catfish:cat:#8fa0ac:#f1f3f0:90:m
Flier:pan:#a8b05c:#60733a:60:
Sunshine Bass:bass:#d9dfe0:#4f5c62:88:
Channel Catfish:cat:#6f8290:#e8ecea:106:m
Longnose Gar:gar:#8a9a5f:#e4e1b8:128:b
Florida Bass:bass:#3f7a44:#ece7b8:112:
Tournament Bass:bass:#4f9148:#fff0b0:116:s
Lake Eel:eel:#5e5638:#b0a26a:110:
Cooter Turtle:turt:#3f5a34:#e4c94a:92:
Tilapia Out Of Place:pan:#8c94a5:#d7dbe3:84:
Bass With a Boat Payment:bass:#7a8f3c:#f3e8a5:118:h
Common Carp:bass:#b58a42:#ead29a:118:
Trucker Catfish:cat:#54606b:#cfd6d6:124:hm
Alligator Gar Pup:gar:#6f7d50:#d5d3a3:140:t2b
Blue Catfish:cat:#5a7f9f:#e0e9ec:138:m
Grumpy Snapper Turtle:turt:#4f4a35:#a89a5f:116:t2b
Sponsored Bass:bass:#c43a2f:#f6e6a8:126:hs
Striped Bass:bass:#aab9bf:#f3f5f3:136:
Flathead Catfish:cat:#8a6d3b:#e2cd98:164:t2m
Big Rhonda the Tournament Ender:bass:#3c6f3f:#ffe089:214:t3hs`,
glades: `Peacock Bass:bass:#e0b52a:#e0562a:88:
Oscar:pan:#3f3a35:#f0702a:78:
Mayan Cichlid:pan:#d8a53a:#d63f3a:70:
Walking Catfish:cat:#5c5148:#b9a994:86:m
Armored Catfish:cat:#4a4030:#8d7a55:84:
Florida Gar:gar:#6a7a3f:#d9d398:112:b
Pig Frog:frog:#5a7a30:#e0dd90:70:
Swamp Eel:eel:#6a5030:#c0a060:112:
Jaguar Cichlid:pan:#d8d0a8:#3f352a:82:b
Mudfish:bass:#6c6440:#b8ac74:96:
Cottonmouth:eel:#4a4232:#8f8468:124:t2b
Peninsula Cooter:turt:#46602f:#e8d050:94:
Snakehead:gar:#7a5f3a:#c9b27a:118:b
Baby Gator:gator:#6f8a3f:#d8d98f:110:t2
Grass Shrimp:craw:#9fb880:#dfeac0:54:
Clown Knifefish:eel:#b7c0c4:#3a4348:112:
Swamp Softshell:turt:#7d7448:#c7b77c:104:
Moss-Backed Bass:bass:#3f6a38:#bcd07a:124:
Tegu Taking a Dip:gator:#45484a:#dcdcd0:128:t2
Pacu With People Teeth:pan:#5f656a:#d8483a:108:b
Burmese Python:eel:#a8834a:#5a4024:172:t3
Shades Gator:gator:#5a7d38:#d5d888:166:t3s
Arapaima:gar:#5a7a6a:#c8483a:184:t3
Bull Gator:gator:#46602f:#c4c47a:192:t3b
Gator in a Trucker Hat:gator:#577a35:#dbdc92:200:t3h
Swamp Donkey the Gator King:gator:#39502a:#e0c65a:260:t4hs`,
gulf: `Pinfish:pan:#a9c4c8:#e8d25a:58:
Mullet (The Fish Kind):bass:#9aa9ae:#eef2f2:84:h
Sheepshead:pan:#d9dcd8:#3a3f42:92:b
Pompano:pan:#c9d8dc:#f0d048:78:
Spotted Seatrout:bass:#a8b4b0:#eef0ea:96:
Blue Crab:crab:#3f78a8:#d8604a:78:
Redfish:bass:#cf6a3a:#f6dcc0:112:
Flounder:ray:#9a8258:#d9c69a:84:
Lizardfish:gar:#a89468:#e6dab4:86:b
Hardhead Catfish:cat:#8496a0:#eef0ee:92:m
Ladyfish:gar:#b8c8ce:#f4f8f8:104:
Snook:bass:#c9b45a:#f4efcf:124:
Red Snapper:pan:#d8483f:#f6b8a8:106:
Stingray:ray:#8a7455:#e6d8b8:118:t2
Pufferfish:puff:#d9c06a:#f8f2d8:74:
Stone Crab:crab:#a8503a:#2f2624:88:
King Mackerel:gar:#6f8fa8:#eef4f6:142:b
Cobia:shark:#6a5a48:#e4dac8:142:
Bonnethead Shark:shark:#8d9a9f:#f0f2f0:140:t3
Loggerhead Turtle:turt:#a86a38:#e8c888:134:t3
Tarpon:bass:#a4b8c0:#f4f8f8:176:t3
Barracuda:gar:#8fa4ac:#eef2f2:164:t3b
Tourist's Lost Lobster:craw:#e04a2a:#ff9a6a:98:s
Hammerhead:shark:#7f8f98:#eef1f1:198:t4b
Bull Shark:shark:#77858c:#f2f3f0:206:t4b
Goliath Grouper Named Gary:pan:#8a7a45:#dcc98a:270:t4hm`,
cove: `Moon Shiner:bass:#c8d8f0:#f0f4ff:62:g
Corn Mash Minnow:bass:#e4c24a:#fff0b0:54:
Tipsy Tilapia:pan:#8fa078:#e0e4b8:82:3
Mason Jarfish:puff:#a8d8d8:#eafafa:78:g
Bootleg Bream:pan:#5a4a7a:#c8a8e8:76:
Hiccup Frog:frog:#6fa04a:#e4f0a0:72:
Copperline Catfish:cat:#b8683a:#f0b888:104:m
Still Eel:eel:#8a5a3a:#e0a868:120:
Proof Pike:gar:#7f9a5a:#eaf0b8:126:b
Barrel-Aged Bass:bass:#7a4a28:#d8a868:118:h
Revenuer Ray:ray:#4a5a78:#c8d0e8:122:s
Bathtub Ginfish:pan:#a8c8e8:#ffffff:88:
Corked Crab:crab:#9a7a4a:#e8d0a0:88:
White Lightnin' Eel:eel:#e8f0ff:#8ab8ff:136:t3g
Sloshed Softshell:turt:#7a8a4a:#d0d890:110:
Hooch Hound Catfish:cat:#4a3f35:#b8a890:132:hm
Lost Cousin Carp:bass:#a88a5a:#e8d8a8:126:hs
Ammo Can Crawdad:craw:#5f6b3a:#b8c070:98:t3
Bayou Banshee:squid:#b8a0e0:#f0e8ff:132:g
Firefly Perch:pan:#c8d040:#fff890:86:g
Swamp Gas Puffer:puff:#8fc048:#e8ff98:104:g
Hundred Proof Gar:gar:#c0a040:#fff0a8:168:t4b
Moss Man's Turtle:turt:#3a5a35:#90b860:150:t4
Cork Popper Shark:shark:#6a5a7a:#d8c8e8:190:t4
Grandpappy's Gator:gator:#6a6a4a:#d0d0a0:220:t4hm
The Midnight Mudcat:cat:#2a2a48:#8a90e0:262:t5gm`,
park: `Two-Headed Tilapia:pan:#8aa86a:#e0f0a0:86:3
Radioactive Bluegill:pan:#6ae04a:#e0ffa0:72:g3
Couch Cushion Cat:cat:#a86a5a:#e8b8a0:110:m
Satellite Dishfish:ray:#c8ccd0:#ffffff:104:
Carburetor Crab:crab:#6a7078:#d08040:96:
Septic Sucker:bass:#7a6a35:#c8b868:102:
Shag Carpet Eel:eel:#d07a3a:#f0c050:132:
Three-Eyed Bass:bass:#5a9a5a:#e0f0a8:120:3
Extension Cord Eel:eel:#f07a28:#ffc080:140:t4g
Hubcap Flounder:ray:#a0a8b0:#e8ecf0:98:
Lawn Flamingofish:pan:#f078a8:#ffd0e0:92:
Mobile Home Hermit:crab:#d8c8a0:#8ab8d0:108:h
Microwave Puffer:puff:#e0e0d8:#7af07a:96:g
Runoff Redfish:bass:#e06a4a:#a0f060:128:3
Pickup Pickerel:gar:#c83a30:#e8e0d0:146:b
Swamp Cooler Squid:squid:#7ab0c0:#e0f4f8:130:
Bug Zapper Jelly:squid:#a060f0:#e0c0ff:112:g
Repo Man Ray:ray:#3a3a42:#b0b0b8:136:s
Double-Wide Grouper:pan:#8a8a5a:#e0dca8:178:t4h
Rust Bucket Turtle:turt:#a85a30:#e09a58:140:t4
Toaster Shark:shark:#b0b4b8:#f0a040:182:t5b
Mutant Mullet:bass:#a0c86a:#f0ffc0:146:h3
Glow Gator:gator:#58c848:#d8ff90:226:t5g
Trailer Hitch Hammerhead:shark:#5a6a78:#d0d8e0:220:t5b
Tornado Tuna:bass:#5a78a8:#d8e4f4:204:t5
The Landlord:gator:#8a4a78:#e8b0d8:290:t5hsb3`,
spring: `Spring Minnow:bass:#a8e0e8:#f0ffff:50:
Glass Shrimp:craw:#c0e8f0:#ffffff:58:g
Blind Cave Crawdad:craw:#f0e4e0:#ffc8c0:72:
Mermaid's Hairbrush:squid:#58c0a8:#d0fff0:98:
Crystal Bass:bass:#80c8e0:#f0fcff:112:
Lantern Bream:pan:#f0c040:#fff4b0:80:g
Cave Catfish:cat:#d8c8c8:#fff4f4:122:m
Manatee-Shaped Carp:bass:#98a0a4:#d0d8d8:150:
Stalactite Gar:gar:#a89a88:#e8dcc8:148:b
Ghost Turtle:turt:#d0e8e8:#ffffff:120:g
Echo Eel:eel:#6a80c0:#c8d8ff:140:g
Limestone Crab:crab:#d8ccb0:#fff4dc:104:
Neon Shiner:bass:#28d8e8:#ff58b0:74:g
Scuba Steve's Regret:shark:#4a6a80:#c8dce8:176:t5b
Diver's Lost Puffer:puff:#e8a058:#ffe8c8:104:s
Aquifer Angler:pan:#3a3f5a:#90a0e0:124:gb
Jelly Lamp:squid:#ff8848:#ffe0a0:118:g
Fossil Fish:bass:#b8a078:#f0e0b8:154:t5
Deep Sturgeon:shark:#7a7a68:#d8d8c0:202:t5m
Glowbelly Ray:ray:#2a4a78:#60f0ff:158:g
Cavern Conger:eel:#705878:#d8b8e8:190:t5b
Prehistoric Snapper:turt:#4a5040:#98a878:190:t6b
Moonlit Mudcat:cat:#6878a8:#d8e0ff:200:t5gm
Megalodon's Nephew:shark:#586878:#d8e0e8:246:t6b
Blind Cave Gator:gator:#e8e4d8:#ffffff:250:t6s
Chupa-Carpa:bass:#48a878:#c0ffb8:290:t6gb3`,
hole: `Sinner Shiner:bass:#e05030:#ffc070:66:g
Brimstone Bream:pan:#c03828:#ffb040:90:g
Hush Puppyfish:puff:#d8a050:#ffe8b8:86:
Judgment Day Jelly:squid:#f04848:#ffc0a0:122:g
Pitchfork Pike:gar:#902828:#f0a070:156:b
Hellbender:gator:#6a4038:#c89078:150:
Lava Lamp Eel:eel:#ff6a28:#ffe058:150:g
Tax Man Ray:ray:#484850:#c0c0c8:150:s
Bad Decision Bass:bass:#a04878:#ffb8d8:140:hs
Casket Crab:crab:#584038:#c8a080:124:
Ex-Wife Barracuda:gar:#c86a90:#ffd8e4:184:t5b
Bail Bond Bowfin:gar:#4a7058:#b0d8b8:162:h
Voodoo Catfish:cat:#583878:#d0a0ff:176:gm
Preacher Turtle:turt:#303038:#e8e8e8:160:h
Boogeyman Frog:frog:#387048:#d0ff70:130:g3
Thunder Eel:eel:#4858c8:#fff068:196:t5g
Hungover Hammerhead:shark:#788890:#e8ecd0:230:t6s
Bayou Phantom:squid:#d8d8f8:#ffffff:190:g
Coffin Nail Gar:gar:#707880:#d8dce0:222:t6b
Possum Shark:shark:#a8a8a8:#f8e8e8:226:t6b
Rapture Ray:ray:#e8d078:#ffffff:216:t6g
Dynamite Dace:bass:#d83030:#fff0c0:130:h
Two-Ton Tina:cat:#887058:#f0d8b0:270:t6m
Mama Gator:gator:#506838:#e0e0a0:280:t6b
Granddaddy Cottonmouth:eel:#383028:#a89878:280:t6b
Death Roll Dwayne:gator:#882828:#f0b070:310:t6hsb`
};
// The three legends that finish the story. Depth in feet.
const BOSSES = [
 {id:'boss0',name:"Ol' Chompers",shape:'gator',c1:'#3d5c28',c2:'#e8d86a',len:380,fl:'hsb',hp:12,v:15000,depth:700,line:"That gator's bigger than my truck!"},
 {id:'boss1',name:'Big Earl the Truck-Eatin\' Catfish',shape:'cat',c1:'#5a4a5c',c2:'#e0c8a0',len:400,fl:'mh',hp:16,v:30000,depth:1050,line:"He swallered a whole Ford!"},
 {id:'boss2',name:'BASSZILLA',shape:'bass',c1:'#2f7a3a',c2:'#d8ff70',len:430,fl:'gbz',hp:22,v:60000,depth:1400,line:"Lord have mercy, it's got SPIKES!"}
];
// Not a fish: he walks the shoreline and gets spotted, never caught.
const APE={name:'The Skunk Ape',shape:'ape',c1:'#6a4426',c2:'#c89868',len:180,fl:'',i:0}, APE_AREAS=['glades','cove','hole'];
const AREAS = [
 {id:'pond',name:'Backyard Pond',depth:150,cost:0,base:4,sky:['#7cc4ea','#fbe6b0'],water:['#7f9440','#38421c'],bank:'#6b4a2a',scene:'farm',blurb:'Muddy, shallow, and full of tires. Home sweet home.',gust:null},
 {id:'lake',name:'Lake Okee-Dokee',depth:300,cost:400,base:8,sky:['#5aa9e6','#ffe1a8'],water:['#4f8f86','#143a3c'],bank:'#5d5134',scene:'pines',blurb:'Bass tournament country. Watch for summer storms.',gust:'STORM GUST!'},
 {id:'glades',name:'Everglades Swamp',depth:450,cost:2500,base:15,boat:'airboat',sky:['#e8b468','#f9e8a8'],water:['#5c8038','#2b471f'],bank:'#3f3a20',scene:'cypress',blurb:'Gators, pythons and bad ideas. You need the airboat.',gust:'AIRBOAT WAKE!'},
 {id:'gulf',name:'Gulf Coast Pier',depth:650,cost:10000,base:27,sky:['#38b6e8','#ffeec8'],water:['#28b0b8','#0a3558'],bank:'#d6b878',scene:'beach',blurb:'Sharks below, tourists above, pelicans stealing in between.',gust:'RIP CURRENT!',pelican:1},
 {id:'cove',name:'Moonshine Cove',depth:800,cost:50000,base:45,sky:['#1e2450','#7a5a98'],water:['#3a4a78','#0c0f28'],bank:'#2c2436',scene:'night',blurb:'Hidden bayou. Something leaked into the water, and it is 100 proof.',gust:'SHINE LEAK!',wobble:1},
 {id:'park',name:'Redneck Atlantis',depth:1000,cost:180000,base:72,sky:['#8aa07a','#e8d8a0'],water:['#5f8848','#14241c'],bank:'#5a4638',scene:'trailers',blurb:'The flooded trailer park. Free couches, if you can lift them.',gust:'SEPTIC SURGE!'},
 {id:'spring',name:'Deep Florida Spring',depth:1250,cost:500000,base:115,sky:['#58c8e8','#e0f8d0'],water:['#40d0d8','#04101c'],bank:'#a89878',scene:'spring',blurb:'Clear up top, black as a boot at the bottom.',gust:'CAVE CURRENT!',dark:.35},
 {id:'hole',name:"The Devil's Bathtub",depth:1500,cost:1200000,base:180,boat:'buggy',sky:['#3a1420','#e8683a'],water:['#7a3428','#12060a'],bank:'#2c1a18',scene:'dead',blurb:'Three legends live here. Bring the swamp buggy and a will.',gust:'HELL TIDE!',dark:.6}
];
const SPECIES = [];
AREAS.forEach((a,ai)=>{ a.fish=FISH_TEXT[a.id].split('\n').map((l,i)=>{
  const [name,shape,c1,c2,len,fl]=l.split(':'), tm=/t(\d)/.exec(fl), L=+len;
  const s={id:a.id+i,name,shape,c1,c2,len:L,fl:fl.replace(/t\d/,''),tough:tm?+tm[1]:0,i,area:ai,
    hp:i==25?6:L>190?3:L>130?2:1, v:Math.round(a.base*(1+i*.13)*(i==25?6:1)*(L>190?1.6:1))};
  SPECIES.push(s); return s; }); });
BOSSES.forEach((b,i)=>{b.tough=6;b.area=7;b.i=26+i;b.boss=i+1;SPECIES.push(b)});

const UPG = [
 {id:'line',name:'More String',max:16,cost:35,g:1.72,ic:'🧵',d:l=>`Fish down to ${lineFt(l)} ft`},
 {id:'cap',name:'Bigger Stringer',max:14,cost:30,g:1.85,ic:'🪝',d:l=>`Holds ${capOf(l)} critters`},
 {id:'barb',name:'Meaner Hook',max:6,cost:180,g:3.4,ic:'⚓',d:l=>l?`Lands tough critters up to ${'★'.repeat(l)}`:'Tough critters bite you instead'},
 {id:'blade',name:'Sharper Machete',max:10,cost:60,g:2.3,ic:'🔪',d:l=>`+${l*8}% cash, chop power ${chopOf(l)}`},
 {id:'motor',name:'Trolling Motor',max:10,cost:50,g:2.2,ic:'⚙️',d:l=>`Drop and reel speed +${l*14}%`},
 {id:'drill',name:'Power Drill Lure',max:8,cost:45,g:2.4,ic:'🔩',d:l=>`${fuelOf(l)}L tank, ${(fuelOf(l)/BURN).toFixed(1)} seconds of drillin'${l>=8?'. DIAMOND BIT: drilled fish pay double':''}`},
 {id:'weight',name:'Sinkers',max:8,cost:40,g:2.4,ic:'🏋️',d:l=>`Bumps ${l+1} fish aside per dive, steers +${l*12}%`},
 {id:'bait',name:'Better Bait',max:8,cost:70,g:2.6,ic:'🪱',d:l=>'Usin\': '+['bread crust','night crawlers','marshmallows','chicken livers','live shiners','gas station sushi','hot dog brine','Granny\'s casserole','the forbidden nugget'][l]}
];
const lineFt=l=>Math.min(1500,Math.round(110+l*42+l*l*2.82)), capOf=l=>6+l*3, chopOf=l=>1+Math.floor(l/3), fuelOf=l=>100+l*25, BURN=85, CAN=50, CANS=3; // litres, litres a second, litres in a jerry can, most you can carry
const BOATS = [
 {id:'jon',name:'Aluminum Jon Boat',cost:0,d:'Trolling motor, cooler, one good leak.',p:{}},
 {id:'tube',name:'Inner Tube Raft',cost:120,d:'Beer can flag. +10% cash for bravery.',p:{cash:.1}},
 {id:'pontoon',name:'No Trespassin\' Pontoon',cost:700,d:'Antlers and all. Holds 4 more critters.',p:{cap:4}},
 {id:'airboat',name:'Airboat',cost:1100,d:'Opens the Everglades. +15% speed.',p:{speed:.15}},
 {id:'bass',name:'Sparkle Bass Boat',cost:8000,d:'LED underglow. +25% speed, +15% cash.',p:{speed:.25,cash:.15}},
 {id:'truck',name:'Lifted Truck That Floats',cost:30000,d:'Nobody knows how. Holds 8 more, +20% cash.',p:{cap:8,cash:.2}},
 {id:"buggy",name:"Monster Swamp Buggy",cost:250000,d:"Opens the Devil's Bathtub. +10 critters, +30% cash, +25% speed.",p:{cap:10,cash:.3,speed:.25}}
];
const CAMP = [
 {id:'shack',name:'Fish Fry Shack',cost:120,ic:'🍤',d:l=>`+${l*12}% cash on every plate`},
 {id:'dojo',name:'Plywood Dojo',cost:150,ic:'🥋',d:l=>`Wider chop, longer combos (level ${l})`},
 {id:'still',name:'Moonshine Still',cost:200,ic:'🫙',d:l=>`Yeehaw time lasts ${5+l*1.5} seconds`},
 {id:'outhouse',name:'Outhouse',cost:80,ic:'🚽',d:l=>`${l*30}% more treasure. Don't ask.`},
 {id:'barn',name:'Bait Barn',cost:180,ic:'🐛',d:l=>`${l*8}% more critters in the water`},
 {id:'pit',name:'Tire Fire Pit',cost:100,ic:'🔥',d:l=>`Fish hang in the air longer (level ${l})`}
];
const CAMP_MAX=3, campCost=(c,l)=>Math.round(c.cost*Math.pow(9,l));
const WEAR = {
 camo:{name:'Camo',items:[['Woodland','#4d5a2c,#2f3a1c,#7d6b3e',0],['Swamp Mud','#5b4a2e,#3a2d1a,#7f8048',60],['Hunter Orange','#f07a1a,#c04a08,#ffb050',250],['Pink Flamingo','#f080b0,#c04880,#ffc0d8',900],['Desert Dad','#cdb07a,#9a7a4a,#e8d8b0',2500],['Snow (In Florida)','#e8eef2,#a8b4bc,#ffffff',7000],['Neon Shiner','#30e0c0,#e03ad0,#f0f040',20000],['Solid Gold','#f0c030,#b88010,#fff0a0',120000]]},
 hair:{name:'Mullet',items:[['Classic Mullet','#7a4a22',0],['Blonde Ambition','#e0b850',80],['Mullet-Ponytail','#5a3218',300],['Curly Business','#a0522d',1200],['Silver Fox','#c8ccd0',4000],['Electric Blue','#2a90f0',12000],['Flamin\' Mullet','#ff6a18',50000]]},
 hat:{name:'Hat',items:[['Ninja Headband','band',0],['Trucker Cap','trucker',70],['Straw Hat','straw',400],['Do-Rag','rag',800],['Cowboy Hat','cowboy',2000],['Beer Helmet','beer',6000],['Bass Head','bass',18000],['Possum','possum',40000],['King\'s Crown','crown',250000]]},
 acc:{name:'Ninja Junk',items:[['Aviators','avi',0],['No Shades','none',0],['Duct Tape Mask','mask',150],['Gold Tooth Chain','chain',700],['Gator Tooth Necklace','tooth',2200],['Bubblegum Shades','pink',5000],['Welding Goggles','weld',14000]]}
};
const TREASURE = `Expired Fishing License:1987, laminated
Unopened Beer:Still cold somehow
Arrowhead:Real one, not from the gift shop
Alligator Snow Globe:It never snows here
Left Flip-Flop:The right one is still out there
Wedding Ring:Has a note: "good riddance"
8-Track of Banjo Hits:Plays slightly damp
Rusty Bowie Knife:Belonged to a Jim
Flamingo Head:Off a lawn, not a bird
Lucky Lug Nut:You lost this last summer
Bag of Marbles:So that's where you lost 'em
VHS "Learn Ninja in 7 Days":Tape 1 of 1
Prosthetic Leg:Somebody hopped home
Conquistador Helmet:Smells historical
Truck Keys:Fits nothing you own
Ceramic Rooster:Judges you
Gas Station Trophy:"World's Okayest Uncle"
Bowling Ball:Name on it says DARLENE
Cassette Mixtape:"Songs To Fish To"
Pirate Doubloon:Chocolate inside is stale
Gold Bass Statue:Heavier than it looks
Cooler Full of Cash:Ain't askin' questions
Skunk Ape Footprint:Plaster cast, size 22
Message in a Jar:"Send more jars"
Grandpappy's Machete:The one from the story`.split('\n').map((l,i)=>{const[n,d]=l.split(':');return{id:i,name:n,d}});
const JUNK=['tire','can','boot','plate','can','tire'];
const FOOD=['fried','sandwich','sushi','puppy','sticks','taco'];
const SAY = {
 cast:["Hold my beer!","Git down there, ya hook!","Watch this, y'all!","Silent as a ninja! YEEEHAW!","Smells like supper down there!"],
 hook:["Got one!","Fish on!","Come to papa!","He's a hawg!"],
 bottom:["That's all the string I got!","Bottom! Reel 'er up!"],
 full:["Stringer's full! Yank it!","Can't hold no more!"],
 bite:["OW! He bit me back!","Need a meaner hook!","That critter's got my lunch!"],
 toss:["YEEHAW, fishy-fishy!","Choppin' time!","Ninja school, don't fail me now!","This here blade's been sharpened on a tractor!"],
 combo:["Hoo doggy!","Slicker'n snot!","That's a mess o' fish!","Butter my biscuit!","Get some!"],
 boom:["I MEANT to do that!","My eyebrows!","Who packed THAT?"],
 miss:["Aw, shoot!","That one was ugly anyhow.","Dang!"],
 skunk:["Skunked. Don't tell nobody."],
 camp:["Fish don't chop themselves.","I learned it all from one VHS tape.","Gotta get deeper for the big'uns.","That outhouse has a story.","My cousin went to Japan once.","Ain't leakin', it's marinatin'."]
};
const pick=a=>a[Math.random()*a.length|0];
const bookCount=S=>Object.keys(S.book).length;
const BRAGS = [
 ['First Supper','Finish your first cast',S=>S.casts>=1,20],['Regular','Finish 25 casts',S=>S.casts>=25,400],['No Job, No Problem','Finish 100 casts',S=>S.casts>=100,8000],
 ['Fry Cook','Chop 50 critters',S=>S.chops>=50,60],['Short Order Ninja','Chop 500 critters',S=>S.chops>=500,2000],['Grease Trap Legend','Chop 3000 critters',S=>S.chops>=3000,40000],
 ['Three-fer','Chop 3 in one combo',S=>S.combo>=3,20],['Hoo Doggy','Chop 6 in one combo',S=>S.combo>=6,80],['Weed Whacker','Chop 10 in one combo',S=>S.combo>=10,1000],
 ['Hundred Footer','Reach 100 ft',S=>S.deep>=100,30],['Deep Enough','Reach 500 ft',S=>S.deep>=500,2500],["Gotta Get Deeper",'Reach 1000 ft',S=>S.deep>=1000,15000],['Hit Rock Bottom','Reach 1500 ft',S=>S.deep>=1500,60000],
 ['Hooked a Gator','Land any gator',S=>SPECIES.some(s=>s.shape=='gator'&&S.book[s.id]),500],["Bigger Than My Truck","Beat Ol' Chompers",S=>S.book.boss0,20000],['Truck Recovery','Beat Big Earl',S=>S.book.boss1,40000],['King of the Bayou','Beat Basszilla',S=>S.book.boss2,100000],
 ['Bird Watcher','Find 25 species',S=>bookCount(S)>=25,150],['Fish Nerd','Find 75 species',S=>bookCount(S)>=75,5000],['Professor Bubba','Find 150 species',S=>bookCount(S)>=150,50000],['Caught Em All Y\'all','Find every species',S=>bookCount(S)>=SPECIES.length,500000],
 ['Junk Drawer','Find 5 treasures',S=>Object.keys(S.loot).length>=5,500],['Hoarder','Find all 25 treasures',S=>Object.keys(S.loot).length>=25,80000],
 ['My Eyebrows','Blow up 10 sticks of dynamite',S=>S.booms>=10,200],['Shoo!','Whack 5 pelicans',S=>S.pelicans>=5,3000],
 ['Zoning Violation','Build all six camp buildings',S=>CAMP.every(c=>S.camp[c.id]),2000],['Fleet Admiral','Own every boat',S=>S.boats.length>=BOATS.length,50000],['Dressed for Church','Own 10 pieces of gear',S=>S.wear.length>=10,1500],
 ['Payday','Make $500 in one cast',S=>S.best>=500,200],['Big Money','Make $20,000 in one cast',S=>S.best>=20000,10000],['Ricky Was Right','Spot the Skunk Ape on the shore',S=>S.ape,500]
].map(([name,d,test,pay],i)=>({id:i,name,d,test,pay:pay>=2000?pay*.4:pay}));
