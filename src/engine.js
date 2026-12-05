/* ---------- tiny WebGL2 engine ---------- */
const view=$("view"),over=$("over"),o2=over.getContext("2d");
const gl=view.getContext("webgl2",{antialias:false});
if(!gl){$("say").textContent="This game needs WebGL 2.";throw new Error("no webgl2")}
const now=()=>performance.now();
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const norm=a=>mul(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function mm(a,b){const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[i*4+j]+=a[k*4+j]*b[i*4+k];return r}
const persp=(fy,asp,n,f)=>{const t=1/Math.tan(fy/2);return new Float32Array([t/asp,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])};
function lookAt(e,c,up=[0,1,0]){const z=norm(sub(e,c)),x=norm(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot3(x,e),-dot3(y,e),-dot3(z,e),1])}
const IDENT=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const trans=(x,y,z)=>{const m=IDENT.slice();m[12]=x;m[13]=y;m[14]=z;return m};
const rotX=a=>new Float32Array([1,0,0,0,0,Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1]);
const rotZ=a=>new Float32Array([Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1,0,0,0,0,1]);
const rotY=a=>new Float32Array([Math.cos(a),0,-Math.sin(a),0,0,1,0,0,Math.sin(a),0,Math.cos(a),0,0,0,0,1]);

function prog(vs,fs){
  const p=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,"#version 300 es\nprecision highp float;precision highp int;\n"+s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
  const u={};return{p,u:n=>n in u?u[n]:(u[n]=gl.getUniformLocation(p,n))};
}

/* geometry: pos3 normal3 color3 mat1 */
class Mesh{
  constructor(){this.d=[]}
  v(p,n,c,m){this.d.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],m)}
  tri(a,b,c,col,m=0){const n=norm(cross(sub(b,a),sub(c,a)));this.v(a,n,col,m);this.v(b,n,col,m);this.v(c,n,col,m)}
  quad(a,b,c,d,col,m=0){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}
  box(x0,y0,z0,x1,y1,z1,c,m=0){
    const p=(i,j,k)=>[i?x1:x0,j?y1:y0,k?z1:z0];
    this.quad(p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1),c,m);this.quad(p(1,0,0),p(0,0,0),p(0,1,0),p(1,1,0),c,m);
    this.quad(p(1,0,1),p(1,0,0),p(1,1,0),p(1,1,1),c,m);this.quad(p(0,0,0),p(0,0,1),p(0,1,1),p(0,1,0),c,m);
    this.quad(p(0,1,1),p(1,1,1),p(1,1,0),p(0,1,0),c,m);this.quad(p(0,0,0),p(1,0,0),p(1,0,1),p(0,0,1),c,m);
  }
  /* box with rounded edges */
  soft(x0,y0,z0,x1,y1,z1,r,col,m=0){
    const c=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],h=[(x1-x0)/2,(y1-y0)/2,(z1-z0)/2];r=Math.min(r,...h);
    const axis=i=>{const a=[];for(let k=0;k<=3;k++)a.push(-h[i]+r*k/3);for(let k=1;k<4;k++)a.push(-(h[i]-r)+2*(h[i]-r)*k/4);for(let k=0;k<=3;k++)a.push(h[i]-r+r*k/3);return a};
    for(let f=0;f<3;f++)for(const s of[-1,1]){
      const U=(f+1)%3,V=(f+2)%3,au=axis(U),av=axis(V);
      const pt=(u,v)=>{const g=[0,0,0];g[f]=s*h[f];g[U]=u;g[V]=v;const q=g.map((x,i)=>Math.max(-(h[i]-r),Math.min(h[i]-r,x)));const n=norm(sub(g,q));return[add(c,add(q,mul(n,r))),n]};
      for(let i=0;i<au.length-1;i++)for(let j=0;j<av.length-1;j++){
        const a=pt(au[i],av[j]),b=pt(au[i+1],av[j]),d=pt(au[i+1],av[j+1]),e=pt(au[i],av[j+1]);
        for(const q of[a,b,d,a,d,e])this.v(q[0],q[1],col,m);
      }
    }
  }
  cyl(x,y,z,r0,r1,h,c,m=0,seg=20){
    for(let i=0;i<seg;i++){
      const a=i/seg*6.2832,b=(i+1)/seg*6.2832;
      const P=(t,r,yy)=>[x+Math.cos(t)*r,yy,z+Math.sin(t)*r],N=t=>norm([Math.cos(t)*h,r0-r1,Math.sin(t)*h]);
      const A=P(a,r0,y),B=P(b,r0,y),C=P(b,r1,y+h),D=P(a,r1,y+h);
      this.v(A,N(a),c,m);this.v(B,N(b),c,m);this.v(C,N(b),c,m);this.v(A,N(a),c,m);this.v(C,N(b),c,m);this.v(D,N(a),c,m);
      if(r1>0)this.tri([x,y+h,z],C,D,c,m);if(r0>0)this.tri([x,y,z],A,B,c,m);
    }
  }
  ball(x,y,z,rx,ry,rz,c,m=0,seg=14){
    const P=(i,j)=>{const t=i/seg*6.2832,f=j/seg*3.1416-1.5708,n=[Math.cos(f)*Math.cos(t),Math.sin(f),Math.cos(f)*Math.sin(t)];return[[x+n[0]*rx,y+n[1]*ry,z+n[2]*rz],norm([n[0]/rx,n[1]/ry,n[2]/rz])]};
    for(let i=0;i<seg;i++)for(let j=0;j<seg;j++){const a=P(i,j),b=P(i+1,j),d=P(i+1,j+1),e=P(i,j+1);for(const q of[a,b,d,a,d,e])this.v(q[0],q[1],c,m)}
  }
  build(){
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(this.d),gl.STATIC_DRAW);
    [[0,3,0],[1,3,12],[2,3,24],[3,1,36]].forEach(([i,n,off])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,off)});
    gl.bindVertexArray(null);return{vao,n:this.d.length/10};
  }
}

