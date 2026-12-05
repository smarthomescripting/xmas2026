/* ---------- Earth data (hand-drawn, approximate coastlines) ---------- */
const poly=s=>s.split(" ").map(p=>p.split(",").map(Number));
const LAND=[
"-168,66 -162,70 -156,71 -141,70 -128,70 -115,68 -108,68 -95,72 -90,69 -85,70 -81,68 -88,64 -94,60 -92,57 -82,55 -80,51 -76,55 -78,62 -70,61 -65,60 -61,56 -56,53 -60,50 -66,50 -65,47 -60,46 -66,44 -70,42 -74,40 -76,35 -81,32 -80,27 -81,25 -83,29 -85,30 -89,29 -94,29 -97,26 -97,22 -95,19 -91,19 -87,21 -88,16 -83,15 -83,10 -78,9 -80,7 -86,11 -92,14 -97,16 -105,20 -110,23 -115,30 -112,29 -114,31 -117,33 -121,35 -124,40 -124,48 -130,54 -137,59 -148,61 -158,56 -164,55 -158,59 -165,61",
"-78,9 -72,12 -63,10 -52,5 -50,0 -44,-2 -35,-6 -39,-14 -41,-22 -48,-26 -53,-34 -58,-35 -57,-38 -65,-41 -65,-45 -69,-51 -68,-55 -74,-52 -73,-42 -71,-30 -70,-18 -76,-14 -81,-6 -80,0",
"-17,15 -17,21 -13,28 -10,31 -6,36 0,36 10,37 11,33 20,31 25,32 32,31 35,28 37,22 39,16 43,12 51,12 48,5 41,-2 39,-7 40,-15 35,-20 33,-26 27,-34 20,-35 18,-32 12,-18 14,-11 9,-2 9,4 5,4 -4,5 -8,4 -13,9",
"-9,37 -9,43 -2,43 -1,46 -5,48 2,51 4,52 8,54 8,57 11,56 10,54 19,54 22,57 24,60 22,60 21,65 18,63 17,61 18,60 16,56 13,55 11,59 7,58 5,59 5,62 12,66 19,70 28,71 41,67 33,66 38,64 44,66 45,68 60,69 68,68 73,73 87,75 104,78 113,74 130,73 141,72 160,70 179,69 179,65 170,60 163,60 156,51 156,57 163,62 155,59 143,59 135,55 141,53 140,48 131,43 129,36 126,34 126,39 121,39 118,39 122,37 120,34 122,30 117,24 110,20 108,22 106,19 109,12 105,9 101,13 100,8 104,1 101,3 98,8 98,16 94,16 91,23 87,22 80,15 78,8 73,17 72,21 67,25 57,25 51,28 48,30 51,25 56,26 60,22 52,16 43,13 39,21 35,28 34,31 36,36 27,37 26,40 23,40 24,38 22,37 19,42 14,45 12,45 18,40 16,38 12,42 8,44 3,43 -1,37 -6,36",
"-5,50 1,51 2,53 -2,56 -2,58 -5,58 -5,55 -3,53 -5,52","-10,52 -6,52 -6,55 -10,54","-24,64 -14,64 -15,66 -23,66",
"114,-22 122,-17 130,-12 136,-12 136,-15 140,-18 142,-11 146,-19 153,-26 150,-37 146,-39 140,-38 135,-35 131,-31 123,-34 115,-34",
"-52,60 -43,60 -40,65 -22,70 -20,76 -18,81 -35,84 -60,82 -72,78 -58,75 -52,69",
"130,31 136,34 141,35 142,40 141,41 139,38 132,35","140,42 145,43 142,45",
"173,-35 178,-38 175,-41","172,-41 174,-42 170,-46 167,-46","44,-16 49,-12 50,-17 47,-25 44,-24",
"95,5 99,3 106,-3 106,-6 102,-4","109,1 114,5 119,5 117,-3 111,-3","105,-6 114,-7 114,-9 106,-8","131,-1 141,-3 150,-10 142,-9 132,-3","120,18 122,18 124,13 126,7 122,7 120,15",
"-85,22 -75,20 -78,22","-80,64 -65,63 -62,67 -75,73 -90,73 -80,70","-120,69 -102,69 -105,73 -118,73","-90,76 -62,82 -75,83 -95,80",
"-180,-78 -150,-76 -120,-73 -75,-72 -62,-64 -57,-63 -62,-70 -40,-78 -10,-71 40,-68 90,-66 140,-67 170,-72 180,-78 180,-90 -180,-90"
].map(poly);
const SEAS=["28,41.5 31,46 37,45 41,42 36,41","48,45 53,46 54,41 54,37 49,37 50,41"].map(poly);
const landTex=(()=>{
  const c=document.createElement("canvas");c.width=2048;c.height=1024;const x=c.getContext("2d");
  x.fillStyle="#000";x.fillRect(0,0,2048,1024);x.filter="blur(2px)";
  const fill=(list,col)=>{x.fillStyle=col;for(const p of list){x.beginPath();p.forEach(([lo,la],i)=>x[i?"lineTo":"moveTo"]((lo+180)/360*2048,(90-la)/180*1024));x.fill()}};
  fill(LAND,"#fff");fill(SEAS,"#000");
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;
})();
const emptyVAO=gl.createVertexArray();

