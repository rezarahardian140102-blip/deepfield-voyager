import {HOME,SUN,BELTS} from './config.js';
export const VIEW={zoom:.9};
export function toScreen(w,p){return {x:640+(p.x-w.camera.x)*(w.zoom??VIEW.zoom),y:400+(p.y-w.camera.y)*(w.zoom??VIEW.zoom)};}
export function toWorld(w,p){return {x:w.camera.x+(p.x-640)/(w.zoom??VIEW.zoom),y:w.camera.y+(p.y-400)/(w.zoom??VIEW.zoom)};}
export function circle(c,x,y,r,color){c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);if(color){c.fillStyle=color;c.fill();}}
function halo(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');circle(c,x,y,r,g);}
function label(c,text,x,y,color='#a8c5d4',size=12){c.font=`${size}px monospace`;c.fillStyle=color;c.fillText(text,x,y);}
function planet(c,b,t){
 const r=b.r;halo(c,0,0,r*1.35,b.color+'18');
 if(b.id==='theros')ring(false);
 c.save();circle(c,0,0,r);c.clip();
 const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,b.color);g.addColorStop(.5,b.dark);g.addColorStop(1,'#070e1c');c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);
 if(b.id==='theros'){
  for(let i=-7;i<8;i++){c.beginPath();c.moveTo(-r,i*23);c.bezierCurveTo(-r*.3,i*23+17,r*.6,i*23-10,r,i*23+5);c.lineWidth=9+i%3*2;c.strokeStyle=i%2?'#ffdba333':'#f0d6a419';c.stroke();}halo(c,-r*.35,r*.26,r*.22,'#eec58a55');
 }else{
  for(const m of b.marks){const x=m.x*r,y=m.y*r;
   if(b.id==='mirell'){c.fillStyle='#8ad8ac44';c.beginPath();c.ellipse(x,y,m.r*r*2,m.r*r,.6,0,7);c.fill();}
   else if(b.id==='orru'){c.beginPath();c.moveTo(x,y);c.lineTo(x+m.r*r,y+m.r*r*1.5);c.lineTo(x-m.r*r*.3,y+m.r*r*2);c.strokeStyle='#ff9c4b';c.lineWidth=2;c.shadowColor='#ff661a';c.shadowBlur=8;c.stroke();c.shadowBlur=0;}
   else if(b.id==='keth'){c.beginPath();c.moveTo(x,y);c.lineTo(x+m.r*r*2,y+m.r*r);c.lineTo(x+m.r*r,y+m.r*r*3);c.strokeStyle='#ddfaff55';c.lineWidth=1.5;c.stroke();}
   else{circle(c,x,y,m.r*r,b.id==='vask'?'#50273b55':'#070b2255');c.beginPath();c.arc(x,y,m.r*r,3,5.4);c.strokeStyle=b.color+'66';c.lineWidth=1.3;c.stroke();}
  }
  if(b.id==='vask'){for(let i=0;i<5;i++){c.beginPath();c.moveTo(-r,r*(i*.3-.6));c.bezierCurveTo(-r*.4,-r*.2,r*.2,r*.8,r,r*(i*.3-.5));c.lineWidth=3;c.strokeStyle='#f1ad7855';c.stroke();}}
  if(b.id==='sable'){c.fillStyle='#070c20bb';c.fillRect(0,-r,r,r*2);c.fillStyle='#e6c898';for(let i=0;i<18;i++)circle(c,Math.sin(i*14)*7,Math.cos(i*9)*r*.8,1.3,'#e6c898');}
 }
 const shade=c.createRadialGradient(-r*.4,-r*.4,r*.2,r*.2,r*.2,r*1.2);shade.addColorStop(0,'transparent');shade.addColorStop(.6,'#02091815');shade.addColorStop(1,'#020918e8');circle(c,0,0,r,shade);c.restore();
 c.beginPath();c.arc(0,0,r,-2.9,-.5);c.strokeStyle=b.color+'99';c.lineWidth=1.5;c.stroke();
 if(b.id==='theros')ring(true);
 function ring(front){c.save();c.rotate(-.32);c.scale(1,.29);c.beginPath();c.ellipse(0,0,r*1.8,r*1.8,0,front?0:Math.PI,front?Math.PI:Math.PI*2);c.lineWidth=r*.28;c.strokeStyle='#c8b7a755';c.stroke();for(let i=0;i<5;i++){c.beginPath();c.arc(0,0,r*(1.62+i*.085),front?0:Math.PI,front?Math.PI:Math.PI*2);c.strokeStyle=i%2?'#f1d4a799':'#6f6b8077';c.lineWidth=2;c.stroke();}c.restore();}
}
function anomaly(c,b,t){halo(c,0,0,90,b.color+'22');c.save();c.rotate(t*.08);c.strokeStyle=b.color;c.lineWidth=1.8;
 if(b.id==='relay'){c.strokeRect(-23,-15,46,30);c.strokeRect(-55,-9,23,18);c.strokeRect(32,-9,23,18);c.beginPath();c.moveTo(-32,0);c.lineTo(32,0);c.moveTo(0,-15);c.lineTo(0,-45);c.stroke();c.beginPath();c.arc(0,-45,17,0,Math.PI);c.stroke();}
 else if(b.id==='beacon'){for(let i=0;i<3;i++){c.rotate(Math.PI*2/3);c.beginPath();c.moveTo(0,-45);c.lineTo(12,-10);c.lineTo(-12,-10);c.closePath();c.stroke();}circle(c,0,0,8,b.color);}
 else{for(let i=0;i<7;i++){const x=Math.sin(i*12)*35,y=Math.cos(i*5)*28;c.beginPath();c.moveTo(x,y-20);c.lineTo(x+8,y);c.lineTo(x,y+13);c.lineTo(x-7,y);c.closePath();c.fillStyle=b.color+'44';c.fill();c.stroke();}}
 c.restore();}
