/* ---------- the world ---------- */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const WOOD=[.55,.33,.18],DARKWOOD=[.34,.2,.11],PLASTER=[.62,.55,.68],METAL=[.52,.56,.62],BRASS=[.95,.72,.28],WHITE=[.9,.9,.88];
const roofY=x=>1.7+2*(1-Math.abs(x)/4);

const BOOKS=[];
function buildAttic(){
  const m=new Mesh();
  /* floor with hatch opening */
  m.box(-4,-.1,-3,2.1,0,3,WOOD,1);m.box(3.1,-.1,-3,4,0,3,WOOD,1);m.box(2.1,-.1,-3,3.1,0,-1.4,WOOD,1);m.box(2.1,-.1,-.4,3.1,0,3,WOOD,1);
  /* gable walls, window in the back one */
  for(const z of[-3,3])for(let i=0;i<64;i++){
    const a=-4+i/8,b=a+1/8,hole=z<0&&a>=-.75&&b<=.75;
    const strip=(y0,y1a,y1b)=>m.quad([a,y0,z],[b,y0,z],[b,y1b,z],[a,y1a,z],PLASTER,2);
    if(hole){strip(0,1.1,1.1);strip(2.5,roofY(a),roofY(b))}else strip(0,roofY(a),roofY(b));
  }
  for(const x of[-4,4])m.quad([x,0,-3],[x,0,3],[x,1.7,3],[x,1.7,-3],PLASTER,2);
  for(const s of[-1,1]){m.quad([s*4,1.7,-3],[0,3.7,-3],[0,3.7,3],[s*4,1.7,3],[.42,.25,.16],1);
    for(const z of[-2.9,-1,1,2.9]){const A=[s*4,1.66,z],B=[0,3.66,z];m.quad([A[0],A[1]-.14,z-.07],[B[0],B[1]-.14,z-.07],[B[0],B[1]-.14,z+.07],[A[0],A[1]-.14,z+.07],DARKWOOD,1);
      for(const d of[-.07,.07])m.quad([A[0],A[1]-.14,z+d],[B[0],B[1]-.14,z+d],[B[0],B[1],z+d],[A[0],A[1],z+d],DARKWOOD,1)}
    m.box(s*4-.05,0,-3,s*4+.05,.14,3,DARKWOOD,1)}
  m.box(-.08,3.52,-3,.08,3.68,3,DARKWOOD,1);m.box(-4,0,-3,4,.14,-2.95,DARKWOOD,1);
  /* window frame, sill, open shutters */
  for(const x of[-.81,.75])m.box(x,1.1,-3.12,x+.06,2.5,-2.94,WHITE,12);
  m.box(-.81,2.5,-3.12,.81,2.57,-2.94,WHITE,12);m.box(-.9,1.03,-3.12,.9,1.1,-2.8,WOOD,1);
  for(const s of[-1,1])m.box(s*.84-.04,1.1,-3.7,s*.84+.04,2.5,-3.12,[.12,.34,.3],1);
  for(const s of[-1,1]){m.cyl(s*1.0,1.0,-2.9,.025,.025,1.7,BRASS,12,8);for(let k=0;k<5;k++)m.cyl(s*(1.0+k*.07),1.0,-2.93+(k%2)*.05,.07,.045,1.65,[.2,.17,.14],2,10)}
  /* rug */
  m.cyl(0,0,-.5,1.15,1.15,.012,[.5,.12,.2],2,48);m.cyl(0,.012,-.5,1.0,1.0,.004,[.7,.5,.24],2,48);m.cyl(0,.016,-.5,.8,.8,.004,[.12,.16,.3],2,48);
  /* desk */
  m.soft(-3.8,.82,-2.85,-1.8,.9,-1.95,.025,WOOD,1);
  for(const x of[-3.74,-1.92])for(const z of[-2.8,-2.06])m.box(x,0,z,x+.07,.82,z+.07,DARKWOOD,1);
  m.box(-2.8,.45,-2.82,-2.75,.82,-2.0,WOOD,1);m.box(-1.95,.45,-2.82,-1.9,.82,-2.0,WOOD,1);m.box(-2.75,.45,-2.82,-1.95,.5,-2.0,WOOD,1);m.box(-2.75,.5,-2.82,-1.95,.82,-2.78,DARKWOOD,1);m.box(-2.74,.71,-1.99,-1.96,.81,-1.96,WOOD,1);
  /* computer, keyboard, mug, chair */
  m.soft(-3.45,.98,-2.7,-2.55,1.58,-2.38,.06,[.75,.72,.64]);m.box(-3.37,1.06,-2.385,-2.63,1.5,-2.372,[.1,1,.45],9);
  m.cyl(-3,.9,-2.55,.16,.1,.08,[.7,.67,.6]);m.soft(-3.35,.9,-2.28,-2.65,.94,-2.05,.02,[.2,.2,.22]);
  for(let r=0;r<3;r++)for(let k=0;k<11;k++)m.box(-3.31+k*.057,.938,-2.255+r*.06,-3.265+k*.057,.95,-2.21+r*.06,[.65,.65,.62]);
  m.cyl(-2.3,.9,-2.35,.07,.07,.15,[.2,.5,.75],12);
  m.soft(-3.3,.48,.45,-2.65,.56,1.05,.03,[.16,.2,.34],2);m.soft(-3.3,.7,.98,-2.65,1.25,1.06,.03,[.16,.2,.34],2);
  m.cyl(-2.975,.06,.75,.04,.04,.42,METAL,12);for(let a=0;a<5;a++){const x=-2.975+Math.cos(a*1.257)*.3,z=.75+Math.sin(a*1.257)*.3;m.ball(x,.05,z,.05,.05,.05,[.05,.05,.06],12,8);m.box(Math.min(x,-2.975),.07,Math.min(z,.75),Math.max(x,-2.975)+.03,.09,Math.min(z,.75)+.03,METAL,12)}
  /* bookshelf */
  m.box(-1.75,0,-3,-1.7,1.75,-2.62,DARKWOOD,1);m.box(-.95,0,-3,-.9,1.75,-2.62,DARKWOOD,1);m.box(-1.75,0,-3,-.9,1.75,-2.96,DARKWOOD,1);
  const bc=[[.7,.18,.18],[.15,.42,.65],[.85,.62,.18],[.2,.55,.34],[.55,.3,.62],[.85,.82,.72]];
  for(let s=0;s<5;s++){const y=s*.43;m.box(-1.7,y,-2.96,-.95,y+.04,-2.62,DARKWOOD,1);
    if(s<4)for(let x=-1.68;x<-1.02;){const w=.04+rnd()*.05,h=.24+rnd()*.12;{const x2=Math.min(-.96,x+w),zf=-2.66-rnd()*.04,c=bc[rnd()*6|0],b={x,x2,y:y+.04,h,zf,c,special:s===2&&x<=-1.325&&x2+.006>-1.325};BOOKS.push(b);if(!b.special)m.soft(x,b.y,-2.9,x2,b.y+h,zf,.008,c,2)};x+=w+.006}}
  /* cactus */
  m.cyl(1.27,0,-2.4,.17,.24,.36,[.72,.34,.18],2);m.cyl(1.27,.36,-2.4,.26,.26,.05,[.78,.4,.22],2);m.cyl(1.27,.38,-2.4,.22,.22,.04,[.16,.1,.07],2);
  const G=[.16,.45,.22];m.cyl(1.27,.4,-2.4,.1,.095,.6,G,2);m.ball(1.27,1.0,-2.4,.095,.11,.095,G,2);
  for(const[s,y]of[[-1,.66],[1,.76]]){m.soft(1.27+s*.08-.1,y,-2.45,1.27+s*.08+.1,y+.09,-2.35,.045,G,2);m.cyl(1.27+s*.18,y+.04,-2.4,.05,.048,.22,G,2,12);m.ball(1.27+s*.18,y+.26,-2.4,.048,.055,.048,G,2)}
  m.ball(1.27,1.11,-2.4,.04,.035,.04,[.95,.35,.55]);
  /* lamp */
  m.box(-.008,2.9,-.5,.008,3.62,-.484,[.05,.05,.05]);m.cyl(0,2.75,-.49,.3,.06,.2,[.8,.5,.2],12);m.ball(0,2.72,-.49,.09,.09,.09,[1,.82,.52],5);
  /* propaganda poster: the eye is watching */
  m.box(1.7,1.0,-2.99,2.7,2.1,-2.97,[.09,.07,.07],2);m.ball(2.2,1.62,-2.965,.34,.17,.012,[.55,.08,.06],2);m.ball(2.2,1.62,-2.955,.1,.1,.012,[1,.12,.08],5);
  for(const y of[1.12,1.24])m.box(1.8,y,-2.97,2.6-(y-1.12)*1.6,y+.06,-2.96,[.62,.55,.4],2);
  /* cables sagging under the roof */
  for(const[z,d]of[[-2.9,.28],[-1.4,.42]])for(let i=0;i<60;i++){const t=i/60,x=-3.7+t*7.4,y=roofY(x)-.2-d*Math.abs(Math.sin(t*9.4));m.ball(x,y,z,.075,.016,.016,[.035,.035,.04],12,6)}
  /* boards nailed over the corner of the window, camera with a red eye */
  m.quad([-1.05,2.15,-2.9],[-.35,2.62,-2.9],[-.41,2.74,-2.9],[-1.11,2.27,-2.9],[.3,.22,.15],1);m.quad([.35,2.64,-2.88],[1.08,2.2,-2.88],[1.14,2.32,-2.88],[.41,2.76,-2.88],[.26,.2,.14],1);
  m.soft(3.35,1.72,-2.99,3.65,1.9,-2.68,.04,[.2,.21,.23],12);m.cyl(3.5,1.76,-2.67,.055,.055,.09,[.08,.08,.09],12,10);m.ball(3.5,1.82,-2.66,.032,.032,.02,[1,.03,.02],5);
  /* debris, paper scraps, a bucket under the leak */
  for(let k=0;k<45;k++){const x=(rnd()-.5)*7,z=(rnd()-.5)*5,s=.03+rnd()*.08;if(x>2&&x<3.2&&z<-.3&&z>-1.5)continue;m.box(x,.002,z,x+s*1.5,.006+(k%3===0?s*.5:0),z+s,k%3===0?[.28,.2,.15]:[.55,.52,.42],2)}
  m.cyl(3.35,0,.9,.16,.2,.32,[.3,.26,.22],12,16);
  /* chest against the left wall: open box, the lid is separate */
  m.box(-3.97,0,-1.9,-3.32,.06,-.8,DARKWOOD,1);m.box(-3.97,.06,-1.9,-3.91,.46,-.8,WOOD,1);m.box(-3.38,.06,-1.9,-3.32,.46,-.8,WOOD,1);
  m.box(-3.91,.06,-1.9,-3.38,.46,-1.84,WOOD,1);m.box(-3.91,.06,-.86,-3.38,.46,-.8,WOOD,1);m.box(-3.91,.06,-1.84,-3.38,.08,-.86,[.04,.025,.015]);
  for(const z of[-1.76,-1.02])m.box(-3.985,0,z,-3.305,.465,z+.08,[.25,.26,.3],12);
  m.soft(-3.325,.3,-1.42,-3.29,.45,-1.28,.015,BRASS,12);m.box(-3.291,.34,-1.358,-3.287,.39,-1.342,[.02,.02,.02]);
  return m.build();
}
function buildChestLid(){const m=new Mesh(); /* hinge at x=0 */
  m.soft(0,0,0,.65,.12,1.1,.05,WOOD,1);for(const z of[.14,.88])m.box(-.006,-.005,z,.662,.127,z+.08,[.25,.26,.3],12);return m.build()}