const NOISE=`
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}`;

const scene=prog(`
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aM;
uniform mat4 uVP,uM;out vec3 vP,vN,vC;flat out int vM;
void main(){vec4 w=uM*vec4(aP,1);vP=w.xyz;vN=mat3(uM)*aN;vC=pow(aC,vec3(2.2));vM=int(aM+.5);gl_Position=uVP*w;}`,
NOISE+`
in vec3 vP,vN,vC;flat in int vM;out vec4 o;
uniform vec3 uEye,uAmbA,uAmbB,uLP[6],uLC[6],uDirD,uDirC,uFog;uniform float uFogD,uT,uOn,uX,uAlpha,uShadowOn;uniform mat4 uLight;
uniform highp sampler2DShadow uShadow;uniform float uWave,uSide,uPow,uGrime,uTorch,uHole;uniform vec3 uFwd;
float shadow(vec3 p,vec3 n){
 vec4 q=uLight*vec4(p+n*.025,1);vec3 s=q.xyz/q.w*.5+.5;
 if(q.w<0.||any(lessThan(s.xy,vec2(0)))||any(greaterThan(s.xy,vec2(1))))return 1.;
 float r=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)r+=texture(uShadow,vec3(s.xy+vec2(i,j)*.0013,s.z-.0006));return r/25.;}
void main(){
 float wd=length(vP.xz);
 if(uHole>.5&&vP.y<-2.7&&vP.y>-3.2&&abs(vP.x)<2.62&&vP.z>14.&&vP.z<24.)discard;
 if(uSide>.5&&wd<uWave)discard;if(uSide<-.5&&wd>uWave)discard;
 vec3 n=normalize(vN),V=normalize(uEye-vP);if(dot(n,V)<0.)n=-n;
 vec3 c=vC,e=vec3(0);float spec=.06,pw=24.,glow=0.,alpha=uAlpha;
 vec2 uv=abs(n.y)>.5?vP.xz:(abs(n.x)>.5?vP.zy:vP.xy);
 if(vM==1){float board=floor(uv.y*5.);float g=fbm(vec3(uv.x*2.+hash(vec3(board))*9.,uv.y*38.,board));
   float seam=smoothstep(.0,.05,fract(uv.y*5.))*smoothstep(.0,.008,fract(uv.x*.55+hash(vec3(board,1,2))));
   c*=(.6+.8*g)*(.8+.4*hash(vec3(board,3,4)))*(.45+.55*seam);spec=.22;pw=40.;}
 else if(vM==2){c*=.88+.24*fbm(vP*9.);}
 else if(vM==3){vec2 q=fract(uv*1.1);float s=smoothstep(0.,.025,q.x)*smoothstep(0.,.025,q.y);c*=(.5+.5*s)*(.85+.3*fbm(vP*vec3(2,18,2)));spec=.55;pw=60.;}
 else if(vM==4){vec2 q=floor(vP.xz*3.4);float h=hash(vec3(q,7));
   vec3 pal=h<.25?vec3(.35,.03,.05):h<.5?vec3(.03,.16,.18):h<.75?vec3(.62,.34,.05):vec3(.05,.08,.28);
   vec2 f=fract(vP.xz*3.4);float st=smoothstep(0.,.08,f.x)*smoothstep(0.,.08,f.y);
   c=pal*(.65+.35*st)*(.8+.4*noise(vP*90.));spec=.02;}
 else if(vM==5){e=vC*2.4;c=vec3(0);glow=1.;}
 else if(vM==6){c*=.9+.15*fbm(vP*3.);spec=.15+.8*step(.93,noise(vP*40.));pw=18.;}
 else if(vM==7){vec2 q=uv*vec2(4,9);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q);
   c*=(.55+.45*step(.06,f.x)*step(.12,f.y))*(.75+.5*hash(vec3(floor(q),1)));}
 else if(vM==8){vec3 q=floor(vec3(vP.x*22.,vP.y*16.,1));float h=hash(q);float blink=step(.45,fract(h*7.+uT*(.3+h*2.)*(1.+uOn*3.)));
   float dotm=step(.55,fract(vP.x*22.))*step(.6,fract(vP.y*16.));
   vec3 led=h<.55?vec3(.05,1,.35):h<.8?vec3(1,.55,.05):vec3(.1,.5,1);
   c=vec3(.012,.016,.024)*(.6+.8*step(.12,fract(vP.y*8.)));e=led*dotm*max(blink,uOn*.8)*step(.25,h)*2.5;spec=.4;glow=step(.01,dot(e,vec3(1)));}
 else if(vM==9){vec2 q=uv*14.;float row=floor(q.y);float len=hash(vec3(row,floor(uT*.7+row*.3),2));
   float t=step(.55,fract(q.y))*step(fract(uv.x*1.3),len)*step(.3,noise(vec3(uv.x*60.,row,0)));
   e=vC*(.18+t*1.8)*(.85+.15*sin(uv.y*220.+uT*6.));c=vec3(0);glow=.55;}
 else if(vM==10){vec2 f=fract(uv*2.2);float frame=step(.08,f.x)*step(.08,f.y);float h=hash(floor(vP*1.3));
   e=vC*frame*(.7+h)*1.5;c=vec3(.01);glow=.8;}
 else if(vM==11){spec=1.4;pw=90.;alpha*=.28;}
 else if(vM==12){spec=.9;pw=50.;}
 else if(vM==13){if(uX<.5)discard;e=vC*(2.+sin(uT*4.+vP.x*9.+vP.z*7.));c=vec3(0);glow=1.;}
 /* power cut: everything that glowed goes dead */
 if(vM==5||vM==8||vM==9){e*=uPow;c=mix(vM==8?c:vC*.12,c,uPow);glow*=uPow;}
 /* a worn-out room: washed-out colour, damp stains, cracked plaster */
 if(uGrime>.5&&vM!=5&&vM!=9){
   float lum=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(lum)*vec3(.92,.98,.8),.45);
   c*=1.-.6*smoothstep(.44,.7,fbm(vP*1.7+3.));
   c=mix(c,c*vec3(.75,.5,.3),smoothstep(.55,.75,fbm(vP*vec3(5.,1.1,5.))));
   if(vM==2){float cr=abs(fbm(vP*2.6+11.)-.5);c*=mix(.3,1.,smoothstep(.0,.011,cr));}
   spec*=.5;}
 if(vM==14){vec2 q=vec2(abs(n.x)>.5?vP.z:vP.x,vP.y)*vec2(1.4,1.1);vec2 f=fract(q);float h=hash(vec3(floor(q),floor(wd)));
   float win=step(.18,f.x)*step(f.x,.82)*step(.3,f.y)*step(f.y,.75)*step(.74,h)*(1.-step(.5,abs(n.y)));
   e=mix(vC*1.6,vec3(1,.55,.18),step(.9,h))*win*(.45+.9*fract(h*13.));c=vec3(.016,.014,.018)*(.7+.6*step(.06,f.y));spec=.35;glow=win*.7;}
 vec3 col=c*mix(uAmbB,uAmbA,n.y*.5+.5);
 float sh=uShadowOn>.5?shadow(vP,n):1.;
 for(int i=0;i<6;i++){vec3 L=uLP[i]-vP;float d=length(L);L/=d;float at=1./(1.+d*d*.28);
   float df=max(dot(n,L),0.);float sp=pow(max(dot(n,normalize(L+V)),0.),pw)*spec*step(0.,dot(n,L));
   col+=uLC[i]*at*(c*df+sp)*(i==0?mix(.06,1.,sh):1.);}
 float dd=max(dot(n,uDirD),0.);col+=uDirC*(c*dd+pow(max(dot(n,normalize(uDirD+V)),0.),pw)*spec*.5);
 if(uTorch>0.){vec3 L=uEye-vP;float d=length(L);L/=d;float cone=smoothstep(.9,.975,dot(-L,uFwd));
   col+=(c*vec3(1.,.95,.82)+.01)*cone*uTorch*(.25+.75*max(dot(n,L),0.))*14./(1.+d*d*.12);}
 col+=e;
 if(uSide!=0.){float ring=exp(-abs(wd-uWave)*1.3);col+=vec3(2.5,1.5,.45)*ring;glow=max(glow,ring);}
 float fog=1.-exp(-uFogD*length(uEye-vP));col=mix(col,uFog,fog);glow*=1.-fog*.6;
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=pow(clamp(col,0.,1.),vec3(1./2.2));
 o=vec4(col,uAlpha<1.||vM==11?alpha:glow);
}`);