/* ---------- player and camera ---------- */
const SPAWN={attic:{x:0,y:1.68,z:2.72,yaw:0,pitch:-.23},lab:{x:-.4,y:-4.4,z:3.3,yaw:.04,pitch:-.17},fromLab:{x:1.5,y:1.65,z:1.4,yaw:-.45,pitch:-.25},garage:{x:0,y:-4.45,z:4.9,yaw:Math.PI,pitch:-.2}};
const pl={...SPAWN.attic,step:0};
const keys=new Set();
let anim=null;
const cam={e:[0,1.68,2.72],d:[0,-.23,-1],f:[0,0,-1],r:[1,0,0],u:[0,1,0],fy:1,asp:1.7};
const dirOf=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];
function spawn(name){Object.assign(pl,SPAWN[name],{step:0});cam.e=[pl.x,pl.y,pl.z];cam.d=dirOf(pl.yaw,pl.pitch)}

/* furniture as floor rectangles [minx,minz,maxx,maxz] */
const BOUNDS={attic:[-3.7,-2.72,3.7,2.75],lab:[-4.7,-3.7,4.7,3.7],garage:[-4.7,4.45,4.7,13.6]};
const SOLID={
  garage:()=>[[-1.15,6.7,1.15,11.4],[-5,5.45,-4.15,6.85],[4.1,5.2,5,7.4],[-5,9,-4.15,9.8],[-4.8,12.2,-3.35,13.5],[3.9,12.6,4.7,13.4]],
  attic:()=>{const bx=2.65+S.bed;return[[-3.8,-2.9,-1.8,-1.95],[-3.3,.45,-2.65,1.06],[-1.75,-3,-.9,-2.6],[1.0,-2.65,1.55,-2.15],[-4,-1.9,-3.3,-.8],[bx-1.05,-1.5,bx+1.05,-.3]]},
  lab:()=>[[-4.2,-3.9,-1.5,-3.15],[-5,-1.6,-4.35,.25],[-.5,-1.95,1.4,-1.1],[-4.1,.45,-2.9,1.9],[-2.65,-1.45,-1.55,-.35],[3.6,-3.6,4.6,-2.7],[2.3,-1.4,2.9,-1.25]],
};
const BODY=.22;
const blocked=(x,z)=>SOLID[S.room]().filter(r=>x>r[0]-BODY&&x<r[2]+BODY&&z>r[1]-BODY&&z<r[3]+BODY);
function walkStep(dt){
  const k=c=>keys.has(c)?1:0;
  pl.yaw+=(k("ArrowRight")-k("ArrowLeft"))*dt*1.9;
  let f=k("KeyW")+k("ArrowUp")-k("KeyS")-k("ArrowDown")-joy.y,r=k("KeyD")-k("KeyA")+joy.x;
  if(!f&&!r)return;
  const l=Math.hypot(f,r),speed=(keys.has("ShiftLeft")||keys.has("ShiftRight")?3.8:2.2)*dt*Math.min(1,l)/l;
  const dx=(Math.sin(pl.yaw)*f+Math.cos(pl.yaw)*r)*speed,dz=(-Math.cos(pl.yaw)*f+Math.sin(pl.yaw)*r)*speed;
  const B=BOUNDS[S.room],inside=blocked(pl.x,pl.z).map(String);
  const free=(x,z)=>blocked(x,z).every(r=>inside.includes(String(r)));
  /* one axis at a time, so you slide along furniture */
  const nx=Math.max(B[0],Math.min(B[2],pl.x+dx));if(free(nx,pl.z))pl.x=nx;
  const nz=Math.max(B[1],Math.min(B[3],pl.z+dz));if(free(pl.x,nz))pl.z=nz;
  pl.step+=dt*(speed/dt)*4.2;
  if(S.room==="lab"&&S.dopen&&S.da>.8&&Math.abs(pl.x)<.65&&pl.z>3.5&&dz>0)enter("garage");
  if(!S.on&&S.room==="attic"&&S.hatch&&pl.x>2.2&&pl.x<3.0&&pl.z>-1.3&&pl.z<-.5)enter("lab");
}
function gameCamera(dt){
  if(anim){climbCamera();return}
  if(S.room==="car"){driveCamera(dt);return}
  walkStep(dt);
  if(anim)return;
  cam.e=[pl.x,pl.y+Math.sin(pl.step*2)*.022,pl.z];cam.d=dirOf(pl.yaw,pl.pitch);
}

