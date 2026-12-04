import {TUNE,SUN} from './config.js';
import {distance,nearby} from './world.js';
export function updateShip(w,input,dt,audio){
 const s=w.ship;let ax=(input.has('d','ArrowRight')?1:0)-(input.has('a','ArrowLeft')?1:0),ay=(input.has('s','ArrowDown')?1:0)-(input.has('w','ArrowUp')?1:0);
 const body=nearby(w);w.surveying=!!(body&&!body.surveyed&&input.has('s'))||w.autoSurvey;
 if(w.surveying&&input.has('s'))ay=0;
 if(ax||ay)w.nav=null;
 else if(w.nav){const dx=w.nav.x-s.x,dy=w.nav.y-s.y,d=Math.hypot(dx,dy);const desired=Math.min(260,d*1.5),v=Math.hypot(s.vx,s.vy);ax=dx/Math.max(1,d)*desired-s.vx;ay=dy/Math.max(1,d)*desired-s.vy;const mag=Math.hypot(ax,ay);if(mag>3){ax/=Math.max(mag,70);ay/=Math.max(mag,70);}else{ax=ay=0;}if(d<20&&v<25){w.nav=null;s.vx*=.5;s.vy*=.5;}}
 const mag=Math.hypot(ax,ay);if(mag>1){ax/=mag;ay/=mag;}
 s.burning=mag>.08&&s.fuel>0&&!w.surveying;
 if(s.burning){const desired=Math.atan2(ay,ax);let da=Math.atan2(Math.sin(desired-s.angle),Math.cos(desired-s.angle));s.angle+=da*Math.min(1,dt*9);s.vx+=ax*TUNE.thrust*dt;s.vy+=ay*TUNE.thrust*dt;s.fuel=Math.max(0,s.fuel-dt*1.8);
  const t=w.time*61;w.particles.push({x:s.x-Math.cos(s.angle)*23,y:s.y-Math.sin(s.angle)*23,vx:s.vx-Math.cos(s.angle)*100+Math.sin(t)*26,vy:s.vy-Math.sin(s.angle)*100+Math.cos(t)*26,ttl:.65,max:.65});}
 else if(w.nav)s.angle=Math.atan2(w.nav.y-s.y,w.nav.x-s.x);
 const sunD=distance(s,SUN),pull=14000000/Math.max(170*170,sunD*sunD);s.vx+=(SUN.x-s.x)/sunD*pull*dt;s.vy+=(SUN.y-s.y)/sunD*pull*dt;
 const drag=Math.exp(-.12*dt);s.vx*=drag;s.vy*=drag;const speed=Math.hypot(s.vx,s.vy);if(speed>TUNE.maxSpeed){s.vx*=TUNE.maxSpeed/speed;s.vy*=TUNE.maxSpeed/speed;}
 s.x=Math.max(30,Math.min(TUNE.width-30,s.x+s.vx*dt));s.y=Math.max(30,Math.min(TUNE.height-30,s.y+s.vy*dt));
 s.invulnerable=Math.max(0,s.invulnerable-dt);
 if(sunD<SUN.r+110){s.hull=Math.max(0,s.hull-dt*(w.flareActive?26:13));w.shake=2;}
 if(s.invulnerable<=0&&w.asteroids.some(a=>distance(s,a)<a.r+13)){s.hull=Math.max(0,s.hull-9);s.invulnerable=1.2;w.shake=6;s.vx*=-.45;s.vy*=-.45;audio?.alarm();}
 audio?.thrust(s.burning);
}