function buildGloves(){const m=new Mesh(),C=[.95,.55,.15];
  for(const[x,z]of[[-3.72,-1.58],[-3.66,-1.15]]){m.soft(x,.38,z-.04,x+.17,.47,z+.14,.04,C,2);for(let f=0;f<4;f++)m.soft(x+f*.043,.39,z-.15,x+f*.043+.037,.45,z,.018,C,2);m.soft(x+.15,.39,z+.01,x+.23,.45,z+.06,.025,C,2);m.soft(x,.375,z+.13,x+.17,.48,z+.2,.02,[.15,.2,.34],2)}
  return m.build()}
function buildBook(){const m=new Mesh(),b=BOOKS.find(b=>b.special);m.soft(b.x,b.y,-2.9,b.x2,b.y+b.h,b.zf,.008,b.c,2);return m.build()}
function buildBed(){ /* centred on x=0 */
  const m=new Mesh();
  for(const x of[-1.04,.98])for(const z of[-1.5,-.37])m.soft(x,0,z,x+.08,x>0?1.05:.7,z+.08,.025,WOOD,1);
  m.soft(.99,.35,-1.44,1.04,.95,-.36,.02,WOOD,1);m.soft(-1.03,.3,-1.44,-.98,.58,-.36,.02,WOOD,1);
  m.box(-1,.26,-1.46,1,.4,-1.4,WOOD,1);m.box(-1,.26,-.4,1,.4,-.34,WOOD,1);
  m.soft(-.98,.34,-1.43,.98,.56,-.37,.07,WHITE,2);
  m.soft(-1.0,.42,-1.5,.5,.63,-.3,.09,[.5,.2,.2],4);
  m.soft(.48,.54,-1.32,.94,.72,-.48,.09,WHITE,2);
  return m.build();
}
function buildDrawer(){const m=new Mesh();
  m.box(-2.74,.5,-2.02,-1.96,.7,-1.96,WOOD,1);m.box(-2.72,.52,-2.5,-1.98,.54,-2.02,DARKWOOD,1);
  for(const x of[-2.72,-2.0])m.box(x,.54,-2.5,x+.02,.72,-2.02,DARKWOOD,1);m.soft(-2.45,.59,-1.965,-2.25,.63,-1.91,.02,BRASS,12);return m.build()}
function buildTorch(){const m=new Mesh();m.soft(-2.58,.65,-2.2,-2.24,.75,-2.1,.05,[.75,.1,.1],12);m.soft(-2.27,.63,-2.22,-2.14,.77,-2.08,.05,METAL,12);return m.build()}
function buildKey(){const m=new Mesh();m.cyl(1.42,.43,-2.27,.035,.035,.012,BRASS,5,10);m.box(1.45,.43,-2.275,1.53,.442,-2.263,BRASS,5);m.box(1.5,.43,-2.263,1.52,.442,-2.24,BRASS,5);return m.build()}
function buildLid(){ /* hinge at z=0 */
  const m=new Mesh();m.box(0,0,0,1,.04,1,[.42,.26,.14],1);
  for(const z of[.12,.8])m.box(0,.04,z,1,.052,z+.08,[.12,.12,.13],12);
  m.cyl(.5,.04,.55,.07,.07,.016,BRASS,12);m.box(.485,.056,.52,.515,.058,.58,[.02,.02,.02]);return m.build()}

function buildShaft(){
  const m=new Mesh(),S2=[.2,.22,.27];
  m.box(2.02,-2.9,-1.48,2.1,-.1,-.32,S2,7);m.box(3.1,-2.9,-1.48,3.18,-.1,-.32,S2,7);m.box(2.1,-2.9,-1.48,3.1,-.1,-1.4,S2,7);m.box(2.1,-2.9,-.4,3.1,-.1,-.32,S2,7);
  for(const y of[-2.5,-1.5,-.6])for(const x of[2.1,3.08])m.box(x,y,-1.2,x+.02,y+.06,-.6,[.1,.85,1],5);
  return m.build();
}
function buildLadder(){const m=new Mesh();
  for(const x of[2.34,2.82])m.box(x,-6.2,-1.34,x+.045,-.02,-1.29,METAL,12);
  for(let y=-5.95;y<-.1;y+=.29)m.box(2.36,y,-1.335,2.84,y+.035,-1.3,METAL,12);return m.build()}