/* climbing the ladder: [seconds, eye, target] */
const poseKey=(t,p)=>[t,[p.x,p.y,p.z],add([p.x,p.y,p.z],mul(dirOf(p.yaw,p.pitch),2))];
function climbPath(room){
  const here=[0,cam.e.slice(),add(cam.e,mul(cam.d,2))];
  if(room==="garage")return[here,[1.1,[0,-4.45,3.1],[0,-4.7,6]],poseKey(2.4,SPAWN.garage)];
  if(room==="lab")return[here,
    [1.2,[2.6,1.55,-.15],[2.6,-.2,-1.15]],[2.1,[2.6,.75,-.78],[2.6,-1.2,-1.3]],[3.0,[2.6,-.35,-.74],[2.6,-1.9,-1.3]],
    [4.0,[2.6,-1.8,-.72],[2.6,-3.2,-1.3]],[5.0,[2.6,-3.5,-.66],[2.6,-4.5,-1.32]],[5.9,[2.4,-4.4,.3],[1.2,-4.8,-1.5]],poseKey(7.2,SPAWN.lab)];
  return[here,
    [1.3,[2.6,-4.5,-.3],[2.6,-3.6,-1.3]],[2.2,[2.6,-3.5,-.68],[2.6,-2.0,-1.3]],[3.2,[2.6,-1.9,-.74],[2.6,-.4,-1.3]],
    [4.2,[2.6,-.25,-.76],[2.6,1.0,-1.35]],[5.1,[2.55,1.3,-.55],[1.6,1.0,-1.9]],poseKey(6.3,SPAWN.fromLab)];
}
function climbCamera(){
  const t=(now()-anim.t0)/1000,P=anim.path,end=P[P.length-1][0];
  cam.e=spline(P,Math.min(t,end),1);cam.d=norm(sub(spline(P,Math.min(t,end),2),cam.e));
  /* a gentle bob on every rung while on the ladder */
  if(anim.room!=="garage"&&t>2&&t<end-2)cam.e[1]+=Math.sin(t*11)*.025;
  if(t>=end){const room=anim.room;anim=null;S.room=room;spawn(room==="attic"?"fromLab":room);
    say(room==="lab"?"Whoa. A secret lab. Under MY bed?":room==="garage"?"A garage... and is that a real car?":"Back in the attic.");ui()}
}

/* ---------- driving ---------- */
const carY=z=>-6.2+Math.max(0,Math.min(1,(z-14)/10))*3.35;
const carPitch=z=>{const a=(carY(z+1.4)-carY(z-1.4))/2.8;return Math.atan(a)};
function carMatrix(c){return mm(trans(c.x,carY(c.z),c.z),mm(rotY(c.h),rotX(-carPitch(c.z))))}
function startCar(){
  clearTimeout(pending);S.engine=true;S.kride=true;S.room="car";S.inv=S.inv.filter(i=>i!=="car key");hover=null;verb=using=null;keys.clear();
  pl.yaw=0;pl.pitch=-.12;sfx("start");say("VROOOM! She still runs. Hold W to drive out.");ui();
}
function driveStep(dt){
  const c=S.car,k=n=>keys.has(n)?1:0;
  const one=v=>Math.max(-1,Math.min(1,v));
  const gas=one(k("KeyW")+k("ArrowUp")-k("KeyS")-k("ArrowDown")-joy.y*1.3),steer=one(k("KeyA")+k("ArrowLeft")-k("KeyD")-k("ArrowRight")-joy.x);
  c.v+=gas*5*dt;c.v*=Math.pow(gas?.75:.12,dt);c.v=Math.max(-2.5,Math.min(7,c.v));
  c.h=Math.max(-.45,Math.min(.45,c.h+steer*dt*Math.max(-1,Math.min(1,c.v/2))*.8));
  c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;
  /* walls: wide in the garage, narrow through the door and up the ramp */
  const wide=c.z<11?3.4:c.z<26?Math.max(1.05,3.4-(c.z-11)*2.4):8;
  if(Math.abs(c.x)>wide){c.x=Math.sign(c.x)*wide;c.h*=.9}
  if(c.z<6.5){c.z=6.5;c.v=0}if(c.z>34){c.z=34;c.v=0}
  const out=c.z>=24;$("fly").style.display=out&&!fl?"block":"none";
  if(out&&!c.told){c.told=true;say("Out on the street. Press FLIGHT MODE!")}
}
function driveCamera(dt){
  driveStep(dt);
  const M=carMatrix(S.car),at=p=>[0,1,2].map(i=>M[i]*p[0]+M[4+i]*p[1]+M[8+i]*p[2]+M[12+i]);
  const e=[.38,1.3,-.28],d=[-Math.sin(pl.yaw)*Math.cos(pl.pitch),Math.sin(pl.pitch),Math.cos(pl.yaw)*Math.cos(pl.pitch)];
  cam.e=at(e);cam.d=norm(sub(at(add(e,d)),cam.e));
}