const depth=prog(`layout(location=0)in vec3 aP;uniform mat4 uVP,uM;void main(){gl_Position=uVP*uM*vec4(aP,1);}`,`out vec4 o;void main(){o=vec4(1);}`);
const FULL=`out vec2 vU;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vU=p;gl_Position=vec4(p*2.-1.,0,1);}`;

const sky=prog(FULL,NOISE+`
in vec2 vU;out vec4 o;uniform vec3 uF,uR,uUp,uEye;uniform float uTan,uAsp,uT,uX,uWarm;
void main(){
 vec2 p=vU*2.-1.;vec3 d=normalize(uF+uR*p.x*uTan*uAsp+uUp*p.y*uTan);
 float h=max(d.y,0.);
 /* 2100: rust-coloured smog, a weak red sun, searchlights */
 float smog=fbm(vec3(d.x*3.+uT*.015,d.y*9.,d.z*3.));
 vec3 bad=mix(vec3(.36,.13,.055),vec3(.045,.022,.025),pow(h,.4))*(.6+.85*smog);
 float rs=dot(d,normalize(vec3(.32,.17,-.93)));bad+=vec3(.55,.09,.03)*(smoothstep(.9985,.999,rs)*.8+pow(max(rs,0.),60.)*.5)*(1.2-smog*.8);
 for(int i=0;i<3;i++){float a=atan(d.x,-d.z)-float(i-1)*.55-sin(uT*.35+float(i)*2.)*.4*d.y;bad+=vec3(.2,.17,.2)*exp(-abs(a)*70.)*smoothstep(.0,.08,d.y)*(1.-h);}
 /* after the switch: golden evening */
 vec3 good=mix(vec3(1.,.58,.34),vec3(.78,.42,.52),smoothstep(0.,.22,h));good=mix(good,vec3(.22,.30,.58),smoothstep(.18,.75,h));
 vec3 sd=normalize(vec3(-.35,.2,-.91));float m=dot(d,sd);float disc=smoothstep(.9992,.9995,m);
 good=mix(good,vec3(1.,.93,.72),disc);good+=vec3(1.,.62,.25)*pow(max(m,0.),40.)*.45;
 good=mix(good,vec3(1.,.8,.66),smoothstep(.5,.85,fbm(vec3(d.xz/(d.y+.12)*1.4,uT*.02)))*smoothstep(0.,.12,d.y)*.6);
 vec3 q=d*220.;vec3 i=floor(q);good+=vec3(1,.95,.85)*step(.994,hash(i))*smoothstep(.45,0.,length(fract(q)-.5))*smoothstep(.45,.8,d.y);
 vec3 c=mix(bad,good,uWarm);
 o=vec4(c,disc*uWarm*.7);
}`);