function buildLab(){
  const m=new Mesh(),F=-6.2,C=-3,WALL=[.28,.36,.46];
  m.box(-5,F-.1,-4,5,F,4,[.3,.33,.38],3);
  m.box(-5,C,-4,2.1,C+.1,4,WALL,3);m.box(3.1,C,-4,5,C+.1,4,WALL,3);m.box(2.1,C,-4,3.1,C+.1,-1.4,WALL,3);m.box(2.1,C,-.4,3.1,C+.1,4,WALL,3);
  m.box(-5.1,F,-4.1,5.1,C,-4,WALL,3);m.box(-5.1,F,4,-.82,C,4.1,WALL,3);m.box(.82,F,4,5.1,C,4.1,WALL,3);m.box(-.82,F+2.22,4,.82,C,4.1,WALL,3);m.box(-5.1,F,-4,-5,C,4,WALL,3);m.box(5,F,-4,5.1,C,4,WALL,3);
  for(const x of[-3,0,4])m.box(x-.08,C-.04,-3.4,x+.08,C,3.4,[.6,.85,1],5);
  for(const z of[-3.97,3.94])m.box(-5,F+.08,z,5,F+.12,z+.03,[.1,.8,1],5);
  for(const x of[-4.98,4.95])m.box(x,F+.08,-4,x+.03,F+.12,4,[.1,.8,1],5);
  /* pipes */
  for(let k=0;k<3;k++){m.box(-5,C-.28-k*.17,-3.98,5,C-.2-k*.17,-3.9,k===1?[.7,.45,.2]:METAL,12);m.box(4.9,C-.28-k*.17,-4,4.98,C-.2-k*.17,4,METAL,12)}
  /* door frame to the garage */
  for(const x of[-1,.82])m.box(x,F,3.9,x+.18,F+2.4,4,METAL,12);m.box(-1,F+2.22,3.9,1,F+2.4,4,METAL,12);m.box(1.15,F+1.15,3.97,1.4,F+1.5,4,[.1,.9,.4],9);
  /* wall hatch: a shallow steel compartment */
  m.box(1.72,F+.98,-4,2.48,F+1.76,-3.97,[.04,.04,.05]);m.box(1.72,F+.98,-4,1.78,F+1.76,-3.76,METAL,12);m.box(2.42,F+.98,-4,2.48,F+1.76,-3.76,METAL,12);
  m.box(1.78,F+.98,-4,2.42,F+1.04,-3.76,METAL,12);m.box(1.78,F+1.7,-4,2.42,F+1.76,-3.76,METAL,12);
  /* server racks */
  for(let k=0;k<3;k++){const x=-4.2+k*.9;m.soft(x,F,-3.9,x+.8,F+2.3,-3.15,.04,[.09,.1,.13],12);m.box(x+.07,F+.14,-3.152,x+.73,F+2.16,-3.14,[0,0,0],8);m.box(x+.04,F+.1,-3.15,x+.07,F+2.2,-3.11,METAL,12);m.box(x+.73,F+.1,-3.15,x+.76,F+2.2,-3.11,METAL,12)}
  for(let k=0;k<2;k++){const z=-1.6+k*1.0;m.soft(-5,F,z,-4.35,F+2.0,z+.85,.04,[.09,.1,.13],12)}
  /* big screen */
  m.soft(-1.15,F+1.15,-4,1.55,F+2.85,-3.9,.04,[.12,.13,.16],12);m.box(-1.05,F+1.25,-3.9,1.45,F+2.75,-3.885,[.03,.2,.34],9);
  /* console */
  m.soft(-.5,F+.8,-1.95,1.4,F+.92,-1.1,.04,METAL,12);m.soft(-.35,F,-1.8,1.25,F+.8,-1.25,.06,[.2,.25,.32],3);
  m.box(-.3,F+.55,-1.25,1.2,F+.58,-1.235,[.1,.8,1],5);
  m.soft(.5,F+.92,-1.8,1.1,F+1.08,-1.3,.05,[.16,.18,.22],12);
  for(let i=0;i<8;i++)m.box(.5+i*.075,F+1.081,-1.36,.54+i*.075,F+1.084,-1.31,i%2?[.05,.05,.05]:[1,.75,.1],5*(i%2?0:1));
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)m.cyl(.1+i*.07,F+.92,-1.45+j*.08,.022,.022,.025,[[.9,.2,.2],[.2,.8,.4],[.2,.5,.9]][j],i%2?5:12,10);
  m.cyl(-.15,F+.92,-1.47,.085,.085,.17,[.75,.12,.14],12);m.cyl(-.15,F+1.085,-1.47,.07,.07,.008,[.12,.06,.03]);m.soft(-.075,F+.96,-1.49,-.02,F+1.05,-1.45,.02,[.75,.12,.14],12);
  /* desk with monitors */
  m.soft(-4.1,F+.75,-.1+.6,-2.9,F+.82,1.9,.02,WOOD,1);for(const z of[.55,1.8])m.box(-4.0,F,z,-3.0,F+.75,z+.05,METAL,12);
  for(const z of[.65,1.3]){m.box(-3.95,F+.9,z,-3.88,F+1.4,z+.55,[.06,.06,.08],12);m.box(-3.878,F+.93,z+.03,-3.87,F+1.37,z+.52,[.2,.9,.7],9);m.box(-3.95,F+.82,z+.24,-3.88,F+.9,z+.31,METAL,12)}
  /* hologram pedestal, cables, crates */
  m.cyl(-2.1,F,-.9,.6,.45,.5,[.18,.2,.26],12,32);m.cyl(-2.1,F+.5,-.9,.4,.4,.04,[.1,.8,1],5,32);
  for(const[x0,z0,x1,z1]of[[-2.1,-.9,-.35,-1.5],[-3.3,-3.15,-2.1,-.9],[1.25,-1.5,2.3,-3.9]])for(let i=0;i<30;i++){const t=i/30;m.ball(x0+(x1-x0)*t+Math.sin(t*9)*.08,F+.025,z0+(z1-z0)*t,.04,.025,.04,[.05,.05,.07],12,6)}
  m.soft(3.6,F,-3.6,4.6,F+.8,-2.7,.05,[.42,.34,.18],1);m.soft(3.8,F+.8,-3.4,4.4,F+1.3,-2.9,.05,[.2,.3,.22],3);
  return m.build();
}
function buildWallDoor(){const m=new Mesh(); /* hinge at x=0 */
  m.soft(0,0,0,.76,.78,.04,.015,[.55,.43,.12],12);for(let k=0;k<4;k++)m.box(.08+k*.18,.04,.04,.15+k*.18,.12,.045,[.05,.05,.05],12);m.soft(.62,.34,.035,.7,.46,.075,.015,METAL,12);return m.build()}
function buildHammer(){const m=new Mesh();m.soft(2.07,-5.12,-3.9,2.14,-4.66,-3.83,.025,WOOD,1);m.soft(1.9,-4.74,-3.93,2.31,-4.58,-3.8,.03,[.6,.62,.68],12);return m.build()}
function buildShards(){const m=new Mesh(),C=[.65,.85,1];
  for(let i=0;i<46;i++){const a=i*2.39,r=.2+(i%7)*.075,x=.8+Math.cos(a)*r*1.3,z=-1.55+Math.sin(a)*r,s=.03+(i%5)*.012,y=(x>-.45&&x<1.35&&z>-1.9&&z<-1.15)?(x>.48&&x<1.12&&z>-1.82&&z<-1.28?-5.115:-5.274):-6.195;
    m.tri([x,y,z],[x+s,y+.004,z+s*.3],[x+s*.2,y+(i%4?.004:.04),z+s],C,12)}
  return m.build()}
function buildSwitch(){ /* pivot at origin */
  const m=new Mesh();m.cyl(0,0,0,.035,.03,.36,METAL,12,12);m.ball(0,.4,0,.085,.085,.085,[.95,.1,.14],12,16);return m.build()}
function buildKnobGlow(){const m=new Mesh();m.ball(0,.4,0,.088,.088,.088,[.15,1,.45],5,16);return m.build()}
function buildCover(){ /* hinge at z=0, extends to +z */
  const m=new Mesh();m.soft(-.34,0,0,.34,.58,.56,.07,[.6,.85,1],11);return m.build()}
function buildHolo(){const m=new Mesh(),C=[.2,.85,1];
  for(let i=0;i<8;i++)for(let k=0;k<64;k++){const a=k/64*6.283,b=i*.3927;m.ball(Math.cos(a)*Math.cos(b)*.55,Math.sin(a)*.55,Math.cos(a)*Math.sin(b)*.55,.007,.007,.007,C,5,4)}
  for(const y of[-.35,0,.35])for(let k=0;k<80;k++){const a=k/80*6.283,r=Math.sqrt(.3025-y*y);m.ball(Math.cos(a)*r,y,Math.sin(a)*r,.007,.007,.007,C,5,4)}
  return m.build()}