/* ---------- flight ---------- */
const CAPTIONS=[[0,"Flight mode"],[3,"Munich, 2100"],[6.2,"The switch takes effect"],[13,"A warmer world"],[21.5,""],[24,"The planet is healing"],[32,"Dystopia switched off — drag to rotate · press R to play again"]];
const END=21.5;
function spline(P,t,k){
  let i=0;while(i<P.length-2&&t>P[i+1][0])i++;
  const a=P[i],b=P[i+1],h=b[0]-a[0],u=Math.min(1,Math.max(0,(t-a[0])/h)),u2=u*u,u3=u2*u;
  const tan=j=>{const p=P[Math.max(0,j-1)],n=P[Math.min(P.length-1,j+1)];return n[k].map((v,c)=>(v-p[k][c])/(n[0]-p[0]||1))};
  const m0=i===0?[0,0,0]:tan(i),m1=tan(i+1);
  return a[k].map((p,c)=>(2*u3-3*u2+1)*p+(u3-2*u2+u)*h*m0[c]+(-2*u3+3*u2)*b[k][c]+(u3-u2)*h*m1[c]);
}
/* where the flying car is at time t, and which way it points */
function flightPose(t){
  const p=spline(fl.route,t,1),a=spline(fl.route,Math.max(0,t-.25),1),b=spline(fl.route,t+.25,1);
  let d=sub(b,a);d=t<.8?[Math.sin(fl.h),0,Math.cos(fl.h)]:norm(d);
  return{p,d,h:Math.atan2(d[0],d[2]),pitch:Math.asin(Math.max(-1,Math.min(1,d[1])))*.6};
}
function flightCamera(t){
  const now_=flightPose(t),past=flightPose(Math.max(0,t-.5));
  const chase=add(past.p,add(mul(past.d,-7.5),[0,3,0]));
  const u=smooth(0,2.6,t);
  cam.e=fl.eye.map((v,i)=>v+(chase[i]-v)*u);
  const look=add(now_.p,[0,.8,0]);
  cam.d=norm(sub(fl.target.map((v,i)=>v+(look[i]-v)*smooth(0,1.6,t)),cam.e));
}
let fl=null,yaw=0,pitch=0,zoom=1,drag=null,xmas=false,audio;
function startFlight(){
  if(fl||S.room!=="car"||S.car.z<24)return;
  const c=S.car,p=[c.x,carY(c.z),c.z];
  keys.clear();$("fly").style.display="none";setXmas(true);
  fl={t0:now(),chimed:false,h:c.h,eye:cam.e.slice(),target:add(cam.e,mul(cam.d,6)),route:[
    [0,p],[2,[c.x*.6,p[1]+1.8,p[2]+5]],[4.5,[2,6,40]],[7.5,[14,12,25]],[10.5,[17,14,0]],[13.5,[4,18,-17]],[16.5,[-16,25,-4]],[19,[-10,44,15]],[22,[6,76,24]],[24,[18,100,26]]]};
  yaw=-11.6*Math.PI/180;pitch=48*Math.PI/180;zoom=1;
  sfx("lift");document.body.classList.add("cine");scrollTo(0,0);
}
$("fly").onclick=startFlight;

/* ---------- rendering ---------- */
function drawMesh(p,mesh,model){gl.uniformMatrix4fv(p.u("uM"),false,model||IDENT);gl.bindVertexArray(mesh.vao);gl.drawArrays(gl.TRIANGLES,0,mesh.n)}

