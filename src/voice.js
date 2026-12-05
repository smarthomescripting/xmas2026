/* ---------- spoken text (ElevenLabs via the Flask server's /voice) ---------- */
/* Plays through the game's Web Audio context, so it works on iOS once audio is
   unlocked. Opened without the server, fetches fail and the game stays silent. */
let voiceOn=localStorage.getItem("voice")!=="off",voiceGen=0,voiceSrc=null,voiceQ=[];
const voiceBufs=new Map();
function voiceStop(){voiceGen++;voiceQ=[];if(voiceSrc){try{voiceSrc.stop()}catch(e){}voiceSrc=null}}
async function voiceLoad(text){
  if(!voiceBufs.has(text))voiceBufs.set(text,fetch("voice?text="+encodeURIComponent(text))
    .then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()})
    .then(b=>audio.decodeAudioData(b))
    .catch(e=>{voiceBufs.delete(text);throw e}));
  return voiceBufs.get(text);
}
async function voicePlay(gen){
  if(gen!==voiceGen||voiceSrc||!voiceQ.length)return;
  const text=voiceQ.shift();
  if(voiceQ.length)voiceLoad(voiceQ[0]).catch(()=>{});  /* fetch the next line while this one plays */
  let buf;try{buf=await voiceLoad(text)}catch(e){return voicePlay(gen)}
  if(gen!==voiceGen)return;
  const src=audio.createBufferSource(),g=audio.createGain();
  g.gain.value=1.6;src.buffer=buf;src.connect(g).connect(audio.destination);
  src.onended=()=>{if(voiceSrc===src){voiceSrc=null;voicePlay(gen)}};
  voiceSrc=src;src.start();
}
/* voice(text) interrupts whatever is being said; voice(text,true) queues behind it */
function voice(text,queue){
  text=(text||"").trim();
  if(!text||!voiceOn||!audio||location.protocol==="file:")return;
  if(!queue)voiceStop();
  voiceQ.push(text);voicePlay(voiceGen);
}
function toggleVoice(){
  voiceOn=!voiceOn;localStorage.setItem("voice",voiceOn?"on":"off");
  $("voice").setAttribute("aria-pressed",voiceOn);if(!voiceOn)voiceStop();
}
$("voice").setAttribute("aria-pressed",voiceOn);
$("voice").onclick=toggleVoice;
