import {TUNE,HOME,SUN,DESTINATIONS,BELTS} from './config.js';
import {random} from './random.js';
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function createWorld(seed){
 const rng=random(seed);return {seed,time:0,remaining:TUNE.mission,credits:0,scanRange:TUNE.scanRange,scanCooldown:0,scanCount:0,screen:'title',nav:null,target:null,log:[],toasts:[],rings:[],particles:[],shake:0,flare:45,flareActive:0,muted:false,surveying:false,autoSurvey:false,
 camera:{x:HOME.x+140,y:HOME.y-140},
 ship:{x:HOME.x+140,y:HOME.y-140,vx:0,vy:0,angle:-.6,fuel:TUNE.fuel,hull:100,burning:false,invulnerable:0},
 bodies:DESTINATIONS.map(d=>({...d,revealed:false,surveyed:false,progress:0,marks:Array.from({length:26},()=>({x:rng()*1.6-.8,y:rng()*1.6-.8,r:.025+rng()*.13}))})),
 stars:Array.from({length:900},()=>({x:rng()*1280,y:rng()*800,z:.1+rng()*.8,r:.3+rng()*1.3,light:rng()})),
 asteroids:BELTS.flatMap(b=>Array.from({length:155},()=>{const a=rng()*Math.PI*2,r=b.r+(rng()-.5)*b.width*2;return {x:b.x+Math.cos(a)*r,y:b.y+Math.sin(a)*r,r:4+rng()*12,a:rng()*6.28,shape:Array.from({length:7},()=>.65+rng()*.4)};}))};
}
export function addLog(w,text,credits=0){w.log.unshift({text,credits,at:w.time});w.log=w.log.slice(0,16);}
export function launch(w){w.screen='play';addLog(w,'Meridian cleared. Scan nearby signals, then survey.');}
export function scan(w,audio){if(w.screen!=='play'||w.scanCooldown>0)return;w.scanCooldown=TUNE.scanCooldown;w.scanCount++;w.rings.push({x:w.ship.x,y:w.ship.y,r:0,max:w.scanRange});let count=0;
 for(const b of w.bodies){if(!b.hidden&&!b.revealed&&distance(w.ship,b)<w.scanRange+b.r){b.revealed=true;count++;addLog(w,`Signal resolved: ${b.name}. Approach to survey.`);}}
 w.toasts.push({text:count?`${count} SIGNAL${count>1?'S':''} RESOLVED`:'SCAN COMPLETE · NO NEW SIGNALS',ttl:3});audio?.scan();
}
export function survey(w,b,audio){if(b.surveyed||!b.revealed||distance(w.ship,b)>b.r+155)return false;b.surveyed=true;b.progress=1;w.credits+=b.credits;addLog(w,b.discovery,b.credits);w.toasts.push({text:`${b.discovery}, +${b.credits} credits`,ttl:6});
 if(b.effect==='range')w.scanRange+=450;
 if(b.effect==='beacon'){const sable=w.bodies.find(b=>b.id==='sable');sable.hidden=false;sable.revealed=true;}
 if(b.effect==='fuel')w.ship.fuel=Math.min(TUNE.fuel,w.ship.fuel+65);
 w.autoSurvey=false;audio?.discovery();return true;
}
export function nearby(w){return w.bodies.filter(b=>b.revealed&&!b.hidden&&distance(w.ship,b)<b.r+155).sort((a,b)=>distance(w.ship,a)-distance(w.ship,b))[0];}
export function updateWorld(w,dt,audio){
 w.time+=dt;w.remaining=Math.max(0,w.remaining-dt);w.scanCooldown=Math.max(0,w.scanCooldown-dt);w.shake=Math.max(0,w.shake-dt*10);w.flare-=dt;
 if(w.flare<=0){w.flare=45;w.flareActive=4;addLog(w,'Solar flare crossing sector. Keep clear of Solen.');audio?.alarm();}
 w.flareActive=Math.max(0,w.flareActive-dt);
 for(const ring of w.rings)ring.r+=dt*720;w.rings=w.rings.filter(r=>r.r<r.max);
 for(const p of w.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.ttl-=dt;}w.particles=w.particles.filter(p=>p.ttl>0);
 for(const t of w.toasts)t.ttl-=dt;w.toasts=w.toasts.filter(t=>t.ttl>0);
 const b=nearby(w);if(b&&!b.surveyed&&w.surveying){b.progress=Math.min(1,b.progress+dt/TUNE.surveySeconds);w.ship.vx*=Math.exp(-3*dt);w.ship.vy*=Math.exp(-3*dt);if(b.progress>=1)survey(w,b,audio);}
 if(distance(w.ship,HOME)<HOME.r+100){w.ship.fuel=Math.min(TUNE.fuel,w.ship.fuel+dt*24);w.ship.hull=Math.min(100,w.ship.hull+dt*8);if(w.credits>=1000){w.screen='win';audio?.discovery();}}
 const theros=w.bodies[0];if(theros.revealed&&distance(w.ship,theros)<theros.r+180)w.ship.fuel=Math.min(TUNE.fuel,w.ship.fuel+dt*13);
 if(w.ship.hull<=0||w.remaining<=0||(w.ship.fuel<=0&&Math.hypot(w.ship.vx,w.ship.vy)<18&&distance(w.ship,HOME)>170)){w.screen='lose';w.reason=w.ship.hull<=0?'Hull integrity lost':w.remaining<=0?'Mission window closed':'Fuel exhausted · adrift';audio?.alarm();}
}
