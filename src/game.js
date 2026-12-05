"use strict";
const $=id=>document.getElementById(id);
let TOUCH=matchMedia("(pointer: coarse)").matches,PX=1.25;
const joy={x:0,y:0};
const touchText=s=>TOUCH?s.replace("Hold W to drive out","Push the stick up to drive out").replace("Hold W and drive","Push the stick up and drive").replace(/^Press /,"Tap ").replace("Press FLIGHT","Tap FLIGHT").replace(/\bClick (the|'|it|the old)/g,"Tap $1").replace("Click 'steel","Tap 'steel"):s;
const VERBS=["Look at","Take","Use","Open","Push","Pull"];
let S,verb,using,hover,sayT,pending;
function reset(){
  S={room:"attic",inv:[],drawer:false,torch:false,ikey:false,copen:false,copenA:0,found:false,gloves:false,seen:false,bed:0,moved:false,key:false,hatch:false,lid:0,dr:0,cover:false,cv:0,mkey:false,wopen:false,wa:0,hammer:false,beam:false,on:0,dopen:false,da:0,gen:false,ga:0,gopen:false,ckey:false,engine:false,kp:false,kfix:false,mL:false,mT:false,mG:false,box:false,tape:false,kride:false,car:{x:0,z:9,h:0,v:0}};
  verb=null;using=null;hover=null;clearTimeout(pending);pending=null;anim=null;fl=null;keys.clear();$("fly").style.display="none";setXmas(false);document.body.classList.remove("cine","earth");spawn("attic");
  say("Munich, 2100. Smog, drones, robots. And that humming under my bed.");ui();
}
function say(t){t=touchText(t);$("say").textContent=t;$("say").classList.remove("k");voice(t);clearTimeout(sayT);sayT=setTimeout(()=>$("say").textContent="",1800+t.length*45)}
const has=i=>S.inv.includes(i);

/* hotspots as 3D boxes: [minx,miny,minz,maxx,maxy,maxz] */
const H={
 attic:()=>[
  {n:"window",b:[-.8,1.1,-3.1,.8,2.5,-2.9]},
  {n:"computer",b:[-3.45,.86,-2.6,-2.55,1.55,-2.2]},
  {n:"desk drawer",b:[-2.75,.45,-2.05,-1.95,S.drawer?.7:.82,-1.93+S.dr]},
  ...(S.drawer&&!S.torch?[{n:"flashlight",b:[-2.65,.62,-1.8,-2.05,.9,-1.5]}]:[]),
  {n:"bookshelf",b:[-1.75,0,-3,-.9,1.75,-2.72]},
  ...BOOKS.map(k=>({n:"book",special:k.special,b:[k.x,k.y,-2.9,k.x2,k.y+k.h,k.zf+.004]})),
  {n:"chest",b:[-4,0,-1.9,-3.32,S.found&&!S.gloves?.34:.6,-.8]},
  ...(S.found&&!S.gloves?[{n:"gloves",b:[-3.8,.34,-1.8,-3.28,.8,-.95]}]:[]),
  {n:"cactus",b:[1,0,-2.65,1.55,1.15,-2.15]},
  ...(S.moved?[{n:S.hatch?"secret passage":"hatch",b:[2.1,0,-1.4,3.1,.15,-.4]}]:[]),
  {n:"bed",b:[(S.moved?.6:2.65)-1.05,0,-1.5,(S.moved?.6:2.65)+1.05,.8,-.3]},
 ],
 car:()=>[],
 garage:()=>[
  {n:"emergency generator",b:[-5,-6.2,5.4,-4.05,-4.9,6.9]},
  {n:"wall switch",b:[4.78,-5.15,10.7,5,-4.55,11.2]},
  ...WHEELS.map(([x,z],i)=>({n:"tire",i,b:[x-.17,-6.2,9+z-.38,x+.17,-5.45,9+z+.38]})),
  {n:"old car",b:[-.86,-5.9,6.8,.86,-4.75,11.2]},
  {n:kName(),b:[4.35,-5.32,6.75,4.78,S.kfix?-4.55:-4.68,7.25]},
  {n:"cardboard box",b:[-4.66,-5.25,12.36,-4.14,-4.9,12.84]},
  {n:"garage door",b:[-2.2,-6.2,13.9,2.2,-3.6,14.05]},
 ],
 lab:()=>[
  {n:"ladder",b:[2.3,-6.2,-1.4,2.9,-3,-1.2]},
  {n:"door",b:[-.95,-6.2,3.8,.95,-3.9,4.05]},
  {n:"server racks",b:[-4.2,-6.2,-3.9,-1.6,-3.9,-3]},
  {n:"big screen",b:[-1.1,-5,-4,1.5,-3.4,-3.85]},
  {n:"coffee mug",b:[-.28,-5.3,-1.6,-.02,-5,-1.34]},
  {n:"wall hatch",b:[1.7,-5.25,-4,2.5,-4.45,S.wopen&&!S.hammer?-3.9:-3.74]},
  ...(S.wopen&&!S.hammer?[{n:"hammer",b:[1.85,-5.15,-3.95,2.35,-4.55,-3.76]}]:[]),
  {n:S.cover?"GLOBAL AI SWITCH":"glass cover",b:[.45,-5.3,-1.85,1.15,-4.65,-1.25]},
 ]
};

function act(v,o,item){
  const n=o.n;
  const lk={
   "window":"2100. Megatowers, robot patrols, cars with nobody inside. No sun for years.",
   "computer":"A note: 'Chest key: in a book, second shelf from the top, middle. Brass key: where it prickles.'",
   "gloves":"Thick work gloves.",
   "desk drawer":S.drawer?(S.torch?"Empty now.":"There's a flashlight in it."):"A drawer. Closed.",
   "flashlight":"My trusty flashlight.",
   "bookshelf":"'Neural Nets for Night Owls'. Rows and rows of old books.",
   "ladder":"The way back up.",
   "door":S.dopen?"The way to the garage.":"A heavy door with a hand crank.",
   "emergency generator":S.gen?"Humming away nicely.":"An emergency generator with a big red lever.",
   "wall switch":"A switch labelled GARAGE.",
   "tire":"A fat old tire.",
   "old car":S.tape?"A 1970s coupe. Orange paint, vinyl roof, real chrome.":"A 1970s coupe. Orange paint, vinyl roof, real chrome. The glovebox is shut.",
   "garage door":S.gopen?"Open road.":"The garage door. Closed.",
   "server racks":"Thousands of blinking lights. Someone pays a huge power bill.",
   "big screen":"WORLD NETWORK: CONTROL MODE. One switch can end it.",
   "glass cover":"Armored glass over the switch. No handle, no lock. It has to be broken.",
   "GLOBAL AI SWITCH":"The label says: GLOBAL AI. No pressure.",
   "coffee mug":"Cold coffee. Something rattles at the bottom...",
   "wall hatch":S.wopen?(S.hammer?"Empty now.":"A hammer!"):"A hatch in the back wall. It has a keyhole.",
   "hammer":"A heavy hammer.",
   "hatch":"A hatch with a small brass keyhole.",
   "secret passage":"A ladder leads down into blue light.",
  };
  if(n==="little robot"||n==="Kringle")return kringleAct(v,item);
  if(n==="cardboard box"){
    if(v==="Look at"&&!item)return say(S.box?"Just old newspaper left in it.":"A dusty cardboard box. Someone wrote XMAS on it in red marker.");
    if(S.box)return say("Just old newspaper left in it.");
    S.box=true;S.inv.push("fairy lights");sfx("click");return say("Under some old newspaper: a tangle of fairy lights!");
  }
  if(n==="old car"&&v==="Open"&&!item){
    if(S.tape)return say("Just old road maps in the glovebox now.");
    S.tape=true;S.inv.push("cassette");sfx("clunk");return say("I open the glovebox. A cassette, hand-labelled: CHRISTMAS SONGS.");
  }
  if(n==="book"){
    if(!o.special)return say(v==="Look at"?"Just a normal book.":"Nothing hidden in this one.");
    if(S.ikey)return say("Just a hollow book now.");
    if(v==="Look at")return say("'The World Before the Machines'. Strangely heavy. It rattles.");
    S.ikey=true;S.inv.push("iron key");return say("The book is hollow. A small iron key!");
  }
  if(n==="door"&&v!=="Look at"){
    if(!S.on)return say("Sealed. It only unlocks when the main power is gone.");
    if(!S.dopen){S.dopen=true;sfx("clunk");return say("I turn the crank... the door grinds open. A garage!")}
    return enter("garage");
  }
  if(n==="emergency generator"&&v!=="Look at"){
    if(S.gen)return say("It's already running.");
    S.gen=true;sfx("start");return say("I throw the lever. Putt... putt... LIGHT!");
  }
  if(n==="wall switch"&&v!=="Look at"){
    if(!S.gen)return say("Click. Nothing. No power.");
    if(S.gopen)return say("The door is already open.");
    S.gopen=true;sfx("down");return say("The garage door rattles up.");
  }
  if(n==="tire"&&v!=="Look at"){
    if(o.i!==KEYWHEEL||S.ckey)return say("Just a tire.");
    S.ckey=true;S.inv.push("car key");return say("Something on top of the tire... the car key!");
  }
  if(n==="old car"&&v!=="Look at"){
    if(!has("car key"))return say("I need the key.");
    if(!S.gen)return say("Not in the dark.");
    if(!S.gopen)return say("Not with the garage door closed. I'd choke on the fumes.");
    if(!S.kp)return say("Wait. That little robot on the workbench... I can't just leave it down here in the dark.");
    if(!S.kfix)return say("Not yet. I promised to help Kringle remember Christmas.");
    return startCar();
  }
  if(v==="Look at"){
    if(n==="cactus"){S.seen=true;return say(S.key?"Just a cactus again.":"Something glints in the pot. A key! But those spines...")}
    if(n==="bed")return say(S.moved?"My bed, now somewhere else.":"It hums. Well, something UNDER it hums.");
    if(n==="chest")return say(!S.copen?"A heavy chest. Locked.":!S.found?"Pitch black inside. I can't see a thing.":S.gloves?"Nothing else in there.":"Work gloves, at the very bottom!");
    return say(lk[n]);
  }
  if(n==="chest"){
    if(item==="iron key"){S.copen=true;S.inv=S.inv.filter(i=>i!=="iron key");return say("Clunk. The chest opens. It's pitch black inside.")}
    if(!S.copen)return say("Locked. It needs a small key.");
    if(item==="flashlight"){if(S.gloves)return say("Nothing else in there.");S.found=true;return say("The beam finds a pair of gloves!")}
    return say(S.found?(S.gloves?"Nothing else in there.":"The gloves are right there."):"Too dark. I can't find anything like this.");
  }
  if(n==="gloves"){S.gloves=true;S.inv.push("gloves");return say("Got the gloves. Now nothing prickles me.")}
  if(n==="cactus"){
    if(S.key)return say("I'm not carrying a cactus around.");
    if(item==="flashlight"){S.seen=true;return say("The light catches a key in the pot!")}
    if(!has("gloves"))return say("OUCH! I can't touch that without gloves.");
    S.key=true;S.seen=true;S.inv.push("brass key");return say("Gloves on... got the brass key from the pot.");
  }
  if(item==="flashlight"){
    if(n==="bed"&&!S.moved)return say("Scratch marks on the floor! The bed has been moved. Often.");
    return say("Nothing new in this light.");
  }
  if(n==="desk drawer"&&(v==="Open"||v==="Pull"||v==="Use")){if(!S.drawer){S.drawer=true;return say("Squeak. A flashlight!")}return say("It's already open.")}
  if(n==="flashlight"&&v==="Take"){S.torch=true;S.inv.push("flashlight");return say("Got the flashlight.")}
  if(n==="bed"){
    if((v==="Push"||v==="Pull")&&!S.moved){S.moved=true;return say("HNNNG... There's a secret hatch under the bed!")}
    if(v==="Use")return say("No sleeping. Not with that humming.");
    if(v==="Push"||v==="Pull")return say("It's moved far enough.");
  }
  if(n==="hatch"){
    if(item==="brass key"){S.hatch=true;S.inv=S.inv.filter(i=>i!=="brass key");return say("Click! A secret passage goes down.")}
    if(v==="Open"||v==="Pull"||v==="Use")return say("Locked. There's a tiny keyhole.");
  }
  if(n==="secret passage"&&(v==="Use"||v==="Open"))return enter("lab");
  if(n==="computer"&&v==="Use")return say(lk.computer);
  if(n==="ladder"&&v==="Use")return enter("attic");
  if(n==="coffee mug"){
    if(S.mkey)return say("Just cold coffee now.");
    S.mkey=true;S.inv.push("steel key");return say("I tip the mug out... a steel key!")}
  if(n==="wall hatch"){
    if(item==="steel key"){S.wopen=true;S.inv=S.inv.filter(i=>i!=="steel key");sfx("clunk");return say("Clank. The wall hatch swings open. A hammer!")}
    if(!S.wopen)return say("Locked. There's a keyhole.");
    return say(S.hammer?"Empty now.":"The hammer is right there.");
  }
  if(n==="hammer"){S.hammer=true;S.inv.push("hammer");return say("Got the hammer.")}
  if(n==="glass cover"){
    if(item==="hammer"){S.cover=true;S.inv=S.inv.filter(i=>i!=="hammer");sfx("glass");return say("CRASH! The glass shatters.")}
    return say("It won't budge. I need something to smash it.");
  }
  if(n==="GLOBAL AI SWITCH"&&(v==="Use"||v==="Push"||v==="Pull")){
    if(!S.on){S.on=now();hover=null;sfx("down");say("GLOBAL AI: OFF. ...The power! I can't see a thing.")}return}
  say("That doesn't work.");
}
function enter(room){
  if(anim||(S.on&&room!=="garage"))return;
  clearTimeout(pending);verb=null;using=null;hover=null;keys.clear();
  if(room==="lab")S.hatch=true;
  anim={room,t0:now(),path:climbPath(room)};
  say(room==="lab"?"Down we go...":room==="garage"?"Through the door...":"Up we go...");ui();
}
const dark=()=>!!S.on&&!S.gen&&(S.room==="lab"||S.room==="garage");
const DIRECT=["door","emergency generator","wall switch","tire","old car","little robot","Kringle","cardboard box"];
function choose(o){
  if(anim||!o||fl)return;
  if(dark()){
    if(!S.beam)return say("Pitch black. I need light.");
    if(S.room==="lab"&&o.n==="ladder")return say("The hatch up there slammed shut. I need another way out.");
    if(S.room==="lab"&&o.n!=="door")return say("Dead. Everything is switched off.");
  }
  if(S.on&&S.room==="lab"&&o.n==="ladder")return say("The hatch up there slammed shut. I need another way out.");
  const v=verb,item=using;verb=null;using=null;
  clearTimeout(pending);
  pending=setTimeout(()=>{if(v||item)act(v||"Use",o,item);else if(DIRECT.includes(o.n))act("Use",o);else if(o.n==="secret passage")enter("lab");else if(o.n==="ladder")enter("attic");else act("Look at",o);ui()},150);
  ui();
}
function sentence(){
  let s=using?"Use "+using+" with":(verb||(hover?"":S.room==="car"?(TOUCH?"Stick: drive and steer · drag: look":"W / S drive · A / D steer · drag to look"):(TOUCH?"Stick: walk · drag: look · tap: use":"WASD to walk · drag to look · click things")));
  $("sentence").textContent=(s+" "+(hover||"")).trim();
}
const svg=b=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+b+'</svg>';
const keyArt=(c,d)=>svg(`<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><circle cx="15" cy="16" r="9"/><path d="M22 23 40 41M33 34l6-6M39 40l5-5"/></g><circle cx="15" cy="16" r="3" fill="${d}"/>`);
const ICON={
  "car key":svg('<rect x="4" y="22" width="16" height="22" rx="7" fill="#8a4b26" transform="rotate(-18 12 33)"/><circle cx="17" cy="17" r="8" fill="none" stroke="#c9d2de" stroke-width="3"/><circle cx="29" cy="20" r="7" fill="#aab4c4"/><path d="M34 22l11 6-2 4-4-1-1 3-4-2-1-4z" fill="#aab4c4"/><circle cx="29" cy="20" r="2.5" fill="#39425a"/>'),
  "steel key":keyArt("#8fd0e8","#2f6c84"),
  "hammer":svg('<g transform="rotate(35 24 24)"><rect x="21" y="14" width="6" height="30" rx="2" fill="#b0763c"/><path d="M9 7h24l7 3v6l-7 3H9z" fill="#aab4c4" stroke="#5b6476" stroke-width="1.5"/></g>'),
  "flashlight":svg('<g transform="rotate(-40 24 24)"><rect x="5" y="19" width="24" height="11" rx="3" fill="#d8392f"/><rect x="9" y="19" width="3" height="11" fill="#8f1f1a"/><path d="M29 18l9-4v21l-9-4z" fill="#b9c2cf"/><rect x="38" y="14" width="3" height="21" rx="1" fill="#fff2a8"/><rect x="15" y="16" width="6" height="3" rx="1" fill="#333a48"/></g>'),
  "iron key":keyArt("#aab4c4","#5b6476"),
  "brass key":keyArt("#f2b63d","#8a5d12"),
  "fairy lights":svg('<path d="M4 10q10 14 20 4t20 8M6 34q10-12 20-2t18-6" fill="none" stroke="#2f5d3a" stroke-width="2.5"/><g stroke="#000a" stroke-width=".8"><circle cx="10" cy="16" r="4" fill="#ff3b4e"/><circle cx="20" cy="17" r="4" fill="#ffe66b"/><circle cx="31" cy="13" r="4" fill="#4ee08a"/><circle cx="41" cy="20" r="4" fill="#4aa8ff"/><circle cx="12" cy="30" r="4" fill="#ffe66b"/><circle cx="24" cy="32" r="4" fill="#4aa8ff"/><circle cx="37" cy="29" r="4" fill="#ff3b4e"/></g>'),
  "cassette":svg('<rect x="3" y="11" width="42" height="27" rx="3" fill="#2b2f3a" stroke="#8892a8" stroke-width="1.5"/><rect x="9" y="15" width="30" height="9" rx="1" fill="#f4e9d0"/><path d="M12 20h24" stroke="#d8392f" stroke-width="2"/><circle cx="16" cy="30" r="4" fill="#d9dde6"/><circle cx="32" cy="30" r="4" fill="#d9dde6"/><rect x="20" y="27" width="8" height="6" fill="#111"/>'),
  "gloves":svg('<g fill="#e08a2e" stroke="#7a4310" stroke-width="1.5" stroke-linejoin="round"><path d="M5 40V20q0-3 3-3t3 3V12q0-3 3-3t3 3v-3q0-3 3-3t3 3v6q4-4 6-1t-4 12v14z"/><path d="M27 42V28q0-3 3-3t3 3v-6q0-3 3-3t3 3v2q3-3 5-1t0 6l-3 6v7z"/></g><path d="M5 35h18M27 37h14" stroke="#38445c" stroke-width="5"/>'),
};
const ABOUT={"flashlight":"Batteries still good.","iron key":"A small iron key. Smells of old paper.","brass key":"A small brass key.","gloves":"Thick work gloves.","steel key":"A steel key. Still smells of coffee.","hammer":"A heavy hammer.","car key":"A car key on a faded leather tag.","fairy lights":"A tangle of fairy lights. Some bulbs still work.","cassette":"A cassette labelled CHRISTMAS SONGS, in neat handwriting."};
function ui(){
  $("verbs").replaceChildren(...VERBS.map(v=>{const b=document.createElement("button");b.textContent=v;b.setAttribute("aria-pressed",verb===v);b.onclick=()=>{verb=verb===v?null:v;using=null;ui()};return b}));
  const inv=$("inv");
  inv.replaceChildren(...S.inv.map(i=>{const b=document.createElement("button");b.innerHTML=ICON[i]+"<span></span>";b.lastChild.textContent=i;b.lastChild.style.opacity=1;b.title=i;b.setAttribute("aria-pressed",using===i);
    b.onclick=()=>{if(dark()&&i==="flashlight"){S.beam=true;verb=using=null;sfx("click");say("Click. Let there be light. Now, a way out...")}else if(verb==="Look at"){say(ABOUT[i]);verb=null}else{using=using===i?null:i;verb=null}ui()};return b}));
  if(!S.inv.length){const s=document.createElement("span");s.textContent="inventory empty";inv.append(s)}
  sentence();
}
function hintText(){
  if(S.room==="car")return S.car.z<24?"Hold W and drive up the ramp.":"Press Flight mode.";
  if(S.on){
    if(dark()&&!S.beam)return "Click the flashlight in your inventory.";
    if(S.room==="lab")return S.dopen?"Walk through the door.":"There's a door on the wall behind you.";
    if(!S.gen)return "The emergency generator is on the wall to your right as you come in.";
    const k=kringleHint();if(k)return k;
    if(!S.gopen)return "Find the GARAGE switch on a side wall.";
    if(!S.ckey)return "Check the tires of the car, one by one.";
    return "Click the old car to start it.";
  }
  if(S.room==="lab")return S.cover?"Pull the GLOBAL AI SWITCH.":
    has("hammer")?"Click 'hammer' in the inventory, then the glass cover.":
    S.wopen?"Take the hammer out of the wall hatch.":
    has("steel key")?"Click 'steel key', then the wall hatch at the back.":"Use the coffee mug.";
  return !S.moved?"Push the bed.":
    S.hatch?"Click the secret passage.":
    has("brass key")?"Click 'brass key' in the inventory, then the hatch.":
    has("gloves")?"With gloves on, take the cactus.":
    S.found?"Take the gloves out of the chest.":
    S.copen?(has("flashlight")?"Click the flashlight in the inventory, then the chest.":"You need light. Check the desk drawer."):
    has("iron key")?"Click 'iron key' in the inventory, then the chest by the left wall.":
    "Bookshelf, second shelf from the top, middle: open that book.";
}
$("hint").onclick=()=>say(hintText());
