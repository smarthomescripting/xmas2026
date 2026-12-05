/* ---------- synthesized background music (original tunes) ---------- */
let musicOn=true,seq=null;
const hz=n=>440*Math.pow(2,(n-69)/12);
/* MIDI note numbers; one chord per bar of eight steps */
const TUNES={
  dark:{step:.34,chords:[[45,57,60,64],[41,53,57,60],[38,50,53,57],[40,52,56,59]],
    lead:[76,0,0,72,0,0,71,0, 72,0,0,0,69,0,0,0, 74,0,0,77,0,0,76,0, 71,0,0,0,68,0,0,0],bass:[1,0,1,0,1,0,1,1],wave:"sawtooth",lw:"square"},
  warm:{step:.24,chords:[[48,60,64,67],[45,57,60,64],[41,53,57,60],[43,55,59,62]],
    lead:[79,0,76,79,84,0,83,0, 81,0,76,0,72,74,76,0, 77,0,81,0,84,81,77,0, 79,0,83,0,86,0,83,0],bass:[1,0,0,0,1,0,0,0],wave:"triangle",lw:"sine"},
};
function note(n,at,dur,type,vol,cut){
  const o=audio.createOscillator(),g=audio.createGain(),f=audio.createBiquadFilter();
  o.type=type;o.frequency.value=hz(n);f.type="lowpass";f.frequency.value=cut||3000;
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.02);g.gain.exponentialRampToValueAtTime(.0005,at+dur);
  o.connect(f).connect(g).connect(seq.out);o.start(at);o.stop(at+dur+.05);
}
const mood=()=>fl?((now()-fl.t0)/1000>6.2?"warm":"dark"):S.on&&!S.gen?"off":"dark";
function startMusic(){
  if(seq||!audio)return;
  seq={out:audio.createGain(),i:0,at:audio.currentTime+.1,mood:"dark"};seq.out.gain.value=0;seq.out.connect(audio.destination);
  setInterval(()=>{
    const m=mood(),t=audio.currentTime;
    seq.out.gain.setTargetAtTime(musicOn&&m!=="off"?.7:0,t,.25);
    if(m!==seq.mood){seq.mood=m;seq.i=0}
    if(seq.at<t)seq.at=t+.05;
    while(seq.at<t+.35){
      const T=TUNES[m];
      if(T&&musicOn){
        const s=seq.i%32,ch=T.chords[s>>3],k=s%8,d=T.step;
        if(k===0)for(const n of ch.slice(1))note(n,seq.at,d*8,"triangle",.035,1500);
        if(T.bass[k])note(ch[0]-(m==="dark"?12:0),seq.at,d*1.1,T.wave,.11,m==="dark"?420:900);
        if(m==="warm")note(ch[1+(k%3)]+12,seq.at,d*.9,"square",.016,2200);
        if(T.lead[s])note(T.lead[s],seq.at,d*(m==="dark"?3.5:2.4),T.lw,m==="dark"?.022:.075,m==="dark"?1300:5000);
      }
      seq.i++;seq.at+=TUNES[m]?TUNES[m].step:.2;
    }
  },90);
}
function sfx(kind){
  if(!audio||!musicOn)return;
  const t=audio.currentTime,g=audio.createGain();g.connect(audio.destination);
  if(kind==="glass"){const b=audio.createBuffer(1,audio.sampleRate*.7,audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/d.length*7);
    const s=audio.createBufferSource(),f=audio.createBiquadFilter();s.buffer=b;f.type="highpass";f.frequency.value=2500;g.gain.value=.35;s.connect(f).connect(g);s.start(t);return}
  if(kind==="start"){for(let i=0;i<9;i++){const o=audio.createOscillator(),v=audio.createGain(),at=t+i*.11;o.type="sawtooth";o.frequency.value=48+i*5;v.gain.setValueAtTime(.12,at);v.gain.exponentialRampToValueAtTime(.001,at+.1);o.connect(v).connect(audio.destination);o.start(at);o.stop(at+.11)}return}
  if(kind==="lift"){const o=audio.createOscillator();o.type="sine";o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(900,t+2.5);g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+3);o.connect(g);o.start(t);o.stop(t+3);return}
  const o=audio.createOscillator(),down=kind==="down";o.type=down?"sawtooth":"square";
  o.frequency.setValueAtTime(down?420:kind==="clunk"?110:900,t);if(down)o.frequency.exponentialRampToValueAtTime(28,t+1.4);
  g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+(down?1.6:.15));o.connect(g);o.start(t);o.stop(t+1.7);
}
/* running engine (car) and generator hum */
let motor=null;
function engineSound(){
  if(!audio)return;
  if(!motor){const o=audio.createOscillator(),f=audio.createBiquadFilter(),g=audio.createGain();o.type="sawtooth";f.type="lowpass";f.frequency.value=320;g.gain.value=0;o.connect(f).connect(g).connect(audio.destination);o.start();motor={o,g}}
  const car=S.engine&&!fl,gen=S.gen&&!fl&&!S.engine,t=audio.currentTime;
  motor.o.frequency.setTargetAtTime(car?44+Math.abs(S.car.v)*14:36,t,.08);
  motor.g.gain.setTargetAtTime(!musicOn?0:car?.13:gen?.045:0,t,.1);
}