function buildHome(warm){
  const m=new Mesh(),G=-2.85,SNOW=warm?[.72,.76,.86]:[.16,.15,.16],ROOFM=warm?6:12;
  const bulbs=[[1,.15,.1],[1,.75,.1],[.1,.9,.3],[.2,.5,1]];
  const house=(x,z,w,d,h,col,own)=>{
    const y=own?0:G+h,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,rise=own?2:w*.32;
    if(!own){m.box(x0,G,z0,x1,y,z1,col,7);
      for(const zz of[z0-.02,z1+.02]){m.tri([x0,y,zz],[x1,y,zz],[x,y+rise,zz],col,7);
        for(let k=-1;k<=1;k+=2)if(rnd()<.75)m.box(x+k*w*.22-.4,G+.7,zz-.02,x+k*w*.22+.4,G+1.6,zz+.02,[1,.66,.28],10)}}
    const eave=own?1.7:y,top=own?3.7:y+rise;
    for(const s of[-1,1]){
      const e=[x+s*(w/2+.35),eave-.17*(own?1:1)],r=[x,top+.04];
      const a=[e[0],e[1]+.14,z0-.45],b=[r[0],r[1]+.14,z0-.45],c=[r[0],r[1]+.14,z1+.45],dd=[e[0],e[1]+.14,z1+.45];
      m.quad(a,b,c,dd,SNOW,ROOFM);
      for(const zz of[z0-.45,z1+.45])m.quad([e[0],e[1],zz],[r[0],r[1],zz],[r[0],r[1]+.14,zz],[e[0],e[1]+.14,zz],DARKWOOD,1);
      if(warm)for(let k=0;k<=14;k++)for(const zz of[z0-.47,z1+.47])m.ball(e[0]+(r[0]-e[0])*k/14,e[1]+(r[1]-e[1])*k/14-.03,zz,.06,.06,.06,bulbs[k%4],13,5);
    }
    m.box(x+w*.2,own?2.4:y,z-.3,x+w*.2+.55,(own?3.9:y+rise+.5),z+.3,[.5,.22,.17],7);m.box(x+w*.2-.05,(own?3.9:y+rise+.5),z-.35,x+w*.2+.6,(own?4.02:y+rise+.62),z+.35,SNOW,6);
  };
  /* own house: outer shell of the attic floor below */
  m.box(-4.15,G,-3.16,4.15,-.12,-3.06,[.55,.3,.24],7);m.box(-4.15,G,3.06,4.15,-.12,3.16,[.55,.3,.24],7);m.box(-4.15,G,-3.16,-4.05,-.12,3.16,[.55,.3,.24],7);m.box(4.05,G,-3.16,4.15,-.12,3.16,[.55,.3,.24],7);
  for(const x of[-2.6,1.8])m.box(x,-2.1,-3.19,x+.9,-1.1,-3.15,[1,.66,.28],10);
  house(0,0,8,6,0,null,true);
  /* brick skin on the attic gables, with the window left open */
  for(const z of[-3.07,3.07])for(let i=0;i<64;i++){const a=-4+i/8,b=a+1/8,hole=z<0&&a>=-.75&&b<=.75;
    const strip=(y0,y1a,y1b)=>m.quad([a,y0,z],[b,y0,z],[b,y1b,z],[a,y1a,z],[.55,.3,.24],7);
    if(hole){strip(-.12,1.03,1.03);strip(2.57,roofY(a),roofY(b))}else strip(-.12,roofY(a),roofY(b))}
  for(const x of[-4.07,4.07])m.quad([x,-.12,-3.07],[x,-.12,3.07],[x,1.7,3.07],[x,1.7,-3.07],[.55,.3,.24],7);
  return m.build();
}
function buildGood(){
  const m=new Mesh(),G=-2.85,SNOW=[.72,.76,.86],ROOFM=6;
  for(let x=-110;x<110;x+=10)for(let z=-130;z<90;z+=10){
    if(x===0&&z===0||x===-10&&z===0||x===0&&z===-10||x===-10&&z===-10){continue}
    m.box(x,G-.1,z,x+10,G,z+10,SNOW,6)}
  /* ground around own house */
  m.box(-10,G-.1,-10,10,G,-3.2,SNOW,6);m.box(-10,G-.1,3.2,10,G,10,SNOW,6);m.box(-10,G-.1,-3.2,-5.2,G,3.2,SNOW,6);m.box(5.2,G-.1,-3.2,10,G,3.2,SNOW,6);
  const bulbs=[[1,.15,.1],[1,.75,.1],[.1,.9,.3],[.2,.5,1]];
  const house=(x,z,w,d,h,col,own)=>{
    const y=own?0:G+h,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,rise=own?2:w*.32;
    if(!own){m.box(x0,G,z0,x1,y,z1,col,7);
      for(const zz of[z0-.02,z1+.02]){m.tri([x0,y,zz],[x1,y,zz],[x,y+rise,zz],col,7);
        for(let k=-1;k<=1;k+=2)if(rnd()<.75)m.box(x+k*w*.22-.4,G+.7,zz-.02,x+k*w*.22+.4,G+1.6,zz+.02,[1,.66,.28],10)}}
    const eave=own?1.7:y,top=own?3.7:y+rise;
    for(const s of[-1,1]){
      const e=[x+s*(w/2+.35),eave-.17*(own?1:1)],r=[x,top+.04];
      const a=[e[0],e[1]+.14,z0-.45],b=[r[0],r[1]+.14,z0-.45],c=[r[0],r[1]+.14,z1+.45],dd=[e[0],e[1]+.14,z1+.45];
      m.quad(a,b,c,dd,SNOW,6);
      for(const zz of[z0-.45,z1+.45])m.quad([e[0],e[1],zz],[r[0],r[1],zz],[r[0],r[1]+.14,zz],[e[0],e[1]+.14,zz],DARKWOOD,1);
      for(let k=0;k<=14;k++)for(const zz of[z0-.47,z1+.47])m.ball(e[0]+(r[0]-e[0])*k/14,e[1]+(r[1]-e[1])*k/14-.03,zz,.06,.06,.06,bulbs[k%4],13,5);
    }
    m.box(x+w*.2,own?2.4:y,z-.3,x+w*.2+.55,(own?3.9:y+rise+.5),z+.3,[.5,.22,.17],7);m.box(x+w*.2-.05,(own?3.9:y+rise+.5),z-.35,x+w*.2+.6,(own?4.02:y+rise+.62),z+.35,SNOW,6);
  };
  const tree=(x,z,s)=>{m.cyl(x,G,z,.14*s,.12*s,.6*s,DARKWOOD,1,8);for(let k=0;k<3;k++){const y=G+(.5+k*.6)*s,r=(1.1-k*.26)*s;m.cyl(x,y,z,r,.02,1.0*s,[.06,.2,.14],2,10);m.cyl(x,y+.45*s,z,r*.6,.01,.58*s,SNOW,6,10)}
    for(let k=0;k<9;k++){const t=k/9,r=(1-t*.75)*s,a=k*2.4;m.ball(x+Math.cos(a)*r*.75,G+(.7+t*1.6)*s,z+Math.sin(a)*r*.75,.07,.07,.07,bulbs[k%4],13,5)}};
  const cols=[[.55,.3,.24],[.45,.47,.55],[.66,.55,.36],[.34,.42,.38],[.58,.42,.5]];
  for(let gx=-5;gx<=5;gx++)for(let gz=-7;gz<=3;gz++){
    const x=gx*12+(rnd()-.5)*4,z=gz*12+(rnd()-.5)*4;
    if(Math.abs(x)<8&&z<8&&z>-17||Math.abs(x)<10&&z>6){continue}
    if(rnd()<.7)house(x,z,4+rnd()*3,4+rnd()*2.5,2+rnd()*2,cols[rnd()*5|0]);else tree(x,z,1+rnd());
    if(rnd()<.8)tree(x+5.5,z+(rnd()-.5)*6,.6+rnd()*.8);
  }
  tree(-6.5,-8,1.5);tree(5.5,-11,1.9);tree(7,-6,.9);
  for(let z=-70;z<40;z+=9)for(const x of[-6.4,17.6]){m.cyl(x,G,z,.06,.05,2.4,[.08,.09,.1],12,6);m.ball(x,G+2.5,z,.17,.17,.17,[1,.72,.36],5,8)}
  return m.build();
}

