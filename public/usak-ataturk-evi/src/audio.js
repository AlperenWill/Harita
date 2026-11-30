export function createAudio(){
  let ctx,master,noise,ambience;
  function start(volume){
    if(!window.AudioContext)return;
    if(!ctx){
      ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);
      noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
      const array=noise.getChannelData(0);
      for(let i=0;i<array.length;i++)array[i]=Math.random()*2-1;
      ambience=ctx.createGain();ambience.gain.value=.022;
      const source=ctx.createBufferSource(), low=ctx.createBiquadFilter();
      source.buffer=noise;source.loop=true;low.type='lowpass';low.frequency.value=110;
      source.connect(low).connect(ambience).connect(master);source.start();
    }
    master.gain.value=volume;ctx.resume().catch(()=>{});
  }
  return {start,volume(v){if(master)master.gain.value=v;},room(inside){if(ambience)ambience.gain.setTargetAtTime(inside?.011:.025,ctx.currentTime,.15);},step(inside){
    if(!ctx||ctx.state!=='running'||!master.gain.value)return;
    const t=ctx.currentTime, n=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain();
    n.buffer=noise;f.type='lowpass';f.frequency.value=inside?330:890;
    g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.24,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.12);
    n.connect(f).connect(g).connect(master);n.start(t,Math.random());n.stop(t+.13);
  }};
}