/* radius of the wave that switches the dystopia off */
const waveRadius=()=>{if(!fl)return 0;const a=(now()-fl.t0)/1000-6.2;return a<=0?0:a*a*4};
function renderScene(t){
  const e=cam.e,f=cam.d,r=norm(cross(f,[0,1,0])),u=cross(r,f);cam.f=f;cam.r=r;cam.u=u;
  cam.asp=RT.W/RT.H;cam.fy=Math.max(.9,Math.min(1.45,2*Math.atan((fl?.74:.92)/cam.asp)));
  const vp=mm(persp(cam.fy,cam.asp,.05,400),lookAt(e,add(e,f)));
  const inAttic=Math.abs(e[0])<4.05&&Math.abs(e[2])<3.05&&e[1]>=-.05&&e[1]<3.7;
  let zones;
  if(fl)zones=["outside","attic","garage"];
  else if(S.room==="car"||S.room==="garage"&&!anim)zones=["garage",...(S.room==="garage"?["lab"]:[]),...(S.gopen?["outside"]:[])];
  else{zones=e[1]<-.05?["lab","shaft","attic"]:inAttic?(S.hatch?["attic","shaft","lab","outside"]:["attic","shaft","outside"]):["outside","attic"];
    if(S.dopen&&zones.includes("lab"))zones.push("garage")}
  /* shadows */
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(depth.p);gl.viewport(0,0,SM,SM);
  for(const z of zones)if(SHADOW[z]){gl.bindFramebuffer(gl.FRAMEBUFFER,SHADOW[z].f);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(depth.u("uVP"),false,lightVP[z]);
    for(const[m,mat]of dynamics(z,t))if(m!==MESH.holo)drawMesh(depth,m,mat);if(z==="lab")drawMesh(depth,MESH.ladder)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.ms);gl.viewport(0,0,RT.W,RT.H);gl.clearColor(.01,.012,.02,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(zones.includes("outside")){
    gl.disable(gl.DEPTH_TEST);gl.useProgram(sky.p);gl.bindVertexArray(emptyVAO);
    gl.uniform3fv(sky.u("uF"),f);gl.uniform3fv(sky.u("uR"),r);gl.uniform3fv(sky.u("uUp"),u);gl.uniform3fv(sky.u("uEye"),e);
    gl.uniform1f(sky.u("uTan"),Math.tan(cam.fy/2));gl.uniform1f(sky.u("uAsp"),cam.asp);gl.uniform1f(sky.u("uT"),t/1000%1000);gl.uniform1f(sky.u("uX"),xmas?1:0);gl.uniform1f(sky.u("uWarm"),Math.min(1,waveRadius()/110));
    gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
  }
  const P=scene;gl.useProgram(P.p);
  gl.uniformMatrix4fv(P.u("uVP"),false,vp);gl.uniform3fv(P.u("uEye"),e);gl.uniform1f(P.u("uT"),t/1000%1000);
  gl.uniform1f(P.u("uOn"),S.on?1:0);gl.uniform1f(P.u("uX"),xmas?1:0);gl.uniform1f(P.u("uAlpha"),1);gl.uniform1i(P.u("uShadow"),0);gl.activeTexture(gl.TEXTURE0);
  const apply=z=>{
    const L=lighting(z,t);gl.uniform3fv(P.u("uAmbA"),L.a);gl.uniform3fv(P.u("uAmbB"),L.b);
    gl.uniform3fv(P.u("uLP[0]"),L.l.flatMap(l=>l.p));gl.uniform3fv(P.u("uLC[0]"),L.l.flatMap(l=>l.c));
    gl.uniform3fv(P.u("uDirD"),L.dir?L.dir[0]:[0,1,0]);gl.uniform3fv(P.u("uDirC"),L.dir?L.dir[1]:[0,0,0]);
    gl.uniform3fv(P.u("uFog"),L.fog||[0,0,0]);gl.uniform1f(P.u("uFogD"),L.fd||0);
    gl.uniform1f(P.u("uShadowOn"),SHADOW[z]?1:0);gl.uniform1f(P.u("uPow"),power(z));gl.uniform1f(P.u("uGrime"),z==="attic"?1:0);gl.bindTexture(gl.TEXTURE_2D,(SHADOW[z]||SHADOW.attic).t);if(SHADOW[z])gl.uniformMatrix4fv(P.u("uLight"),false,lightVP[z]);
  };
  const wave=waveRadius();gl.uniform1f(P.u("uWave"),wave);
  /* the hand-held beam: in the dark lab, and while climbing out of it */
  gl.uniform3fv(P.u("uFwd"),f);gl.uniform1f(P.u("uTorch"),S.on&&S.beam&&!S.gen&&!fl&&e[1]<-.05?1:0);
  for(const z of zones){
    gl.uniform1f(P.u("uSide"),0);gl.uniform1f(P.u("uHole"),z==="outside"?1:0);
    if(z!=="outside"){apply(z);for(const[m,mat]of dynamics(z,t))drawMesh(P,m,mat);continue}
    /* both worlds share the screen while the wave rolls outwards */
    if(wave<190){gl.uniform1f(P.u("uSide"),wave>0?1:0);apply("outside");for(const[m,mat]of dynamics("outside",t))drawMesh(P,m,mat)}
    if(wave>0){gl.uniform1f(P.u("uSide"),wave<190?-1:0);apply("warm");for(const[m,mat]of dynamics("warm",t))drawMesh(P,m,mat)}
  }
  gl.uniform1f(P.u("uSide"),0);gl.uniform1f(P.u("uHole"),0);
  /* the car is lit by whatever surrounds it */
  if(zones.includes("garage")){
    let M,inside=false,fold=0,spin=S.car.z*2.7,cz=S.car.z,far=Math.hypot(S.car.x,S.car.z);
    if(fl){const age=(now()-fl.t0)/1000,f=flightPose(age);M=mm(trans(...f.p),mm(rotY(f.h),rotX(-f.pitch)));fold=smooth(.2,1.8,age);cz=f.p[2]+(f.p[1]>-1?20:0);far=Math.hypot(f.p[0],f.p[2])}
    else{M=carMatrix(S.car);inside=S.room==="car"}
    apply(cz<14.5?"garage":wave>far?"warm":"outside");
    /* a soft fill light so the flying car does not turn into a silhouette */
    if(fl){gl.uniform3fv(P.u("uLP[0]"),add(cam.e,[0,1.5,0]));gl.uniform3fv(P.u("uLC[0]"),[22,17,13])}
    for(const[x,mat]of carParts(M,inside,fold,spin))drawMesh(P,x,mat);
    if(fl)for(const[x,mat]of giftDraws((now()-fl.t0)/1000))drawMesh(P,x,mat);
  }
  if(zones.includes("lab")&&!S.cover&&!fl){apply("lab");gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.depthMask(false);
    drawMesh(P,MESH.cover,trans(.8,-5.12,-1.83));gl.depthMask(true);gl.disable(gl.BLEND)}
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.main.f);
  gl.blitFramebuffer(0,0,RT.W,RT.H,0,0,RT.W,RT.H,gl.COLOR_BUFFER_BIT,gl.NEAREST);
}
function renderEarth(t,Rr,heal){
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.main.f);gl.viewport(0,0,RT.W,RT.H);gl.disable(gl.DEPTH_TEST);
  gl.useProgram(earth.p);gl.bindVertexArray(emptyVAO);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,landTex);gl.uniform1i(earth.u("uLand"),0);
  const k=RT.W/over.clientWidth;
  gl.uniform2f(earth.u("uRes"),RT.W,RT.H);gl.uniform1f(earth.u("uR"),Rr*k);gl.uniform1f(earth.u("uYaw"),yaw);gl.uniform1f(earth.u("uPitch"),pitch);
  gl.uniform1f(earth.u("uT"),t/1000%1000);gl.uniform1f(earth.u("uX"),xmas?1:0);gl.uniform1f(earth.u("uHeal"),heal);gl.drawArrays(gl.TRIANGLES,0,3);
}
function post(t,white,black){
  gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(emptyVAO);gl.activeTexture(gl.TEXTURE0);
  const pass=(p,dst,src,set)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.useProgram(p.p);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(p.u("uTex"),0);set(p);gl.drawArrays(gl.TRIANGLES,0,3)};
  pass(bright,RT.a,RT.main,p=>gl.uniform2f(p.u("uPx"),1/RT.W,1/RT.H));
  for(const s of[1,2]){pass(blur,RT.b,RT.a,p=>gl.uniform2f(p.u("uDir"),s*1.3/RT.a.w,0));pass(blur,RT.a,RT.b,p=>gl.uniform2f(p.u("uDir"),0,s*1.3/RT.a.h))}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,RT.W,RT.H);gl.useProgram(comp.p);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,RT.a.t);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,RT.main.t);
  gl.uniform1i(comp.u("uTex"),0);gl.uniform1i(comp.u("uBloom"),1);gl.uniform1f(comp.u("uWhite"),white);gl.uniform1f(comp.u("uBlack"),black);gl.uniform1f(comp.u("uT"),t/1000%100);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);
}