/* Munich 2100: wet black streets, megatowers, an elevated highway */
function buildBad(){
  const m=new Mesh(),G=-2.85,DARK=[.07,.065,.07],ROAD=[.05,.05,.06];
  const neon=[[1,.08,.12],[.05,.85,1],[1,.1,.75],[1,.5,.05]];
  for(let x=-120;x<120;x+=12)for(let z=-132;z<96;z+=12){if(x>=-12&&x<12&&z>=-12&&z<12)continue;m.box(x,G-.1,z,x+12,G,z+12,[.12,.1,.1],3)}
  m.box(-12,G-.1,-12,12,G,-3.2,[.12,.1,.1],3);m.box(-12,G-.1,3.2,12,G,12,[.12,.1,.1],3);m.box(-12,G-.1,-3.2,-5.2,G,3.2,[.12,.1,.1],3);m.box(5.2,G-.1,-3.2,12,G,3.2,[.12,.1,.1],3);
  for(const z of[-10,12]){m.box(-90,G,z-1.8,90,G+.02,z+1.8,ROAD,12);for(const s of[-1.8,1.76])m.box(-90,G+.02,z+s,90,G+.04,z+s+.04,[.05,.85,1],5)}
  for(const x of[-14,14]){m.box(x-1.8,G,-90,x+1.8,G+.03,60,ROAD,12);for(const s of[-1.8,1.76])m.box(x+s,G+.03,-90,x+s+.04,G+.05,60,[1,.08,.12],5)}
  /* elevated highway across the window view */
  m.box(-90,-1.25,-24,90,-1.0,-20,[.14,.13,.14],3);for(const z of[-24,-20.08])m.box(-90,-1.0,z,90,-.86,z+.08,[1,.5,.05],5);
  for(let x=-84;x<=84;x+=12)m.box(x-.35,G,-22.4,x+.35,-1.25,-21.6,DARK,3);
  const tower=(x,z,w,d,h,c)=>{
    m.box(x-w/2,G,z-d/2,x+w/2,G+h,z+d/2,c,14);m.box(x-w*.32,G+h,z-d*.32,x+w*.32,G+h*1.18,z+d*.32,c,14);
    for(const sx of[-1,1])m.box(x+sx*w/2-.07,G,z+d/2-.05,x+sx*w/2+.07,G+h,z+d/2+.09,c,5);
    m.cyl(x,G+h*1.18,z,.09,.02,h*.2,DARK,12,6);m.ball(x,G+h*1.38,z,.22,.22,.22,[1,.05,.05],5,6);
  };
  for(let gx=-6;gx<=6;gx++)for(let gz=-8;gz<=4;gz++){
    const x=gx*13+(rnd()-.5)*4,z=gz*13+(rnd()-.5)*4;
    if(Math.max(Math.abs(x),Math.abs(z))<25||Math.abs(x)<9&&z<0&&z>-48||Math.abs(x)<10&&z>0||Math.abs(Math.abs(x)-14)<7||Math.abs(z+22)<8||Math.abs(z-12)<7||Math.abs(z+10)<7)continue;
    tower(x,z,4+rnd()*5,4+rnd()*5,8+rnd()*rnd()*34,neon[rnd()*4|0]);
  }
  for(const[x,z,h]of[[-9,-52,38],[8,-60,46],[-1,-78,60],[-21,-33,24],[22,-35,28],[-30,2,30],[31,-5,26],[-23,28,22],[24,27,30]])tower(x,z,7,6,h,neon[rnd()*4|0]);
  /* towers lining the take-off corridor */
  for(const[x,z,h]of[[-20,36,22],[21,40,28],[-23,52,34],[24,56,20],[-13,64,40],[14,70,36],[-1,86,52],[-30,68,26],[31,74,30]])tower(x,z,6,6,h,neon[rnd()*4|0]);
  /* ruins and scrap close to the house */
  for(let k=0;k<70;k++){const x=(rnd()-.5)*44,z=(rnd()-.5)*40;if(Math.abs(x)<6&&Math.abs(z)<5||Math.abs(x)<4.5&&z>4||Math.abs(z+10)<3||Math.abs(z-12)<3||Math.abs(Math.abs(x)-14)<3)continue;
    const s=.2+rnd()*.7;m.soft(x,G,z,x+s*1.6,G+s*.7,z+s,.08,[.14,.09,.07],7);if(k%4===0)m.cyl(x,G,z,.05,.03,1.5+rnd(),[.06,.05,.04],1,6)}
  /* the watching eye: giant hologram billboard */
  m.box(-4.6,-.4,-36.3,4.6,4.9,-36,DARK,3);m.box(-4.3,-.15,-36,4.3,4.65,-35.95,[.45,.02,.05],9);
  for(let k=0;k<80;k++){const a=k/80*6.2832;m.ball(Math.cos(a)*3,2.25+Math.sin(a)*1.5*Math.abs(Math.sin(a)),-35.85,.13,.13,.05,[1,.1,.1],5,6)}
  m.ball(0,2.25,-35.85,1.05,1.05,.12,[1,.07,.05],5,20);m.ball(0,2.25,-35.7,.45,.45,.1,[.01,0,0],0,16);
  for(const x of[-3,3])m.box(x-.15,G,-36.2,x+.15,-.4,-36,DARK,3);
  /* chimneys */
  for(const[x,z]of[[-38,-52],[-33,-57],[36,-62]]){m.cyl(x,G,z,1.4,1,22,[.18,.12,.1],7,12);m.cyl(x,G+22,z,1.1,1.1,.5,[1,.35,.05],5,12)}
  return m.build();
}
/* ---------- moving things: robots, self-driving cars, flyers ---------- */
function robotBody(shell,eye,hat){const m=new Mesh();m.soft(-.24,.78,-.15,.24,1.45,.15,.1,shell,12);m.box(-.1,1.12,.15,.1,1.24,.165,eye,5);m.cyl(0,1.45,0,.06,.06,.09,[.1,.1,.12],12,8);
    m.soft(-.17,1.52,-.15,.17,1.82,.15,.09,shell,12);m.box(-.12,1.65,.148,.12,1.72,.162,eye,5);
    if(hat){m.cyl(0,1.79,0,.19,.19,.06,[.95,.95,.95],2,12);m.cyl(0,1.84,0,.16,.02,.3,[.8,.06,.08],2,12);m.ball(0,2.15,0,.055,.055,.055,[.98,.98,.98],2,8)}
    return m.build()}
function robotLimb(c,len,r){const m=new Mesh();m.soft(-r,-len,-r,r,.02,r,r*.8,c,12);m.soft(-r*1.3,-len-.05,-r*1.2,r*1.3,-len+.07,r*2,r*.5,[.08,.08,.1],12);return m.build()}
function buildRobot(){
  const body=robotBody,limb=robotLimb;
  return{bad:body([.16,.16,.18],[1,.05,.03]),good:body([.9,.86,.8],[.2,1,.8],true),legB:limb([.12,.12,.14],.76,.075),legG:limb([.75,.5,.3],.76,.075),armB:limb([.14,.14,.16],.6,.055),armG:limb([.85,.3,.25],.6,.055)};
}
function buildCar(shell,lamp){const m=new Mesh();
  m.soft(-1.1,.18,-.52,1.1,.66,.52,.2,shell,12);m.soft(-.62,.55,-.47,.55,1.02,.47,.2,[.04,.07,.1],12);
  for(const x of[-.7,.7])for(const z of[-.5,.5])m.ball(x,.2,z,.2,.2,.09,[.02,.02,.025],12,10);
  for(const z of[-.35,.35]){m.ball(1.09,.45,z,.04,.07,.1,[1,.96,.8],5,8);m.ball(-1.09,.45,z,.04,.06,.1,[1,.05,.03],5,8)}
  m.box(-.95,.38,-.527,.95,.41,.527,lamp,5);m.cyl(-.05,1.02,0,.12,.09,.12,[.2,.2,.23],12,10);m.cyl(-.05,1.09,0,.123,.123,.03,lamp,5,10);
  return m.build()}
