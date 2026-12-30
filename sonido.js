// Música mística compuesta en vivo con Web Audio. No usa grabaciones.
const hz=m=>440*2**((m-69)/12);
function crearMusica(ctx){
 const sal=ctx.createGain(),com=ctx.createDynamicsCompressor(),rev=ctx.createConvolver(),hum=ctx.createGain();
 sal.gain.value=0;sal.connect(com);com.connect(ctx.destination);
 const L=Math.floor(ctx.sampleRate*4),ir=ctx.createBuffer(2,L,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3}
 rev.buffer=ir;hum.gain.value=.55;rev.connect(hum);hum.connect(sal);
 // re menor con un toque frigio: tónica, sexto, segundo rebajado, quinto
 const AC=[[50,57,62,65],[46,53,62,65],[51,58,63,67],[45,57,61,64],[50,57,62,69],[43,55,58,62]];
 const voz=(m,t,dur,vol,tipo,corte)=>{const o=ctx.createOscillator(),o2=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  o.type=o2.type=tipo;o.frequency.value=o2.frequency.value=hz(m);o.detune.value=-6;o2.detune.value=7;f.type='lowpass';f.frequency.value=corte;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.setValueAtTime(vol,t+dur*.6);g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(f);o2.connect(f);f.connect(g);g.connect(sal);g.connect(rev);for(const x of [o,o2]){x.start(t);x.stop(t+dur+.1)}};
 const campana=(m,t,vol=.1,dur=3.2)=>{const pan=ctx.createStereoPanner();pan.pan.value=Math.random()*1.2-.6;pan.connect(sal);pan.connect(rev);
  for(const [k,v,d] of [[1,1,1],[2,.35,.6],[3.01,.16,.35],[5.4,.06,.18]]){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=hz(m)*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur*d);o.connect(g);g.connect(pan);o.start(t);o.stop(t+dur*d+.05)}};
 // viento
 const vb=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),vd=vb.getChannelData(0);for(let i=0;i<vd.length;i++)vd[i]=Math.random()*2-1;
 const vi=ctx.createBufferSource(),vf=ctx.createBiquadFilter(),vg=ctx.createGain(),lf=ctx.createOscillator(),lg=ctx.createGain();
 vi.buffer=vb;vi.loop=true;vf.type='bandpass';vf.frequency.value=480;vf.Q.value=1.2;vg.gain.value=.012;lf.frequency.value=.06;lg.gain.value=260;lf.connect(lg);lg.connect(vf.frequency);vi.connect(vf);vf.connect(vg);vg.connect(sal);vi.start();lf.start();
 const COMPAS=9.6;let n=0,prox=ctx.currentTime+.1,ult=3;
 const compas=t=>{const a=AC[n%AC.length];
  voz(a[0]-12,t,COMPAS*1.35,.1,'sine',400);
  a.forEach((m,k)=>voz(m,t+k*.25,COMPAS*1.3,.034,'sawtooth',620));
  const esc=[...a.slice(1).map(m=>m+12),...a.slice(1).map(m=>m+24)];
  for(let k=0;k<12;k++){if(Math.random()<(k%4===0?.8:.42)){ult=Math.max(0,Math.min(esc.length-1,ult+Math.floor(Math.random()*5)-2));campana(esc[ult],t+k*COMPAS/12+Math.random()*.05,.045+Math.random()*.03)}}
  n++};
 return {
  hasta(t){while(prox<t){compas(Math.max(prox,ctx.currentTime+.05));prox=Math.max(prox,ctx.currentTime)+COMPAS}},
  nivel(v,s=1.5){const g=sal.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,s/3)},
  destello(sube){[74,77,81,86,89].forEach((m,k)=>campana(sube?m:m-(k%2?12:0),ctx.currentTime+k*.09,.06,2))}
 };
}
