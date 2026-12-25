// Original, non-musical mechanical shutter foley created in Web Audio.
// Two brief, filtered noise impulses reproduce the latch opening and closing,
// with a tiny lower-frequency body knock. No audio files or network requests.
let context,noise;
export function shutterClick(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  if(!context)context=new Audio();
  if(context.state==='suspended')context.resume().catch(()=>{});
  if(!noise){noise=context.createBuffer(1,Math.ceil(context.sampleRate*.16),context.sampleRate);const data=noise.getChannelData(0);let seed=7711;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}}
  const t=context.currentTime+.008,master=context.createGain();master.gain.value=.62;master.connect(context.destination);
  function impulse(at,duration,frequency,level,q){const n=context.createBufferSource(),f=context.createBiquadFilter(),g=context.createGain();n.buffer=noise;f.type='bandpass';f.frequency.value=frequency;f.Q.value=q;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(level,at+.0018);g.gain.exponentialRampToValueAtTime(.0001,at+duration);n.connect(f);f.connect(g);g.connect(master);n.start(at);n.stop(at+duration+.004)}
  impulse(t,.044,1850,.85,.85);impulse(t+.003,.028,590,.50,1.3);impulse(t+.058,.065,2600,.68,.65);impulse(t+.062,.045,870,.41,1.1);
  setTimeout(()=>master.disconnect(),350);
 }catch(e){console.debug('Shutter audio unavailable',e)}
}
