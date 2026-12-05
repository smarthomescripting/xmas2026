/* ---------- opening text scroller ---------- */
let introOn=true,introRun=false;
function endIntro(){
  if(!introOn)return;introOn=false;
  const el=$("intro");el.style.opacity=0;el.style.pointerEvents="none";setTimeout(()=>el.remove(),1000);
  say("Munich, 2100. Smog, drones, robots. And that humming under my bed.");
}
function beginCrawl(){
  introRun=true;unlockAudio();
  $("gate").style.display="none";$("crawl").style.display="block";$("skiphint").style.display="block";
  for(const el of $("story").children)voice(el.textContent,true);
  const story=$("story"),h=story.parentElement.clientHeight,total=h*.62+story.offsetHeight,t0=now();
  (function roll(){
    if(!introOn)return;
    const y=(now()-t0)/27000*total;
    story.style.top=(h-y)+"px";
    if(y<total)requestAnimationFrame(roll);else endIntro();
  })();
}
function introInput(){if(!introRun)beginCrawl();else endIntro()}
$("intro").addEventListener("click",introInput);
addEventListener("keydown",e=>{
  if(!introOn||e.metaKey||e.ctrlKey||e.altKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!introRun)beginCrawl();else if(e.code==="Space"||e.code==="Escape"||e.code==="Enter")endIntro();
},true);