export function renderSpace(c,w){
 c.fillStyle='#060d1a';c.fillRect(0,0,1280,800);
 // Large, translucent nebula filaments give depth without raster assets.
 const nebulae=[[310,250,500,'#15364c55'],[930,510,510,'#3b204544'],[780,80,310,'#17434a33']];
 for(const [x,y,r,color] of nebulae)halo(c,x-w.camera.x*.018,y-w.camera.y*.012,r,color);
 for(let i=0;i<8;i++){c.beginPath();c.ellipse(740+i*16,330+i*15,650-i*35,80+i*5,-.55,0,7);c.strokeStyle='#8b7ca403';c.lineWidth=22;c.stroke();}
 for(const s of w.stars){const x=((s.x-w.camera.x*s.z*.1)%1280+1280)%1280,y=((s.y-w.camera.y*s.z*.1)%800+800)%800;circle(c,x,y,s.r,s.light>.85?'#d4d9edaa':'#9bc2d05c');if(s.light>.98){c.fillStyle='#cde9ff44';c.fillRect(x-4,y,8,.7);c.fillRect(x,y-4,.7,8);}}
 c.save();if(w.shake){c.translate(Math.sin(w.time*81)*w.shake,Math.cos(w.time*63)*w.shake);}
 c.translate(640-w.camera.x*(w.zoom??VIEW.zoom),400-w.camera.y*(w.zoom??VIEW.zoom));c.scale(w.zoom??VIEW.zoom,w.zoom??VIEW.zoom);
 for(const b of BELTS){c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.strokeStyle='#9a9aba0b';c.lineWidth=b.width*2;c.stroke();c.lineWidth=1;c.strokeStyle='#abb7ca13';c.stroke();}
 for(const a of w.asteroids){c.save();c.translate(a.x,a.y);c.rotate(a.a);c.beginPath();a.shape.forEach((r,i)=>{const x=Math.cos(i/7*6.283)*r*a.r,y=Math.sin(i/7*6.283)*r*a.r;i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.fillStyle='#343947';c.fill();c.strokeStyle='#78808c55';c.lineWidth=1;c.stroke();c.restore();}
 halo(c,SUN.x,SUN.y,SUN.r*3,w.flareActive?'#f5a35366':'#eb985335');halo(c,SUN.x,SUN.y,SUN.r*1.5,'#ffc97755');const sun=c.createRadialGradient(SUN.x-60,SUN.y-70,4,SUN.x,SUN.y,SUN.r);sun.addColorStop(0,'#fff8c3');sun.addColorStop(.65,'#ffd784');sun.addColorStop(1,'#ec8861');circle(c,SUN.x,SUN.y,SUN.r,sun);label(c,'SOLEN / GRAVITY WELL',SUN.x-90,SUN.y+SUN.r+35,'#efb77c');
 for(const b of w.bodies){if(b.hidden)continue;c.save();c.translate(b.x,b.y);if(!b.revealed){circle(c,0,0,18,'#a4c4cf0a');c.setLineDash([3,6]);c.strokeStyle='#93afbc66';c.lineWidth=1;circle(c,0,0,22);c.stroke();c.setLineDash([]);label(c,'?',-5,6,'#a5c5d4',18);label(c,'UNRESOLVED SIGNAL',-65,43,'#6f8e9e',10);}
 else{b.r>50?planet(c,b,w.time):anomaly(c,b,w.time);const ly=b.r+34;label(c,b.name.toUpperCase(),-b.name.length*4,ly,b.color,15);label(c,b.surveyed?'SURVEY ARCHIVED':b.type,-(b.surveyed?62:b.type.length*3),ly+19,'#9eb0bc',10);if(b.surveyed){label(c,'✓',-7,ly+38,'#80e3c5',14);}if(w.target===b.id){c.strokeStyle=b.color+'88';c.lineWidth=1;c.setLineDash([10,12]);circle(c,0,0,b.r+24);c.stroke();c.setLineDash([]);}}
 c.restore();}
 // Station is a recognisable rotating docking wheel, always available.
 c.save();c.translate(HOME.x,HOME.y);halo(c,0,0,125,'#68ddcb22');c.rotate(-.35);c.strokeStyle='#82d8ce';c.lineWidth=4;circle(c,0,0,44);c.stroke();circle(c,0,0,33);c.strokeStyle='#49858b';c.lineWidth=8;c.stroke();for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillStyle='#a6ccd2';c.fillRect(16,-4,46,8);c.fillStyle='#354e67';c.fillRect(47,-18,18,36);c.fillStyle='#81f5d5';c.fillRect(48,-17,3,34);}circle(c,0,0,15,'#142a3a');c.restore();label(c,'HALCYON GATE',HOME.x-60,HOME.y+90,'#9cf0db',13);label(c,'REFUEL / REPAIR / RETURN',HOME.x-88,HOME.y+109,'#698f9e',10);
 if(w.nav){c.beginPath();c.moveTo(w.ship.x,w.ship.y);c.lineTo(w.nav.x,w.nav.y);c.setLineDash([4,10]);c.strokeStyle='#87e9dc44';c.lineWidth=1;c.stroke();c.setLineDash([]);circle(c,w.nav.x,w.nav.y,13);c.strokeStyle='#87e9dccc';c.stroke();}
 for(const r of w.rings){c.beginPath();c.arc(r.x,r.y,r.r,0,7);c.strokeStyle=`rgba(109,238,225,${.7*(1-r.r/r.max)})`;c.lineWidth=3;c.stroke();c.lineWidth=1;circle(c,r.x,r.y,r.r+12);c.stroke();}
 for(const p of w.particles){circle(c,p.x,p.y,3.5*p.ttl/p.max,`rgba(104,222,255,${p.ttl/p.max*.7})`);}
 drawShip(c,w);
 c.restore();
 // The soft vignette frames the cockpit, leaving the centre uncluttered.
 const vig=c.createRadialGradient(640,400,270,640,400,800);vig.addColorStop(0,'transparent');vig.addColorStop(1,'#02081199');c.fillStyle=vig;c.fillRect(0,0,1280,800);
}
function drawShip(c,w){const s=w.ship;c.save();c.translate(s.x,s.y);c.rotate(s.angle);halo(c,0,0,45,'#65dcf51a');if(s.burning){const flame=43+Math.sin(w.time*33)*8;const g=c.createLinearGradient(-18,0,-flame-25,0);g.addColorStop(0,'#e4ffff');g.addColorStop(.25,'#69ecfa');g.addColorStop(1,'#259df400');c.fillStyle=g;c.beginPath();c.moveTo(-18,-7);c.lineTo(-flame-25,0);c.lineTo(-18,7);c.fill();}
 c.beginPath();c.moveTo(27,0);c.lineTo(-18,-16);c.lineTo(-12,-4);c.lineTo(-19,0);c.lineTo(-12,4);c.lineTo(-18,16);c.closePath();c.fillStyle=s.invulnerable&&Math.floor(w.time*12)%2?'#e9b487':'#bed4df';c.fill();c.strokeStyle='#effdff';c.lineWidth=1;c.stroke();c.fillStyle='#273d55';c.beginPath();c.moveTo(10,0);c.lineTo(-7,-5);c.lineTo(-7,5);c.fill();c.fillStyle='#74e4e6';c.fillRect(-6,-2,12,4);circle(c,-15,-13,2,'#eab489');circle(c,-15,13,2,'#8cfad9');c.restore();}