/* ---------- overlay on the globe: network + Christmas ---------- */
const rad=Math.PI/180;
const vec=(lon,lat)=>[Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad),Math.cos(lat*rad)*Math.cos(lon*rad)];
const CITY=[[11.6,48.1],[-74,40.7],[-122,37.8],[-46.6,-23.5],[3.4,6.5],[28,-26],[55.3,25.2],[77.2,28.6],[103.8,1.35],[139.7,35.7],[151.2,-33.9],[37.6,55.7],[-0.1,51.5],[-99,19.4]].map(c=>vec(...c));
const LINKS=[[0,1],[0,6],[0,12],[1,2],[1,13],[2,9],[3,4],[4,5],[6,7],[7,8],[8,10],[8,9],[11,9],[12,1],[13,3],[5,6],[0,11]];
const snow=Array.from({length:420},()=>[Math.random()*6-3,Math.random()*6,Math.random()*6-3,Math.random()*.5+.5]);
function overlayEarth(t,age,Rr,W,Hh){
  const w=o2,cy=Hh*.54;
  function project([x,y,z]){const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch);
    const x1=x*a+z*b,z1=-x*b+z*a,y2=y*c-z1*d,z2=y*d+z1*c,k=4/(4-z2);
    return{x:W/2+x1*Rr*k,y:cy-y2*Rr*k,z:z2,k,hid:z2<.25&&Math.hypot(x1*k,y2*k)<1.02}}
  const dot=(x,y,r,c)=>{w.fillStyle=c;w.beginPath();w.arc(x,y,r,0,7);w.fill()};
  LINKS.forEach(([i,j],n)=>{
    const grow=Math.min(1,Math.max(0,age-2-n*.2));if(!grow)return;
    const A=CITY[i],B=CITY[j],om=Math.acos(A[0]*B[0]+A[1]*B[1]+A[2]*B[2]);
    const at=u=>{const a=Math.sin((1-u)*om)/Math.sin(om),b=Math.sin(u*om)/Math.sin(om),h=1.005+Math.sin(u*Math.PI)*om*.12;return project(A.map((v,k)=>(v*a+B[k]*b)*h))};
    w.strokeStyle=xmas?(n%2?"rgba(255,80,100,.85)":"rgba(255,215,90,.85)"):"rgba(127,235,255,.7)";w.lineWidth=1.3;w.shadowColor=w.strokeStyle;w.shadowBlur=8;w.beginPath();let pen=false;
    for(let s=0;s<=40*grow;s++){const p=at(s/40);if(p.hid){pen=false;continue}pen?w.lineTo(p.x,p.y):w.moveTo(p.x,p.y);pen=true}w.stroke();
    const p=at((t/2200+n*.13)%1);if(!p.hid&&grow===1)dot(p.x,p.y,2.4,"#fff");w.shadowBlur=0;
  });
  if(age>1.5)CITY.forEach((c,i)=>{const p=project(c);if(p.z<.3)return;
    if(xmas&&age>6){const s=Rr*.04*p.k;for(let k=0;k<3;k++){w.fillStyle="#1fbf5b";w.beginPath();w.moveTo(p.x,p.y-s*(2-k*.5));w.lineTo(p.x-s*(.5+k*.2),p.y-s*(1-k*.5));w.lineTo(p.x+s*(.5+k*.2),p.y-s*(1-k*.5));w.fill()}dot(p.x,p.y-s*2,s*.25,"#ffe66b")}
    else{dot(p.x,p.y,2.6,"#fff");w.strokeStyle="rgba(127,235,255,.7)";w.lineWidth=1;w.beginPath();w.arc(p.x,p.y,3+((t/90+i*5)%11),0,7);w.stroke()}});
  if(!xmas||age<6)return;
  const cols=["#ff3b4e","#ffe66b","#4ee08a","#4aa8ff"];
  for(let i=0;i<72;i++){const a=i/72*Math.PI*2+t/5000,x=Math.cos(a)*1.28,z=Math.sin(a)*1.28,y=Math.sin(a*6)*.06-z*.28,k=4/(4-z);
    if(z<0&&Math.hypot(x*k,y*k)<1.02)continue;const c=cols[i%4];w.shadowColor=c;w.shadowBlur=(i+(t/350|0))%3?14:0;dot(W/2+x*Rr*k,cy-y*Rr*k,Rr*.015*k,c);w.shadowBlur=0}
  w.fillStyle="#ffe66b";w.shadowColor="#ffe66b";w.shadowBlur=25;w.beginPath();
  for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=Rr*(i%2?.05:.12);w.lineTo(W/2+Math.cos(a)*r,cy-Rr*1.2+Math.sin(a)*r)}w.fill();w.shadowBlur=0;
}
function overlaySnow(t,Rr,W,Hh){
  for(const f of snow){const y=3-((t/2600*f[3]+f[1])%6),x=f[0]+Math.sin(t/1200+f[1]*4)*.15,k=4/(4-f[2]);
    o2.fillStyle="rgba(255,255,255,.8)";o2.beginPath();o2.arc(W/2+x*Rr*k,Hh*.54-y*Rr*k,1.5*k*f[3],0,7);o2.fill()}
}