/* Kringle, the toy-delivery robot: dark eyes when off, amber once powered, green with its hat */
function buildKringle(){const RED=[.78,.14,.1],GREEN=[.12,.42,.2];
  return{off:robotBody(RED,[.06,.06,.07]),on:robotBody(RED,[1,.62,.12]),hat:robotBody(RED,[.25,1,.6],true),leg:robotLimb(GREEN,.76,.075),arm:robotLimb(GREEN,.6,.055)}}
function buildGift(c){const m=new Mesh(),G=[1,.82,.3];
  m.soft(-.22,-.22,-.22,.22,.22,.22,.03,c,12);m.box(-.225,-.225,-.05,.225,.225,.05,G,5);m.box(-.05,-.225,-.225,.05,.225,.225,G,5);
  m.ball(-.08,.25,0,.08,.05,.04,G,5,8);m.ball(.08,.25,0,.08,.05,.04,G,5,8);return m.build()}
/* ---------- underground garage and the 1970s coupe ---------- */
const WHEELS=[[-.9,-1.42],[.9,-1.42],[-.9,1.45],[.9,1.45]],KEYWHEEL=2;
function buildGarage(){
  const m=new Mesh(),F=-6.2,C=-3,CON=[.38,.37,.36],WALL=[.45,.42,.38];
  m.box(-5,F-.1,4.1,5,F,14,CON,3);m.box(-5,C,4.1,5,C+.1,14,[.3,.29,.28],2);
  m.box(-5.1,F,4.1,-5,C,14,WALL,7);m.box(5,F,4.1,5.1,C,14,WALL,7);
  m.box(-5,F,4.1,-.82,C,4.14,WALL,7);m.box(.82,F,4.1,5,C,4.14,WALL,7);m.box(-.82,F+2.22,4.1,.82,C,4.14,WALL,7);
  m.box(-5.1,F,14,-2.2,C,14.15,WALL,7);m.box(2.2,F,14,5.1,C,14.15,WALL,7);m.box(-2.2,F+2.6,14,2.2,C,14.15,WALL,7);
  for(let i=0;i<20;i++)m.box(-2.2+i*.22,F+2.6,13.97,-2.09+i*.22,F+2.72,14,i%2?[.05,.05,.05]:[.9,.7,.1]);
  /* ramp up to the street */
  const top=-2.85;m.quad([-2.6,F,14],[2.6,F,14],[2.6,top,24],[-2.6,top,24],[.3,.29,.29],3);
  for(const x of[-2.6,2.6]){m.quad([x,F,14],[x,top,24],[x,top+.35,24],[x,top+.35,14],WALL,7);m.box(x-.07,top+.35,14.15,x+.07,top+.45,24,[1,.6,.1],5)}
  /* lamps */
  for(const z of[6.5,9.5,12.5])m.box(-.9,C-.06,z-.08,.9,C,z+.08,[1,.9,.7],5);
  /* generator */
  m.soft(-4.95,F,5.5,-4.2,F+.85,6.8,.06,[.68,.52,.08],12);for(let k=0;k<7;k++)m.box(-4.2,F+.15+k*.09,5.65,-4.18,F+.19+k*.09,6.2,[.05,.05,.05]);
  m.soft(-4.9,F+.85,6.25,-4.3,F+1.15,6.7,.1,[.5,.12,.1],12);m.cyl(-4.75,F+.85,5.75,.07,.07,C-F-.85,[.2,.2,.22],12,10);m.box(-4.2,F+.5,6.35,-4.17,F+.7,6.65,[.85,.85,.8]);
  /* switch box for the door */
  m.soft(4.86,F+1.1,10.75,5,F+1.6,11.15,.03,METAL,12);
  /* workbench, shelves, oil drums, spare parts */
  m.soft(4.1,F+.8,5.2,5,F+.9,7.4,.02,WOOD,1);for(const z of[5.3,7.25])m.box(4.2,F,z,4.9,F+.8,z+.08,METAL,12);
  for(let k=0;k<5;k++)m.soft(4.4,F+.9,5.35+k*.28,4.62,F+1.02+(k%3)*.08,5.52+k*.28,.03,[[.6,.1,.1],[.1,.3,.5],[.4,.4,.42]][k%3],12);
  for(const[x,z]of[[-4.4,12.6],[-3.7,13.1],[4.3,13]]){m.cyl(x,F,z,.34,.34,.95,[.16,.28,.4],12,18);for(const y of[.28,.66])m.cyl(x,F+y,z,.355,.355,.04,[.12,.2,.3],12,18)}
  m.soft(-4.64,F+.95,12.38,-4.16,F+1.27,12.82,.02,[.55,.42,.26],1);m.box(-4.16,F+1.07,12.46,-4.152,F+1.16,12.74,[.8,.1,.08]);
  for(let k=0;k<3;k++){m.cyl(-4.55,F+k*.24,9.4,.38,.38,.22,[.025,.025,.028],2,18);m.cyl(-4.55,F+k*.24+.215,9.4,.17,.17,.012,[.4,.4,.44],12,18)}
  return m.build();
}
function buildRollDoor(){const m=new Mesh();for(let k=0;k<10;k++)m.soft(-2.2,-6.2+k*.26,13.96,2.2,-6.2+(k+1)*.26-.012,14.04,.02,[.42,.45,.5],12);return m.build()}
function buildGenLever(){const m=new Mesh();m.cyl(0,0,0,.025,.025,.32,METAL,12,8);m.ball(0,.34,0,.07,.07,.07,[.95,.1,.1],12);return m.build()}
function buildButton(c){const m=new Mesh();m.ball(4.85,-4.85,10.95,.06,.09,.09,c,5,12);return m.build()}
const PAINT=[.9,.38,.05],CHROME=[.82,.85,.9],VINYL=[.13,.08,.05];
function buildCarBody(){const m=new Mesh();
  m.soft(-.82,.4,-2.2,.82,.86,2.2,.14,PAINT,12);m.soft(-.7,.82,.62,.7,.92,2.12,.04,PAINT,12);m.soft(-.74,.82,-2.12,.74,.93,-1.05,.05,PAINT,12);
  for(const x of[-.34,.18]){m.box(x,.923,.7,x+.16,.928,2.08,[.95,.88,.72]);m.box(x,.933,-2.05,x+.16,.938,-1.1,[.95,.88,.72])}
  for(const s of[-1,1]){m.box(s*.822-.005,.6,-2.0,s*.822+.005,.65,2.0,CHROME,12);m.soft(s*.87-.05,.88,.64,s*.87+.05,.97,.72,.025,CHROME,12)}
  for(const[z0,z1]of[[2.18,2.34],[-2.34,-2.18]])m.soft(-.9,.38,z0,.9,.54,z1,.06,CHROME,12);
  m.box(-.46,.56,2.2,.46,.76,2.215,[.05,.05,.06]);for(let k=0;k<5;k++)m.box(-.46,.57+k*.04,2.215,.46,.585+k*.04,2.222,CHROME,12);
  for(const x of[-.66,-.52,.52,.66]){m.ball(x,.67,2.2,.075,.075,.035,CHROME,12);m.ball(x,.67,2.23,.055,.055,.02,[1,.93,.72],5)}
  for(const x of[-.58,.58]){m.soft(x-.17,.6,-2.23,x+.17,.74,-2.19,.015,[.8,.04,.03],5)}
  m.box(-.2,.58,-2.235,.2,.72,-2.19,[.9,.88,.75]);m.cyl(.45,.3,-2.3,.045,.045,.12,CHROME,12,10);
  return m.build()}
function buildCarCabin(){const m=new Mesh();
  m.soft(-.7,1.36,-.9,.7,1.47,.28,.05,VINYL,2);
  m.soft(-.69,.86,-.98,.69,1.38,-.82,.05,VINYL,2);m.box(-.6,.95,-.99,.6,1.3,-.975,[.05,.09,.13],12);
  for(const s of[-1,1]){const x=s*.7;
    m.quad([x,.86,.62],[x,.86,-.86],[x,1.38,-.86],[x,1.38,.22],[.05,.09,.13],12);
    m.quad([x+s*.004,.86,-.22],[x+s*.004,.86,-.32],[x+s*.004,1.38,-.32],[x+s*.004,1.38,-.22],CHROME,12);}
  m.quad([-.68,.87,.66],[.68,.87,.66],[.66,1.39,.24],[-.66,1.39,.24],[.07,.13,.18],12);
  return m.build()}
