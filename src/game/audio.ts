/** Original synthesized audio. No samples, music or sound assets are downloaded. */
export class Soundscape {
  private context:AudioContext|null=null;
  private master:GainNode|null=null;
  private drone:OscillatorNode|null=null;
  private droneGain:GainNode|null=null;
  volume=.35;muted=false;
  async start(){
    if(!this.context){
      this.context=new AudioContext();this.master=this.context.createGain();this.master.gain.value=this.muted?0:this.volume;this.master.connect(this.context.destination);
      this.drone=this.context.createOscillator();this.drone.type='sine';this.drone.frequency.value=55;
      this.droneGain=this.context.createGain();this.droneGain.gain.value=.025;this.drone.connect(this.droneGain);this.droneGain.connect(this.master);this.drone.start();
    }
    if(this.context.state==='suspended')await this.context.resume();
  }
  setVolume(n:number){this.volume=n;if(this.master&&this.context)this.master.gain.setTargetAtTime(this.muted?0:n,this.context.currentTime,.04);}
  setMuted(m:boolean){this.muted=m;this.setVolume(this.volume);}
  ambience(night:boolean,paused:boolean){if(this.droneGain&&this.context)this.droneGain.gain.setTargetAtTime(paused?.008:night?.065:.018,this.context.currentTime,1);if(this.drone&&this.context)this.drone.frequency.setTargetAtTime(night?46.25:55,this.context.currentTime,2);}
  private tone(freq:number,duration:number,gain=.15,type:OscillatorType='sine',end?:number,delay=0){
    if(!this.context||!this.master)return;const ctx=this.context,t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t);if(end)o.frequency.exponentialRampToValueAtTime(Math.max(10,end),t+duration);
    g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(gain,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+duration);
    o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.03);
  }
  private noise(duration:number,gain=.2,cutoff=1000){
    if(!this.context||!this.master)return;const ctx=this.context,b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
    const source=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=cutoff;g.gain.value=gain;source.buffer=b;source.connect(f);f.connect(g);g.connect(this.master);source.start();
  }
  play(name:string){
    switch(name){
      case 'shot':this.noise(.19,.6,2300);this.tone(95,.22,.4,'triangle',30);break;
      case 'swing':this.noise(.14,.17,1500);this.tone(210,.12,.08,'triangle',70);break;
      case 'hurt':this.noise(.2,.24,650);this.tone(65,.25,.3,'sine',30);break;
      case 'kill':this.noise(.3,.2,800);break;
      case 'loot':this.tone(523,.17,.09,'sine');this.tone(784,.3,.08,'sine',undefined,.08);break;
      case 'craft':this.noise(.07,.15,1700);this.tone(330,.2,.08,'triangle');this.tone(440,.25,.07,'triangle',undefined,.1);break;
      case 'night':this.tone(110,2,.12,'sine',55);this.tone(116.54,2,.04,'sine',58);break;
      case 'dawn':this.tone(261.6,1.4,.07,'sine');this.tone(392,1.3,.055,'sine',undefined,.25);this.tone(523,1.5,.04,'sine',undefined,.5);break;
      case 'break':this.noise(.65,.4,1400);break;
      case 'dog':this.tone(210,.12,.12,'triangle',300);this.tone(260,.18,.06,'triangle',150,.14);break;
      case 'swap':case 'empty':this.noise(.055,.13,2100);break;
      case 'dash':this.noise(.2,.12,1000);break;
      case 'step':this.noise(.035,.045,360);break;
    }
  }
  dispose(){this.drone?.stop();this.context?.close();this.context=null;}
}
