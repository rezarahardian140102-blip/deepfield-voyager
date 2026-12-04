import {TUNE,HOME} from './config.js';
import {nearby,distance} from './world.js';
const C={ink:'#e3edf0',muted:'#7793a5',mint:'#91ecd1',amber:'#edc58d'};
export function text(c,s,x,y,size=12,color=C.ink){c.font=`${size}px monospace`;c.fillStyle=color;c.fillText(s,x,y);}
function line(c,x,y,x2,y2,color='#91b9c422'){c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();}
function panel(c,x,y,w,h){c.fillStyle='#091321f7';c.fillRect(x,y,w,h);c.strokeStyle='#95bccc26';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);c.fillStyle=C.mint;c.fillRect(x,y,22,2);}
function wrap(c,s,x,y,maxWidth,size=11,color=C.muted,lineHeight=16){c.font=`${size}px monospace`;let row='';for(const word of s.split(' ')){const next=row?row+' '+word:word;if(c.measureText(next).width>maxWidth&&row){text(c,row,x,y,size,color);y+=lineHeight;row=word;}else row=next;}if(row)text(c,row,x,y,size,color);return y;}
function button(c,buttons,id,label,x,y,w=150,h=38,active=true){buttons.push({id,x,y,w,h,active});c.fillStyle=active?'#173d43':'#101e2c';c.fillRect(x,y,w,h);c.strokeStyle=active?'#8be5ce77':'#455b6e55';c.strokeRect(x+.5,y+.5,w-1,h-1);text(c,label,x+14,y+h/2+4,12,active?C.mint:C.muted);}
export function clock(t){return `${Math.floor(Math.max(0,t)/60)}:${String(Math.floor(Math.max(0,t)%60)).padStart(2,'0')}`;}
export function drawHUD(c,w){const buttons=[];
 text(c,'MERIDIAN  /  EXPEDITION 07',28,27,11,C.muted);text(c,'VEIL REACH',1045,27,11,C.muted);
 panel(c,28,41,1224,101);
 text(c,'SURVEY CREDITS',48,65,10,C.muted);text(c,w.credits.toLocaleString('en-US').padStart(4,'0'),48,111,39,C.mint);text(c,'/ 1,000',188,110,13,C.muted);
 line(c,270,58,270,124);text(c,'FUEL RESERVE',296,65,10,C.muted);text(c,`${Math.ceil(w.ship.fuel)} / ${TUNE.fuel}`,296,91,18,C.ink);gauge(296,107,205,w.ship.fuel/TUNE.fuel,w.ship.fuel<25?'#ed9b7b':C.mint);
 text(c,'HULL INTEGRITY',542,65,10,C.muted);text(c,`${Math.ceil(w.ship.hull)}%`,542,91,18,C.ink);gauge(542,107,170,w.ship.hull/100,w.ship.hull<35?'#ed9b7b':'#9bbfea');
 line(c,751,58,751,124);text(c,'MISSION WINDOW',779,65,10,C.muted);text(c,clock(w.remaining),779,111,35,w.remaining<60?'#f29d85':C.ink);
 button(c,buttons,'pause',w.screen==='pause'?'RESUME [P]':'PAUSE [P]',982,61,126,30);button(c,buttons,'mute',w.muted?'SOUND OFF':'SOUND [M]',1118,61,114,30);text(c,`FLARE IN ${Math.ceil(w.flare)}s`,983,119,11,w.flare<8?'#f0a481':C.muted);
 // Navigation chart: every plotted point belongs to the actual simulation.
 panel(c,28,172,226,259);text(c,'01 / SECTOR CHART',44,196,11,C.muted);text(c,`SEED ${w.seed}`,44,215,9,'#516c81');
 const map={x:43,y:231,w:195,h:139};const mp=p=>({x:map.x+p.x/TUNE.width*map.w,y:map.y+p.y/TUNE.height*map.h});
 c.strokeStyle='#7eacbb12';for(let i=0;i<6;i++){line(c,map.x+i*39,map.y,map.x+i*39,map.y+map.h,'#7eacbb12');line(c,map.x,map.y+i*28,map.x+map.w,map.y+i*28,'#7eacbb12');}
 const ss=mp(w.ship);c.save();c.beginPath();c.rect(map.x,map.y,map.w,map.h);c.clip();c.fillStyle='#85f7d60d';c.beginPath();c.arc(ss.x,ss.y,w.scanRange/TUNE.width*map.w,0,7);c.fill();c.strokeStyle='#85f7d633';c.stroke();
 const sp=mp({x:2460,y:1680});for(const r of [640,1190]){c.beginPath();c.arc(sp.x,sp.y,r/TUNE.width*map.w,0,7);c.strokeStyle='#aa9e7b33';c.stroke();}c.fillStyle=C.amber;c.fillRect(sp.x-3,sp.y-3,6,6);
 for(const b of w.bodies){if(b.hidden)continue;const p=mp(b);c.beginPath();c.arc(p.x,p.y,b.revealed?3.3:2,0,7);c.fillStyle=b.surveyed?C.mint:b.revealed?b.color:'#5e7187';c.fill();if(b.revealed)text(c,b.name.slice(0,3).toUpperCase(),p.x+5,p.y-4,7,b.surveyed?C.mint:'#a0b1c3');}
 const h=mp(HOME);c.strokeStyle=C.mint;c.strokeRect(h.x-4,h.y-4,8,8);c.fillStyle='#fff';c.beginPath();c.moveTo(ss.x+5,ss.y);c.lineTo(ss.x-3,ss.y-4);c.lineTo(ss.x-3,ss.y+4);c.fill();c.restore();
 buttons.push({id:'map',...map,active:true});text(c,'◇ GATE   • SIGNAL   ▸ YOU',44,397,9,C.muted);text(c,`SCAN ${w.scanRange}m / CLICK TO NAV`,44,414,9,C.mint);
 panel(c,28,449,226,113);text(c,'02 / FLIGHT TELEMETRY',44,473,10,C.muted);text(c,`${Math.round(Math.hypot(w.ship.vx,w.ship.vy))} m/s`,44,505,23,C.ink);text(c,`${Math.round(w.ship.x)} : ${Math.round(w.ship.y)}`,44,531,11,C.muted);text(c,w.nav?'AUTONAV ENGAGED':'INERTIAL FLIGHT',44,548,9,w.nav?C.mint:C.muted);
 // Discovery journal sits outside the central flying area.
 panel(c,1010,172,242,508);text(c,'03 / DISCOVERY LOG',1026,196,11,C.muted);const n=w.bodies.filter(b=>b.surveyed).length;text(c,`${String(n).padStart(2,'0')} / 09 ARCHIVED`,1026,217,10,C.mint);line(c,1026,232,1236,232);
 let y=251;const entries=w.log.slice(0,9);if(!entries.length)wrap(c,'Waiting for first contact. Launch and send a scan pulse to resolve nearby signals.',1026,y,207,12,C.muted,19);
 for(const entry of entries){if(y>641)break;const short=entry.text.replace(' — ',' / ');if(entry.credits){text(c,`+${entry.credits}`,1195,y,11,C.mint);}const end=wrap(c,short,1026,y,entry.credits?164:205,10,entry.credits?C.ink:C.muted,14);line(c,1026,end+13,1235,end+13);y=end+32;}
 // Actionable local context: survey and scan are also fully usable with a mouse.
 const b=nearby(w);const selected=w.bodies.find(b=>b.id===w.target);let objective=w.credits>=1000?'RETURN TO HALCYON GATE · BANK YOUR SURVEY':b&&!b.surveyed?`SURVEY ${b.name.toUpperCase()} · HOLD S OR CLICK SURVEY`:selected&&!selected.surveyed?`APPROACH ${selected.revealed?selected.name.toUpperCase():'UNKNOWN SIGNAL'} · SCAN WITH E`:'SCAN THE REACH · SURVEY SIGNALS · EARN 1,000 CREDITS';
 if(w.bodies[0].revealed&&distance(w.ship,w.bodies[0])<w.bodies[0].r+180)objective='THEROS · FUEL SCOOP ACTIVE · RESERVES REPLENISHING';
 if(distance(w.ship,HOME)<165&&w.credits<1000)objective='HALCYON GATE · REFUELING & REPAIRING · SCAN TO BEGIN';
 panel(c,28,705,1224,68);text(c,objective,47,732,12,C.mint);text(c,'WASD / ARROWS fly   CLICK nav   E / SPACE scan   S survey   Q / WHEEL zoom   P pause   M mute',47,755,10,C.muted);
 button(c,buttons,'scan',w.scanCooldown>0?`SCAN ${w.scanCooldown.toFixed(1)}s`:'SCAN [E]',845,718,128,40,w.scanCooldown<=0);
 button(c,buttons,'survey',b?.surveyed?'ARCHIVED':b?`SURVEY ${Math.round(b.progress*100)}%`:'OUT OF RANGE',987,718,245,40,!!b&&!b.surveyed);
 if(b&&!b.surveyed&&b.progress>0)gauge(1001,751,216,b.progress,C.mint);
 // Locator for the next destination, kept in the flight window.
 const target=selected|| (w.credits>=1000?HOME:null);if(target){text(c,`◇ ${target.name.toUpperCase()} · ${Math.round(distance(w.ship,target))} m`,285,181,11,C.mint);}
 if(w.flare<8||w.flareActive>0){text(c,w.flareActive?'⚠ SOLAR FLARE ACTIVE':'! SOLAR FLARE IMMINENT',470,174,13,'#f3b380');}
 if(w.toasts.length&&w.screen==='play'){const t=w.toasts[w.toasts.length-1];panel(c,286,615,700,70);text(c,'TRANSMISSION / SCIENCE OFFICER',303,638,9,C.mint);wrap(c,t.text,303,660,663,12,C.ink,16);}
 if(w.screen!=='play')drawScreen(c,w,buttons);
 text(c,'DEEPFIELD VOYAGER',29,791,9,'#526c80');text(c,'ISV MERIDIAN / VEIL REACH SURVEY AUTHORITY',920,791,9,'#526c80');
 return buttons;
 function gauge(x,y,width,value,color){c.fillStyle='#263646';c.fillRect(x,y,width,5);c.fillStyle=color;c.fillRect(x,y,width*Math.max(0,Math.min(1,value)),5);}
}
function drawScreen(c,w,buttons){
 c.fillStyle='#030917d0';c.fillRect(264,153,734,538);
 if(w.screen==='title'){
  text(c,'A FIELD GUIDE TO THE UNKNOWN',305,210,11,C.mint);text(c,'DEEPFIELD',299,280,61);text(c,'VOYAGER',299,343,61);line(c,305,365,941,365);
  wrap(c,'Beyond Halcyon Gate, nine signals wait in the dark. Fly the ISV Meridian through the Veil Reach. Bring back a thousand credits of discoveries. Bring yourself home.',305,398,620,14,'#b3c6cf',23);
  text(c,'01  THRUST & DRIFT',305,495,12,C.mint);text(c,'WASD / arrows or click to autonav',305,517,11,C.muted);
  text(c,'02  SCAN & SURVEY',305,553,12,C.mint);text(c,'E to reveal · Hold S near a world',305,575,11,C.muted);
  button(c,buttons,'launch','LAUNCH EXPEDITION  →  [ENTER]',305,613,360,46);text(c,'06:00 / ONE SHIP / AN ENTIRE REACH',305,681,10,C.muted);
 }else if(w.screen==='win'||w.screen==='lose'){
  const won=w.screen==='win';text(c,won?'HALCYON GATE / DOCKING CONFIRMED':'MERIDIAN / SIGNAL TERMINATED',305,217,11,won?C.mint:'#eda486');text(c,won?'MISSION':'SIGNAL',301,290,62);text(c,won?'COMPLETE':'LOST',301,353,62,won?C.mint:'#eda486');
  wrap(c,won?'The Reach is no longer an empty place on a map. Your discoveries are home.':w.reason,305,400,610,15,C.ink,24);
  line(c,305,439,953,439);text(c,'SURVEY CREDITS',305,471,11,C.muted);text(c,w.credits.toLocaleString('en-US'),305,511,32,C.mint);text(c,'DISCOVERIES',540,471,11,C.muted);text(c,`${w.bodies.filter(b=>b.surveyed).length} / 9`,540,511,32);text(c,'TIME REMAINING',755,471,11,C.muted);text(c,clock(w.remaining),755,511,32);
  text(c,`HULL ${Math.ceil(w.ship.hull)}%   /   FUEL ${Math.ceil(w.ship.fuel)}   /   SCANS ${w.scanCount}`,305,557,12,C.muted);button(c,buttons,'restart','NEW EXPEDITION  →  [R]',305,605,330,46);
 }else{ text(c,'FLIGHT SUSPENDED',306,310,13,C.mint);text(c,'PAUSED',300,385,70);text(c,'Your mission clock is stopped.',305,435,14,C.muted);button(c,buttons,'pause','RESUME FLIGHT [P]',305,483,290,46);}
}
