// Own the frame loop and screen transitions; simulation and drawing live in named modules.
import {createWorld,launch,scan,nearby,distance,updateWorld} from './world.js';
import {seedFrom} from './random.js';
import {updateShip} from './ship.js';
import {createInput} from './input.js';
import {renderSpace,toWorld} from './render.js';
import {drawHUD} from './hud.js';
import {Audio} from './audio.js';
import {stageShot} from './shots.js';
import {HOME,TUNE} from './config.js';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
const seed=seedFrom(location.search),audio=new Audio();let world=createWorld(seed),buttons=[];
stageShot(world,new URLSearchParams(location.search).get('shot'));
const input=createInput(canvas,action);
function restart(){world=createWorld(seed);launch(world);}
function action(key,point){
 if(world.frozen)return;
 if(key!=='blur')audio.unlock();
 if(['q','zoomIn','zoomOut'].includes(key)){world.zoom=key==='q'?((world.zoom??.9)>.5?.24:.9):Math.max(.24,Math.min(1.1,(world.zoom??.9)*(key==='zoomIn'?1.15:1/1.15)));return;}
 if(key==='m'){audio.mute();world.muted=audio.muted;return;}
 if(key==='blur'){if(world.screen==='play'){world.screen='pause';audio.thrust(false);}return;}
 if(key==='p'){if(world.screen==='play'){world.screen='pause';audio.thrust(false);}else if(world.screen==='pause')world.screen='play';return;}
 if(key==='Enter'&&world.screen==='title'){launch(world);return;}
 if(key==='r'&&['win','lose'].includes(world.screen)){restart();return;}
 if((key==='e'||key===' ')&&world.screen==='play')scan(world,audio);
 if(key!=='click')return;
 const b=buttons.slice().reverse().find(b=>point.x>=b.x&&point.x<=b.x+b.w&&point.y>=b.y&&point.y<=b.y+b.h);
 if(b){if(!b.active)return;switch(b.id){case 'launch':launch(world);break;case 'restart':restart();break;case 'pause':action('p');break;case 'mute':action('m');break;case 'scan':scan(world,audio);break;case 'survey':world.autoSurvey=true;world.nav=null;break;case 'map':if(world.screen==='play')navigate({x:(point.x-b.x)/b.w*TUNE.width,y:(point.y-b.y)/b.h*TUNE.height});break;}return;}
 if(world.screen!=='play')return;
 const pos=toWorld(world,point);navigate(pos);
}
function navigate(pos){
 const b=world.bodies.find(b=>!b.hidden&&distance(b,pos)<Math.max(40,b.r));
 if(b){if(world.target===b.id&&b.revealed&&nearby(world)===b&&!b.surveyed){world.autoSurvey=true;world.nav=null;return;}world.target=b.id;const dx=world.ship.x-b.x,dy=world.ship.y-b.y,d=Math.max(1,Math.hypot(dx,dy));world.nav={x:b.x+dx/d*(b.r+95),y:b.y+dy/d*(b.r+95)};}else{world.target=null;world.nav=pos;}
 world.autoSurvey=false;
}
let last=0;
function frame(ms){const dt=Math.min(.04,(ms-last)/1000||0);last=ms;
 if(world.screen==='play'&&!world.frozen){updateShip(world,input,dt,audio);updateWorld(world,dt,audio);const follow=1-Math.exp(-dt*4);world.camera.x+=(world.ship.x-world.camera.x)*follow;world.camera.y+=(world.ship.y-world.camera.y)*follow;if(world.screen!=='play')audio.thrust(false);}
 renderSpace(ctx,world);buttons=drawHUD(ctx,world);requestAnimationFrame(frame);
}
// Paint before yielding: screenshot scenes never have an unstaged first frame.
renderSpace(ctx,world);buttons=drawHUD(ctx,world);requestAnimationFrame(frame);
