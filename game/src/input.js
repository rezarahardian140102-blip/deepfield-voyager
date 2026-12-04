export function createInput(canvas,onAction){
 const keys=new Set();const input={keys,has:(...names)=>names.some(n=>keys.has(n)),pointer:{x:640,y:400},buttons:[]};
 window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys.add(e.key.length===1?e.key.toLowerCase():e.key);if(!e.repeat)onAction(e.key.length===1?e.key.toLowerCase():e.key);});
 window.addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
 window.addEventListener('blur',()=>{keys.clear();onAction('blur');});
 function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height};}
 canvas.addEventListener('wheel',e=>{e.preventDefault();onAction(e.deltaY>0?'zoomOut':'zoomIn');},{passive:false});
 canvas.addEventListener('pointermove',e=>input.pointer=point(e));
 canvas.addEventListener('pointerdown',e=>{input.pointer=point(e);onAction('click',input.pointer);});
 return input;
}
