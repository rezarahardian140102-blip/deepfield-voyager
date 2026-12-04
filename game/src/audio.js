// All sound is synthesized after the first user gesture. No downloaded assets.
export class Audio {
 constructor(){this.ctx=null;this.muted=false;}
 unlock(){if(!this.ctx){this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.master=this.ctx.createGain();this.master.gain.value=.16;this.master.connect(this.ctx.destination);this.engine=this.ctx.createOscillator();this.engine.type='sawtooth';this.engine.frequency.value=48;this.engineGain=this.ctx.createGain();this.engineGain.gain.value=0;this.engine.connect(this.engineGain).connect(this.master);this.engine.start();}this.ctx.resume();}
 mute(){this.muted=!this.muted;if(this.ctx)this.master.gain.setTargetAtTime(this.muted?0:.16,this.ctx.currentTime,.02);}
 tone(freq,duration,type='sine',delay=0){if(!this.ctx)return;const now=this.ctx.currentTime+delay,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(freq*.7,now+duration);g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.6,now+.015);g.gain.exponentialRampToValueAtTime(.001,now+duration);o.connect(g).connect(this.master);o.start(now);o.stop(now+duration);}
 scan(){this.tone(1100,.65);this.tone(550,.5,'sine',.12);}
 discovery(){[523,659,784,1046].forEach((f,i)=>this.tone(f,.5,'sine',i*.1));}
 alarm(){this.tone(180,.24,'triangle');this.tone(240,.25,'triangle',.25);}
 thrust(on){if(this.ctx)this.engineGain.gain.setTargetAtTime(on?.12:0,this.ctx.currentTime,.08);}
}
