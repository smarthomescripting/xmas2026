/* ---------- phones: thumb stick, wording, frame rate ---------- */
const stick=$("stick"),knob=$("knob");let thumb=null;
function setJoy(x,y){joy.x=x;joy.y=y;knob.style.transform=`translate(${x*34}px,${y*34}px)`}
function moveStick(e){
  const b=stick.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/34,y=(e.clientY-b.top-b.height/2)/34;
  const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
  if(l<.18)x=y=0;setJoy(x,y);
}
function dropStick(){thumb=null;setJoy(0,0)}
stick.addEventListener("pointerdown",e=>{if(thumb!==null)return;e.preventDefault();thumb=e.pointerId;stick.setPointerCapture(thumb);moveStick(e)});
stick.addEventListener("pointermove",e=>{if(e.pointerId===thumb)moveStick(e)});
for(const ev of["pointerup","pointercancel","lostpointercapture"])stick.addEventListener(ev,e=>{if(e.pointerId===thumb)dropStick()});
stick.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("blur",dropStick);
function useTouch(){
  TOUCH=true;document.body.classList.add("touch");
  if($("gate")){$("gate").lastElementChild.textContent="Tap to begin";$("skiphint").textContent="tap to skip"}
  sentence();
}
if(TOUCH)useTouch();
addEventListener("pointerdown",e=>{if(e.pointerType==="touch"&&!document.body.classList.contains("touch"))useTouch()},true);
/* show the stick only while there is something to steer, and trade sharpness for speed on slow phones */
let seen=0,slow=0,since=0;
(function watch(t){
  const show=TOUCH&&!fl&&!anim&&!introOn;
  if((stick.style.display==="block")!==show){stick.style.display=show?"block":"none";if(!show)dropStick()}
  if(TOUCH&&seen&&!document.hidden&&t-seen<500){slow+=t-seen>40?1:0;since++}
  seen=t;
  if(since>=90){if(slow>60&&PX>.75)PX=Math.max(.75,PX*.8);slow=since=0}
  requestAnimationFrame(watch);
})(0);