const bright=prog(FULL,`in vec2 vU;out vec4 o;uniform sampler2D uTex;uniform vec2 uPx;
void main(){vec3 s=vec3(0);for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2){vec4 t=texture(uTex,vU+vec2(i,j)*uPx);s+=t.rgb*t.a;}o=vec4(s*.25,1);}`);
const blur=prog(FULL,`in vec2 vU;out vec4 o;uniform sampler2D uTex;uniform vec2 uDir;
void main(){float w[5]=float[](.227,.195,.122,.054,.016);vec3 s=texture(uTex,vU).rgb*w[0];for(int i=1;i<5;i++)s+=(texture(uTex,vU+uDir*float(i)).rgb+texture(uTex,vU-uDir*float(i)).rgb)*w[i];o=vec4(s,1);}`);
const comp=prog(FULL,NOISE+`in vec2 vU;out vec4 o;uniform sampler2D uTex,uBloom;uniform float uWhite,uBlack,uT;
void main(){vec3 c=texture(uTex,vU).rgb+texture(uBloom,vU).rgb*1.25;
 vec2 p=vU-.5;c*=1.-dot(p,p)*.55;
 float cl=fbm(vec3(p*5./(1.2-uWhite*.5),uT*.8));c=mix(c,vec3(.55,.62,.76)+cl*.3,clamp(uWhite*(.5+cl),0.,1.));
 c=mix(c,vec3(0),uBlack);c+=(hash(vec3(vU*911.,uT))-.5)*.018;o=vec4(c,1);}`);