function buildCarDash(){const m=new Mesh(); /* what the driver sees */
  m.soft(-.76,.72,.42,.76,.93,.66,.07,VINYL,2);
  for(const x of[.2,.38,.56]){m.ball(x,.9,.43,.065,.065,.02,CHROME,12);m.ball(x,.9,.415,.05,.05,.012,[.04,.1,.08],12);m.box(x-.004,.9,.4,x+.004,.945,.404,[1,.5,.1],5)}
  for(let k=0;k<90;k++){const a=k/90*6.2832;m.ball(.38+Math.cos(a)*.2,.8+Math.sin(a)*.18,.27+Math.sin(a)*.05,.017,.017,.017,[.07,.045,.03],2,6)}
  m.box(.19,.792,.265,.57,.812,.28,CHROME,12);m.ball(.38,.8,.27,.055,.055,.03,CHROME,12);
  for(const s of[-1,1]){m.quad([s*.77,.92,.62],[s*.72,.92,.62],[s*.67,1.52,.18],[s*.72,1.52,.18],VINYL,2)}
  m.box(-.72,1.5,.1,.72,1.56,.2,VINYL,2);
  return m.build()}
function buildWheel(){const m=new Mesh(); /* axle along y, rotated when used */
  m.cyl(0,-.12,0,.3,.36,.04,[.02,.02,.024],2,20);m.cyl(0,-.08,0,.36,.36,.16,[.025,.025,.03],2,20);m.cyl(0,.08,0,.36,.3,.04,[.02,.02,.024],2,20);
  for(const s of[-1,1]){m.cyl(0,s>0?.12:-.14,0,.2,.2,.02,CHROME,12,20);m.ball(0,s*.14,0,.08,.035,.08,CHROME,12)}
  return m.build()}
function buildThruster(){const m=new Mesh();m.cyl(0,0,0,.24,.24,.02,[.3,.8,1],5,20);return m.build()}
function carParts(model,inside,fly,spin){
  const L=[[MESH.carBody,model],[inside?MESH.carDash:MESH.carCabin,model]];
  for(const[x,z]of WHEELS){const s=Math.sign(x);
    /* in flight mode the wheels fold flat and glow underneath */
    L.push([MESH.wheel,mm(model,mm(trans(x+s*.12*fly,.36,z),mm(rotZ(1.5708*(1-fly)),rotY(spin))))]);
    if(fly>.9)L.push([MESH.thruster,mm(model,trans(x+s*.12,.16,z))]);
  }
  if(S.kride)L.push(...kringleParts(mm(model,mm(trans(-.38,.68,-.3),scaleM(.28))),now()));
  return L;
}
const MESH={attic:buildAttic(),bed:buildBed(),drawer:buildDrawer(),torch:buildTorch(),key:buildKey(),lid:buildLid(),shaft:buildShaft(),ladder:buildLadder(),lab:buildLab(),lever:buildSwitch(),lamp:buildKnobGlow(),cover:buildCover(),holo:buildHolo(),homeBad:buildHome(false),homeGood:buildHome(true),bad:buildBad(),good:buildGood(),robot:buildRobot(),
  carB:buildCar([.1,.1,.12],[1,.08,.12]),carG1:buildCar([.85,.25,.2],[1,.8,.3]),carG2:buildCar([.15,.55,.55],[1,.8,.3]),carG3:buildCar([.95,.75,.35],[1,.9,.6]),
  wallDoor:buildWallDoor(),garage:buildGarage(),rollDoor:buildRollDoor(),genLever:buildGenLever(),btnRed:buildButton([1,.1,.05]),btnGreen:buildButton([.1,1,.3]),
  labDoor:(()=>{const m=new Mesh();m.soft(-.82,-6.2,3.93,.82,-3.98,4.0,.02,[.24,.28,.35],3);m.box(-.015,-6.2,3.915,.015,-3.98,3.935,[.1,.85,1],5);m.ball(.5,-5.05,3.88,.13,.13,.05,[.7,.55,.2],12);return m.build()})(),
  plate:(()=>{const m=new Mesh();m.box(2.1,-3.02,-1.4,3.1,-2.96,-.4,[.5,.4,.12],12);for(let k=0;k<5;k++)m.box(2.15+k*.2,-3.03,-1.4,2.23+k*.2,-3.02,-.4,[.05,.05,.05]);return m.build()})(),
  carBody:buildCarBody(),carCabin:buildCarCabin(),carDash:buildCarDash(),wheel:buildWheel(),thruster:buildThruster(),hammer:buildHammer(),shards:buildShards(),chestLid:buildChestLid(),gloves:buildGloves(),book:buildBook(),
  kringle:buildKringle(),gifts:[buildGift([.85,.1,.12]),buildGift([.1,.55,.25]),buildGift([.15,.35,.85])]};
const SHADOW={attic:shadowMap(),lab:shadowMap(),garage:shadowMap()};
const lightVP={
  attic:mm(persp(2.5,1,.2,12),lookAt([0,2.68,-.49],[0,0,-.8],[0,0,-1])),
  garage:mm(persp(2.6,1,.2,14),lookAt([0,-3.05,8.4],[0,-6.2,9],[0,0,-1])),
  lab:mm(persp(2.45,1,.2,12),lookAt([0,-3.05,.2],[-.2,-6.2,-.6],[0,0,-1])),
};
/* per-zone lighting: first light casts the shadow */
/* the switch cuts the power in the house; a short flicker first */
function power(zone){
  if(zone==="outside"||zone==="warm")return 1;
  if(zone==="garage")return S.gen?1:0;
  if(!S.on||fl)return 1;
  const a=(now()-S.on)/1000;return a<.5?1:a<1.3?(Math.sin(a*55)>.3?.9:0):0;
}
function lighting(zone,t){
  const on=S.on?Math.min(1,(t-S.on)/1200):0,k=(p,c,i)=>({p,c:c.map(v=>v*i)}),pw=power(zone),none=k([0,0,0],[0,0,0],0);
  if(zone==="attic"){const fk=.86+.14*Math.sin(t/70)*Math.sin(t/233)-(Math.sin(t/1700)>.985?.5:0);
    return{a:[.04,.045,.045],b:[.022,.02,.016],l:[k([0,2.68,-.49],[.8,.86,.55],4*fk*(.25+.75*pw)),k([-3,1.35,-2.1],[.2,1,.4],.5*pw),k([0,1.9,-2.8],[1,.2,.08],2.6),k([2.6,-.15,-.9],[.1,.85,1],S.hatch?2.4*pw:0),k([3,1.6,1.8],[.7,.35,.25],.7),k([-3,2,1.5],[.25,.4,.35],1)]}}
  if(zone==="garage"){const door=k([0,-4,15.5],[1,.3,.12],S.gopen?9:0);
    return pw<.5?{a:[.006,.007,.012],b:[.003,.003,.005],l:[k([4.8,-4.85,10.95],[1,.08,.05],.12),k([-4.3,-5.2,6.5],[1,.5,.05],.08),none,none,door,none]}
      :{a:[.08,.07,.07],b:[.04,.035,.03],l:[k([0,-3.2,8.5],[1,.86,.62],5),k([0,-3.3,5.8],[1,.8,.55],2.4),k([0,-3.3,12.6],[1,.8,.55],2.6),k([-3.5,-4,9],[.5,.65,1],1.4),door,k([0,0,18],[1,.35,.15],14)]}}
  if(zone==="lab"&&S.gen&&!fl)return{a:[.035,.025,.02],b:[.018,.013,.01],l:[k([0,-3.2,.5],[1,.6,.3],2.4),k([0,-3.4,3],[1,.7,.4],1.4),none,none,none,none]};
  if(pw<.5&&(zone==="shaft"||zone==="lab"))return{a:[.006,.008,.014],b:[.003,.003,.006],l:[k([.8,-4.4,-1.2],[1,.08,.05],zone==="lab"?.22:0),zone==="shaft"?k([2.6,.5,-.6],[.8,.5,.3],.5):none,none,none,none,none]};
  if(zone==="shaft")return{a:[.05,.07,.1],b:[.02,.02,.03],l:[k([2.6,-2.4,-.6],[.15,.8,1],1.1),k([2.6,-.9,-.6],[.4,.6,1],.9),k([2.6,.5,-.6],[1,.75,.45],1.4),k([2.6,-3.6,-.9],[.3,.7,1],1.6),k([1.2,-4.2,.8],[.72,.86,1],2.2),k([0,0,0],[0,0,0],0)]};
  if(zone==="lab")return{a:[.05,.08,.12],b:[.025,.028,.04],l:[k([0,-3.05,.2],[.72,.86,1],5.2),k([-2.1,-5.1,-.9],[.1,.75,1],2),k([-2.9,-4.4,-2.6],[.2,1,.55],1.3),k([.2,-4.2,-3.4],[.1,.55,1],2),k([.8,-4.6,-1.5],[1,.2,.2],.7),k([3.5,-3.6,1.5],[.9,.5,1],2.2)]};
  const lamps=[k([-1.8,-1.4,-4.4],[1,.65,.3],4),k([2.2,-1.4,-4.4],[1,.65,.3],4),k([-6.4,-.4,-9],[1,.72,.36],14),k([-6.4,-.4,0],[1,.72,.36],14),k([-6.4,-.4,-27],[1,.72,.36],14),k([0,2,-3.4],[1,.65,.35],2.2)];
  if(zone==="warm")return{a:[.15,.12,.2],b:[.09,.06,.07],dir:[norm([-.65,.38,-.4]),[.8,.4,.17]],fog:[.5,.21,.16],fd:.0065,l:lamps.map(l=>({p:l.p,c:l.c.map(v=>v*.5)}))};
  return{a:[.15,.09,.08],b:[.06,.035,.03],dir:[norm([.5,.5,-.6]),[.34,.13,.07]],fog:[.095,.035,.018],fd:.016,
    l:[k([-4,.5,-9],[1,.08,.12],22),k([5,0,-12],[.05,.75,1],20),k([0,2,-33],[1,.05,.05],70),k([-13,0,2],[1,.1,.7],18),k([13,0,-4],[.05,.75,1],18),k([0,0,12],[1,.3,.05],18)]};
}
const scaleM=s=>new Float32Array([s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1]);
const wrap=(v,r)=>((v%(2*r))+3*r)%(2*r)-r;
const ROBOTS=[];
for(const[axis,at,n]of[["x",-7.4,9],["x",-13,8],["x",8.8,6],["x",-17.5,7],["z",-11.2,6],["z",11.2,6],["z",-17,4],["z",17,4]])
  for(let i=0;i<n;i++)ROBOTS.push({axis,at:at+(rnd()-.5)*.8,s0:rnd()*64,dir:rnd()<.5?-1:1,v:.6+rnd()*.5,size:.85+rnd()*.3,ph:rnd()*7});
