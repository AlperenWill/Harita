import { buildings } from './layout.js';

const shopNames=new Set(buildings.filter(b=>b.shop).map(b=>b.shop.name));

export function atmosphere() {
  let context, output, ambient, waves, wind, town, lastBird=0, nextStep=0, buffer;
  function noise(seconds) {
    const result=context.createBuffer(1,Math.floor(context.sampleRate*seconds),context.sampleRate);
    const samples=result.getChannelData(0);
    for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
    return result;
  }
  function layer(type,frequency) {
    const source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
    source.buffer=buffer; source.loop=true;
    filter.type=type; filter.frequency.value=frequency;
    gain.gain.value=0;
    source.connect(filter).connect(gain).connect(ambient);
    source.start();
    return gain.gain;
  }
  function start() {
    if(!context) {
      const Audio=window.AudioContext??window.webkitAudioContext;
      if(!Audio) return;
      context=new Audio();
      output=context.createGain();
      output.gain.value=0;
      output.connect(context.destination);
      ambient=context.createGain();
      ambient.connect(output);
      buffer=noise(3);
      waves=layer('lowpass',560); wind=layer('bandpass',325); town=layer('bandpass',510);
    }
    context.resume().catch(()=>{});
  }
  function cue(type,frequency,duration,level,destination) {
    const now=context.currentTime, source=context.createBufferSource();
    const filter=context.createBiquadFilter(), gain=context.createGain();
    source.buffer=buffer;
    filter.type=type;
    filter.frequency.value=frequency;
    gain.gain.setValueAtTime(level,now);
    gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
    source.connect(filter).connect(gain).connect(destination);
    source.start(now,Math.random());
    source.stop(now+duration);
  }
  function bird() {
    const now=context.currentTime;
    for(let i=0;i<2;i++){
      const start=now+i*.16, osc=context.createOscillator(), gain=context.createGain();
      osc.type='triangle';
      osc.frequency.setValueAtTime(690+i*140,start);
      osc.frequency.exponentialRampToValueAtTime(1300+i*130,start+.07);
      osc.frequency.exponentialRampToValueAtTime(790,start+.16);
      gain.gain.setValueAtTime(.0001,start);
      gain.gain.exponentialRampToValueAtTime(.011,start+.045);
      gain.gain.exponentialRampToValueAtTime(.0001,start+.18);
      osc.connect(gain).connect(ambient);
      osc.start(start); osc.stop(start+.19);
    }
  }
  return {
    start,
    tick(settings,zone,time,speed,active){
      if(!context) return;
      const now=context.currentTime;
      const smooth=(gain,value)=>gain.setTargetAtTime(value,now,.16);
      smooth(output.gain,active&&!settings.muted?settings.volume/100:0);
      smooth(ambient.gain,settings.ambient/100);
      const coast=zone==='Sahil'||zone==='Mendirek', island=zone==='Güvercinada';
      const indoors=zone==='Kervansaray'||shopNames.has(zone);
      smooth(waves,(coast?.22:island?.055:.012)*(.64+.36*Math.sin(time*.78)));
      smooth(wind,island?.17:coast?.07:.021);
      smooth(town,coast?.027:indoors?.037:.082);
      if(active && !settings.muted && coast && now-lastBird>17){
        bird();
        lastBird=now+Math.random()*11;
      }
      if(active && !settings.muted && speed>.08 && now>=nextStep){
        cue('lowpass',zone==='Mendirek'?470:island?680:1040,.14,.087,output);
        nextStep=now+(speed>4?.26:.43);
      }
    },
  };
}