const earth=prog(FULL,NOISE+`
in vec2 vU;out vec4 o;uniform sampler2D uLand;uniform vec2 uRes;uniform float uR,uYaw,uPitch,uT,uX,uHeal;
vec3 toWorld(vec3 h){float c=cos(uPitch),d=sin(uPitch),a=cos(uYaw),b=sin(uYaw);
 float y=h.y*c+h.z*d,z1=-h.y*d+h.z*c;return vec3(h.x*a-z1*b,y,h.x*b+z1*a);}
float landAt(vec3 w){vec3 j=vec3(fbm(w*14.),fbm(w*14.+5.),fbm(w*14.+9.))-.5;vec3 q=normalize(w+j*.045+(vec3(noise(w*70.),noise(w*70.+3.),noise(w*70.+8.))-.5)*.012);
 return texture(uLand,vec2(atan(q.x,q.z)/6.28318+.5,.5-asin(q.y)/3.14159)).r;}
void main(){
 vec2 px=vec2(vU.x*uRes.x,(1.-vU.y)*uRes.y);
 vec2 s=vec2(px.x-uRes.x*.5,uRes.y*.54-px.y)/uR;
 vec3 ro=vec3(0,0,4),rd=normalize(vec3(s,0)-ro);
 vec3 bg=mix(vec3(.008,.008,.025),vec3(.015,.03,.065),uX);
 vec3 q=vec3(vU*uRes/2.3,1);float st=step(.9965,hash(floor(q)))*smoothstep(.5,0.,length(fract(q.xy)-.5));
 bg+=st*(.6+.4*sin(uT*2.+hash(floor(q))*50.));bg+=vec3(.03,.02,.05)*fbm(vec3(vU*3.,2));
 float b=dot(ro,rd),cc=dot(ro,ro)-1.,disc=b*b-cc;
 float miss=length(ro-rd*b);
 vec3 sun=normalize(vec3(-.75,.38,.55));
 vec3 rim=mix(vec3(.22,.55,1),vec3(1,.72,.3),uX);
 if(disc<0.){float a=exp(-max(miss-1.,0.)*22.);vec3 nl=normalize(ro-rd*b);rim=mix(vec3(.8,.2,.07),rim,smoothstep(.5,2.8,uHeal));o=vec4(bg+rim*a*(.15+.85*smoothstep(-.4,.7,dot(nl,sun))),st);return;}
 float t=-b-sqrt(disc);vec3 n=ro+rd*t,w=toWorld(n),V=-rd;
 float l=landAt(w),land=smoothstep(.35,.65,l);
 float lat=asin(w.y)*57.3;
 float e=fbm(w*9.),m=fbm(w*4.+11.),f=fbm(w*45.);
 vec3 green=mix(vec3(.025,.10,.025),vec3(.12,.19,.055),f);
 vec3 desert=mix(vec3(.48,.31,.14),vec3(.66,.48,.25),f);
 float dry=smoothstep(.35,.62,m+.34*exp(-pow((abs(lat)-24.)/11.,2.))-.17);
 vec3 gc=mix(green,desert,dry);gc=mix(gc,vec3(.12,.085,.055),smoothstep(.55,.75,e));
 gc=mix(gc,vec3(.75,.79,.85),smoothstep(.72,.8,e+f*.12));
 float ice=smoothstep(64.,76.,abs(lat)+(e-.5)*26.);gc=mix(gc,vec3(.76,.8,.86),ice);
 vec3 ocean=mix(vec3(.004,.022,.075),vec3(.012,.09,.14),smoothstep(0.,.35,l));ocean=mix(ocean,vec3(.55,.62,.7),smoothstep(74.,82.,abs(lat)+(e-.5)*14.));
 vec3 munich=vec3(.134,.744,.654);
 float dm=acos(clamp(dot(w,munich),-1.,1.)),healed=1.-smoothstep(uHeal-.12,uHeal,dm);
 vec3 scorched=mix(vec3(.025,.016,.014),mix(vec3(.13,.07,.04),vec3(.045,.035,.032),e),land);
 vec3 base=mix(scorched,mix(ocean,gc,land),healed);
 float day=smoothstep(-.12,.32,dot(n,sun)),df=max(dot(n,sun),0.);
 vec3 col=base*(df*2.1+.045);
 col+=vec3(1,.85,.6)*pow(max(dot(n,normalize(sun+V)),0.),70.)*(1.-land)*.55;
 float city=smoothstep(.62,.82,fbm(w*38.))*smoothstep(.42,.7,noise(w*150.))*land*(1.-ice)*(1.-dry*.7);
 col+=mix(vec3(1,.08,.04),vec3(1,.66,.28),healed)*city*mix(1.,1.-day,healed)*2.4;
 float a=uT*.006;vec3 cw=vec3(w.x*cos(a)+w.z*sin(a),w.y*2.1,-w.x*sin(a)+w.z*cos(a));
 float cl=smoothstep(.5,.8,fbm(cw*3.2+vec3(fbm(cw*6.))*1.4));
 col=mix(col,mix(vec3(.3,.15,.09),vec3(.95,.97,1),healed)*(df*1.3+.025),cl*.82);
 float fres=pow(1.-max(dot(n,V),0.),2.6);col=mix(col,mix(vec3(.8,.2,.07),rim,healed)*(.1+df),fres*.8);
 col+=vec3(2.,1.3,.4)*exp(-abs(dm-uHeal+.06)*28.)*step(.01,uHeal)*(1.-step(3.3,uHeal));
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),city*(1.-day)*(1.-cl));
}`);

