// The Veil Reach: authored destinations, a seeded sky, and explicit flight tuning.
export const TUNE = {width:4800,height:3400,mission:360,scanRange:920,scanCooldown:4,thrust:205,maxSpeed:360,fuel:150,surveySeconds:1.8};
export const HOME = {x:650,y:1760,r:65,name:'Halcyon Gate'};
export const SUN = {x:2460,y:1680,r:155,name:'Solen'};
export const DESTINATIONS = [
 {id:'theros',name:'Theros',type:'RINGED GAS GIANT',x:1380,y:1050,r:148,color:'#dcb378',dark:'#594553',credits:160,discovery:'Amber storms of Theros — a safe fuel-scoop corridor',effect:'scoop'},
 {id:'vask',name:'Vask',type:'RUST DESERT',x:1240,y:2380,r:107,color:'#df805e',dark:'#622d3d',credits:180,discovery:'Rust canyons of Vask — ancient riverbeds'},
 {id:'mirell',name:'Mirell',type:'OCEAN WORLD',x:3020,y:720,r:109,color:'#55d9d1',dark:'#153b67',credits:180,discovery:'Tides of Mirell — a living ocean beneath twin moons'},
 {id:'keth',name:'Keth',type:'ICE WORLD',x:3780,y:1320,r:94,color:'#b4dff0',dark:'#44658b',credits:170,discovery:'Blue fractures of Keth — a sea beneath the ice'},
 {id:'orru',name:'Orru',type:'VOLCANIC WORLD',x:3280,y:2650,r:110,color:'#ed7951',dark:'#372d46',credits:190,discovery:'Embers of Orru — volcanoes forging a young world'},
 {id:'sable',name:'Sable',type:'TIDALLY LOCKED',x:4180,y:2710,r:101,color:'#ad9bcf',dark:'#191c36',credits:260,discovery:'The twilight of Sable — cities along the terminator',hidden:true},
 {id:'relay',name:'Derelict Relay',type:'SIGNAL ANOMALY',x:670,y:770,r:36,color:'#8cbbf9',credits:100,discovery:'Derelict Relay — map upgrade: scan range +450',effect:'range'},
 {id:'beacon',name:'Ancient Beacon',type:'PRECURSOR SIGNAL',x:3800,y:2150,r:40,color:'#d3b1ff',credits:120,discovery:'Ancient Beacon — coordinates decoded; Sable revealed',effect:'beacon'},
 {id:'crystal',name:'Crystal Field',type:'FUEL CACHE',x:2220,y:2830,r:42,color:'#7af0d3',credits:90,discovery:'Crystal Field — fuel cache recovered: +65 fuel',effect:'fuel'}
];
export const BELTS = [{x:2460,y:1680,r:640,width:58},{x:2460,y:1680,r:1190,width:70}];
