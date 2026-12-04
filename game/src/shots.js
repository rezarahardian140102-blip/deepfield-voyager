// Frozen compositions use the same world, scan, survey, and docking rules as play.
// No substitute art or screenshot-only drawing: these are real flight states.
import {launch,scan,survey,updateWorld} from './world.js';
import {HOME} from './config.js';
function visit(w,id){const b=w.bodies.find(b=>b.id===id);w.ship.x=b.x-b.r-80;w.ship.y=b.y;scan(w);survey(w,b);w.scanCooldown=0;return b;}
export function stageShot(w,name){
 if(!['cover','scan','discovery','complete'].includes(name))return false;
 launch(w);w.time=98;w.remaining=262;
 if(name==='complete'){
  for(const id of ['relay','theros','vask','mirell','keth','orru','crystal','beacon','sable'])visit(w,id);
  w.ship.x=HOME.x+90;w.ship.y=HOME.y-40;w.ship.fuel=112;w.ship.hull=87;w.ship.vx=0;w.ship.vy=0;w.camera={x:1180,y:1490};w.remaining=98;w.time=262;updateWorld(w,0);w.log=w.log.filter(l=>l.credits);w.rings=[];
 }else if(name==='cover'){
  visit(w,'relay');visit(w,'theros');w.log=w.log.filter(l=>l.credits);w.ship.x=1140;w.ship.y=1300;w.ship.vx=154;w.ship.vy=-100;w.ship.angle=-.55;w.ship.burning=true;w.ship.fuel=118;w.camera={x:1250,y:1190};w.target='theros';w.nav={x:1380,y:1250};w.rings=[];w.toasts=[];
  for(let i=0;i<24;i++){const d=i*5;w.particles.push({x:w.ship.x-25-d,y:w.ship.y+13+d*.6+Math.sin(i*7)*8,vx:-50,vy:40,ttl:.65-i*.022,max:.65});}
 }else if(name==='scan'){
  w.ship.x=200;w.ship.y=700;scan(w);w.ship.x=500;w.ship.y=770;survey(w,w.bodies.find(b=>b.id==='relay'));w.scanCooldown=0;w.rings=[];w.toasts=[];
  w.ship.x=1970;w.ship.y=1260;w.ship.angle=-.3;w.camera={x:2180,y:1620};w.zoom=.24;scan(w);w.rings[0].r=950;w.target='mirell';w.ship.fuel=131;
 }else{
  visit(w,'relay');visit(w,'theros');visit(w,'vask');w.log=w.log.filter(l=>l.credits);w.ship.x=1020;w.ship.y=2440;w.ship.angle=-.2;w.ship.fuel=96;w.ship.hull=94;w.camera={x:1190,y:2380};w.target='vask';w.rings=[];w.toasts=[{text:'Rust canyons of Vask — ancient riverbeds, +180 credits',ttl:6}];
 }
 w.frozen=true;return true;
}