/* render targets */
let RT=null;
function target(w,h,tex=true){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{f,t,w,h}}
function resize(){
  const dpr=Math.min(TOUCH?PX:1.5,devicePixelRatio||1),W=Math.max(2,Math.round(view.clientWidth*dpr)),h=Math.max(2,Math.round(view.clientHeight*dpr));
  if(RT&&RT.W===W&&RT.H===h)return;
  if(RT){[RT.main,RT.a,RT.b].forEach(x=>{gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)});gl.deleteFramebuffer(RT.ms);gl.deleteRenderbuffer(RT.c);gl.deleteRenderbuffer(RT.z)}
  view.width=over.width=W;view.height=over.height=h;
  const ms=gl.createFramebuffer(),c=gl.createRenderbuffer(),z=gl.createRenderbuffer(),s=Math.min(TOUCH?2:4,gl.getParameter(gl.MAX_SAMPLES));
  gl.bindFramebuffer(gl.FRAMEBUFFER,ms);
  gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.RGBA8,W,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);
  gl.bindRenderbuffer(gl.RENDERBUFFER,z);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,W,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z);
  RT={W,H:h,ms,c,z,main:target(W,h),a:target(Math.max(1,W>>2),Math.max(1,h>>2)),b:target(Math.max(1,W>>2),Math.max(1,h>>2))};
}
const SM=1024;
function shadowMap(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SM,SM,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);return{t,f}}