ROBOTS.push({axis:"x",at:-16,s0:30,dir:1,v:.7,size:2.4,ph:1},{axis:"x",at:-27,s0:2,dir:-1,v:.8,size:3.2,ph:3});
const CARS=[];
for(const[axis,at,y,n]of[["x",-10.8,-2.85,6],["x",-9.2,-2.85,6],["x",12,-2.85,5],["x",-22.9,-1,7],["x",-21.1,-1,7],["z",-14.7,-2.85,4],["z",14.7,-2.85,4]])
  for(let i=0;i<n;i++)CARS.push({axis,at,y,s0:i*(140/n)+rnd()*8,dir:at===-10.8||at===-22.9||at<-12&&axis==="z"?1:-1,v:y>-2?13:6,c:rnd()*3|0});
const FLYERS=Array.from({length:22},(_,i)=>({y:.8+rnd()*(i<8?3:14),z:i<8?-15-rnd()*18:-28-rnd()*50,s0:rnd()*120,dir:rnd()<.5?-1:1,v:4+rnd()*7,c:rnd()*3|0}));
const place=(axis,at,s,y,heading)=>mm(trans(axis==="x"?s:at,y,axis==="x"?at:s),rotY(heading));
function traffic(warm,t){
  const L=[],T=t/1000,R=MESH.robot;
  for(const r of ROBOTS){
    const s=wrap(r.s0+r.dir*r.v*T,32),heading=r.axis==="x"?(r.dir>0?1.5708:-1.5708):(r.dir>0?0:3.1416),sw=Math.sin(T*r.v*5+r.ph);
    const base=mm(place(r.axis,r.at,s,-2.85+Math.abs(sw)*.03*r.size,heading),scaleM(r.size));
    L.push([warm?R.good:R.bad,base]);
    for(const side of[-1,1]){L.push([warm?R.legG:R.legB,mm(base,mm(trans(side*.12,.8,0),rotX(sw*.55*side)))],[warm?R.armG:R.armB,mm(base,mm(trans(side*.31,1.38,0),rotX(-sw*.5*side)))])}
  }
  const car=c=>warm?[MESH.carG1,MESH.carG2,MESH.carG3][c]:MESH.carB;
  for(const c of CARS){const s=wrap(c.s0+c.dir*c.v*T,70),h=c.axis==="x"?(c.dir>0?0:3.1416):(c.dir>0?-1.5708:1.5708);L.push([car(c.c),place(c.axis,c.at,s,c.y,h)])}
  for(const f of FLYERS){const s=wrap(f.s0+f.dir*f.v*T,60);L.push([car(f.c),place("x",f.z,s,f.y+Math.sin(T+f.s0)*.2,f.dir>0?0:3.1416)])}
  return L;
}
function dynamics(zone,t){
  if(zone==="attic"){const L=[[MESH.attic],[MESH.bed,trans(2.65+S.bed,0,0)],[MESH.drawer,trans(0,0,S.dr)],[MESH.lid,mm(trans(2.1,S.moved?0:-.04,-1.4),rotX(-S.lid))]];
    if(!S.torch)L.push([MESH.torch,trans(0,0,S.dr)]);L.push([MESH.chestLid,mm(trans(-3.9,.465,-1.9),rotZ(S.copenA))],[MESH.book,trans(0,0,S.ikey?.09:0)]);if(S.found&&!S.gloves)L.push([MESH.gloves]);if(S.seen&&!S.key)L.push([MESH.key]);return L}
  if(zone==="shaft")return[[MESH.shaft],[MESH.ladder]];
  if(zone==="garage"){const top=-3.6,k=1-.94*S.ga/1;
    const roll=mm(trans(0,top,0),mm(new Float32Array([1,0,0,0,0,k,0,0,0,0,1,0,0,0,0,1]),trans(0,-top,0)));
    return[[MESH.garage],[MESH.rollDoor,roll],[MESH.genLever,mm(trans(-4.32,-5.35,6.5),rotZ(S.gen?-1.9:-.4))],[S.gopen?MESH.btnGreen:MESH.btnRed],
      ...(S.kride?[]:kringleParts(mm(trans(4.55,-5.3,7.0),mm(rotY(-1.5708),scaleM(.33))),t))]}
  if(zone==="lab"){const pull=S.on?Math.min(1,(t-S.on)/450):0,lm=mm(trans(.8,-5.12,-1.55),rotX(-.55+pull*1.35));
    return[[MESH.lab],[MESH.lever,lm],[MESH.labDoor,trans(0,S.da*2.15,0)],...(S.on&&power("lab")<.5?[[MESH.plate]]:[]),[MESH.wallDoor,mm(trans(1.72,-5.22,-3.76),rotY(-S.wa))],...(S.wopen&&!S.hammer?[[MESH.hammer]]:[]),...(S.cover?[[MESH.shards]]:[]),
      ...(S.on&&pull>=1?[[MESH.lamp,lm]]:[]),...(power("lab")>.5?[[MESH.holo,mm(trans(-2.1,-5.0,-.9),rotY(t/2200))]]:[])]}
  if(zone==="warm")return[[MESH.good],[MESH.homeGood],...traffic(true,t)];
  return[[MESH.bad],[MESH.homeBad],...traffic(false,t)];
}
