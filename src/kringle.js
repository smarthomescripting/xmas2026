/* ---------- Kringle, the last robot that remembers Christmas ---------- */
/* kringle-lines: everything in this block is spoken in Kringle's voice (app.py reads it) */
const KL={
  boot:"Boot sequence complete. Kringle, toy delivery unit, online! Hello! Is it December the twenty-fourth yet?",
  lost:"Wait. Where is everybody? The streets used to be full of lights and songs. And my memory is all scrambled.",
  ask:"I remember pieces. Something about lights. A song. And giving things away. Can you help me remember?",
  lights:"Lights! Tiny lights on every tree and in every window. The whole street used to glow!",
  song:"I know this song! We sang it on every delivery round. All the children sang along!",
  gift:"A present? For me? Oh... now I remember. Christmas means giving things to each other!",
  done:"My memory is back! And look what was in my chest hatch: my hat! Take me with you. Christmas needs delivering.",
  ready:"Ready when you are! I'll ride in the passenger seat.",
  torch:"Too bright! I'm a robot, not a moth.",
  nope:"Hmm. That doesn't ring any bells. And I know a lot about bells.",
  fly:"We're flying! I haven't flown since my last delivery round!",
  drop:"Presents away! One for every rooftop!",
  merry:"Merry Christmas!",
};
/* end kringle-lines */

/* Kringle's lines appear in green and play one after another */
function kSay(...lines){
  lines=lines.map(touchText);
  lines.forEach((l,i)=>voice(l,i>0,"kringle"));
  let i=0;
  const show=()=>{const l=lines[i++];$("say").textContent="Kringle: "+l;$("say").classList.add("k");clearTimeout(sayT);
    sayT=setTimeout(i<lines.length?show:()=>{$("say").textContent="";$("say").classList.remove("k")},1800+l.length*55)};
  show();
}
/* a tiny original jingle from the cassette */
function jingle(){
  if(!audio||!musicOn)return;
  const N=[[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,2]];
  let at=audio.currentTime+.05;
  for(const[n,d]of N){const o=audio.createOscillator(),v=audio.createGain(),len=d*.22;
    o.type="triangle";o.frequency.value=440*Math.pow(2,(n-69)/12);
    v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(.12,at+.02);v.gain.exponentialRampToValueAtTime(.001,at+len*.95);
    o.connect(v).connect(audio.destination);o.start(at);o.stop(at+len);at+=len}
}
const kName=()=>S.kp?"Kringle":"little robot";
const memories=()=>(S.mL?1:0)+(S.mT?1:0)+(S.mG?1:0);
function remember(line){
  if(memories()<3)return kSay(line);
  S.kfix=true;sfx("click");kSay(line,KL.done);
}
function kringleAct(v,item){
  if(v==="Look at"&&!item)return say(!S.kp?"A little red robot on the workbench. Dented and dusty. A tag says: KRINGLE, TOY DELIVERY UNIT, 2031.":
    S.kfix?"Kringle, in a slightly squashed Santa hat. Ready to roll.":"Kringle. Its eyes flicker while it tries to remember.");
  if(!S.kp){
    if(item)return say("It's switched off.");
    if(!S.gen)return say("Dead. There's a charging plug on its back, but there's no power down here.");
    S.kp=true;sfx("start");return kSay(KL.boot,KL.lost,KL.ask);
  }
  if(!item)return kSay(S.kfix?KL.ready:KL.ask);
  if(item==="flashlight")return kSay(KL.torch);
  if(item==="fairy lights"){S.mL=true;S.inv=S.inv.filter(i=>i!==item);return remember(KL.lights)}
  if(item==="gloves"){S.mG=true;S.inv=S.inv.filter(i=>i!==item);return remember(KL.gift)}
  if(item==="cassette"){
    S.mT=true;S.inv=S.inv.filter(i=>i!==item);say("Kringle clicks the cassette into a slot in its chest.");
    const run=S;setTimeout(()=>{if(S===run)jingle()},2200);setTimeout(()=>{if(S===run)remember(KL.song)},7400);return;
  }
  return kSay(KL.nope);
}
function kringleHint(){
  if(!S.kp)return"The little robot on the workbench. Click it now that there's power.";
  if(S.kfix)return"";
  if(!S.mL)return has("fairy lights")?"Click 'fairy lights' in the inventory, then Kringle.":"Open the cardboard box on the oil drums by the garage door.";
  if(!S.mT)return has("cassette")?"Click 'cassette' in the inventory, then Kringle.":"Open the old car. Maybe there's music in the glovebox.";
  if(!S.mG)return"Click 'gloves' in the inventory, then Kringle. Everyone likes a present.";
  return"";
}
/* the robot itself: body, legs and arms; the arms move while Kringle talks */
function kringleParts(base,t){
  const K=MESH.kringle,body=S.kfix?K.hat:S.kp?K.on:K.off,T=t/1000;
  const talk=!!voiceSrc&&voiceWho==="kringle",b=mm(base,trans(0,S.kp?Math.sin(T*2.2)*.015:0,0));
  const L=[[body,b]];
  for(const s of[-1,1])L.push([K.leg,mm(b,trans(s*.12,.8,0))],[K.arm,mm(b,mm(trans(s*.31,1.38,0),rotX(talk?-.5+Math.sin(T*9)*.45*s:0)))]);
  return L;
}
/* presents dropped from the flying car over the warming city */
function giftDraws(age){
  const L=[];
  if(!S.kride)return L;
  fl.gifts=fl.gifts||[];
  for(let i=0;i<20;i++){
    const r=14+i*.33,dt=age-r;
    if(dt<0||dt>5)continue;
    if(!fl.gifts[i]){const a=flightPose(r).p,b=flightPose(r+.05).p;fl.gifts[i]={p:add(a,[0,-.4,0]),v:mul(sub(b,a),12)}}
    const g=fl.gifts[i],p=add(add(g.p,mul(g.v,dt)),[0,-5*dt*dt,0]);
    L.push([MESH.gifts[i%3],mm(trans(...p),mm(rotY(dt*3+i),rotX(dt*2)))]);
  }
  return L;
}