/* ---------- main loop ---------- */
let last=0;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function frame(t){
  const dt=Math.min(.05,(t-last)/1000)||.016;last=t;
  resize();
  const W=over.clientWidth,Hh=over.clientHeight,dpr=over.width/W;
  o2.setTransform(dpr,0,0,dpr,0,0);o2.clearRect(0,0,W,Hh);
  const ease=(v,to)=>v+(to-v)*Math.min(1,dt*5);
  S.bed=ease(S.bed,S.moved?-2.05:0);S.lid=ease(S.lid,S.hatch?1.75:0);S.dr=ease(S.dr,S.drawer?.5:0);S.cv=ease(S.cv,S.cover?1.9:0);S.copenA=ease(S.copenA,S.copen?1.45:0);S.wa=ease(S.wa,S.wopen?1.9:0);S.da=ease(S.da,S.dopen?1:0);S.ga=ease(S.ga,S.gopen?1:0);
  engineSound();
  if(fl){
    const age=(now()-fl.t0)/1000;
    let cap="";for(const[at,text]of CAPTIONS)if(age>=at)cap=text;
    if(TOUCH)cap=cap.replace("press R to play again","double-tap to play again");
    const merry=age>=END+7;
    if($("caption").textContent!==cap){$("caption").textContent=cap;if(!merry)voice(cap,true)}
    const onEarth=age>=END;document.body.classList.toggle("earth",merry);
    fl.said=fl.said||{};
    for(const[at,line]of[[8.6,KL.fly],[14.4,KL.drop],[END+7,KL.merry]])if(age>=at&&!fl.said[at]&&S.kride){fl.said[at]=true;voice(line,true,"kringle")}
    if(!onEarth){
      flightCamera(age);
      renderScene(t);post(t,smooth(18.8,END,age),0);
      if(xmas&&age>9)overlaySnow(t,Math.min(W,Hh)*.35,W,Hh);
    }else{
      if(!fl.chimed){fl.chimed=true;chime()}
      const a=age-END,Rr=Math.min(W,Hh)*(xmas?.29:.34)*zoom*(1+2.6*Math.pow(1-smooth(0,5,a),2));
      if(!drag&&a>8)yaw+=dt*.07;
      renderEarth(t,Rr,smooth(2,9,a)*3.45);post(t,1-smooth(0,2,a),0);
      overlayEarth(t,a,Rr,W,Hh);if(xmas)overlaySnow(t,Rr,W,Hh);
    }
  }else{
    gameCamera(dt);renderScene(t);post(t,0,0);
    if(hover&&!anim&&(!dark()||S.beam)){o2.font="600 13px -apple-system,sans-serif";const tw=o2.measureText(hover).width+16,x=Math.min(W-tw-4,hx+12),y=Math.max(4,hy-30);
      o2.fillStyle="rgba(8,10,18,.82)";o2.fillRect(x,y,tw,22);o2.fillStyle="#ffc766";o2.fillText(hover,x+8,y+15)}
  }
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
let hx=0,hy=0,down=null;
function pick(px,py){
  const W=over.clientWidth,Hh=over.clientHeight,tn=Math.tan(cam.fy/2),x=(px/W*2-1)*tn*cam.asp,y=(1-py/Hh*2)*tn;
  const d=norm(add(cam.f,add(mul(cam.r,x),mul(cam.u,y))));let best=null,bt=1e9;
  for(const o of H[S.room]()){let a=0,b=1e9;for(let i=0;i<3;i++){const t0=(o.b[i]-cam.e[i])/d[i],t1=(o.b[i+3]-cam.e[i])/d[i];a=Math.max(a,Math.min(t0,t1));b=Math.min(b,Math.max(t0,t1))}
    if(a<=b&&a<bt){bt=a;best=o}}
  return best;
}
const local=e=>{const b=over.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
over.tabIndex=0;
const fingers=new Map();let pinch=0,lastTap=0;
const slop=e=>e.pointerType==="touch"?14:6;
const span=()=>{const[a,b]=[...fingers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
function pickNear(x,y){
  let o=pick(x,y);
  if(!o&&TOUCH)for(const[a,b]of[[16,0],[-16,0],[0,16],[0,-16],[13,13],[-13,13],[13,-13],[-13,-13]])if(o=pick(x+a,y+b))break;
  return o;
}
over.addEventListener("pointerdown",e=>{if(e.button)return;over.focus({preventScroll:true});over.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fingers.size===2){pinch=span();if(down)down.moved=99}
  if(down)return;
  down={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0};drag=down});
over.addEventListener("pointermove",e=>{
  if(fingers.has(e.pointerId))fingers.set(e.pointerId,[e.clientX,e.clientY]);
  if(fl&&fingers.size===2){const d=span();if(pinch)zoom=Math.max(.6,Math.min(1.8,zoom*d/pinch));pinch=d;return}
  if(down&&down.id!==e.pointerId)return;
  [hx,hy]=local(e);
  if(down){const dx=e.clientX-down.x,dy=e.clientY-down.y;down.moved+=Math.abs(dx)+Math.abs(dy);down.x=e.clientX;down.y=e.clientY;
    const k=e.pointerType==="touch"?1.6:1;
    if(fl){yaw+=dx*.005*k;pitch=Math.max(-1.3,Math.min(1.3,pitch+dy*.005*k))}
    else if(down.moved>slop(e)&&!anim){pl.yaw-=dx*.004*k;pl.pitch=Math.max(-1.2,Math.min(1.1,pl.pitch+dy*.004*k))}}
  if(!fl){const o=pick(hx,hy),n=o?o.n:null;if(n!==hover){hover=n;sentence()}}
});
over.addEventListener("pointerup",e=>{
  fingers.delete(e.pointerId);pinch=0;
  if(!down||down.id!==e.pointerId)return;
  const d=down,tap=d.moved<=slop(e);down=drag=null;
  if(!fl&&tap)choose(pickNear(...local(e)));
  /* phones have no R key: a double tap on the finished globe starts over */
  if(fl&&tap&&e.pointerType==="touch"&&(now()-fl.t0)/1000>END+7){if(now()-lastTap<400){lastTap=0;reset()}else lastTap=now()}
  if(e.pointerType!=="mouse"){hover=null;sentence()}});
over.addEventListener("pointercancel",e=>{fingers.delete(e.pointerId);pinch=0;if(down&&down.id===e.pointerId)down=drag=null});
const MOVE=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];
addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.code==="KeyM")return toggleMusic();
  if(fl){if(e.code==="KeyR")reset();return}
  if(e.code==="KeyF")return startFlight();
  if(!MOVE.includes(e.code))return;e.preventDefault();keys.add(e.code)});
addEventListener("keyup",e=>{if(e.key==="Meta")keys.clear();else keys.delete(e.code)});
addEventListener("blur",()=>keys.clear());
function toggleMusic(){musicOn=!musicOn;$("music").setAttribute("aria-pressed",musicOn);unlockAudio()}
$("music").onclick=toggleMusic;
over.addEventListener("pointerleave",()=>{hover=null;sentence()});
over.addEventListener("contextmenu",e=>{e.preventDefault();if(TOUCH||fl||anim)return;const o=pick(...local(e));if(o){verb="Look at";using=null;choose(o)}});
over.addEventListener("wheel",e=>{if(!fl)return;e.preventDefault();zoom=Math.max(.6,Math.min(1.8,zoom-e.deltaY*.001))},{passive:false});
function unlockAudio(){try{audio=audio||new AudioContext();if(audio.state==="suspended")audio.resume();startMusic()}catch(e){}}
/* iOS only lets audio start from the end of a tap */
for(const ev of["pointerdown","pointerup","touchend","click","keydown"])addEventListener(ev,unlockAudio);
function chime(){
  if(!audio||!musicOn)return;
  try{[784,988,1175,1568,1175,1568].forEach((f,i)=>{const o=audio.createOscillator(),v=audio.createGain(),at=audio.currentTime+i*.16;o.type="triangle";o.frequency.value=f;v.gain.setValueAtTime(.12,at);v.gain.exponentialRampToValueAtTime(.001,at+.6);o.connect(v).connect(audio.destination);o.start(at);o.stop(at+.6)})}catch(e){}
}
function setXmas(v){xmas=v;document.body.classList.toggle("x",v)}
$("restart").onclick=()=>reset();

reset();requestAnimationFrame(frame);
