(function(){
'use strict';
const $=s=>document.querySelector(s),W=window.ELWorld,canvas=$('#view'),stage=$('#stage');
let gl;
try{gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch{}
function fallback(message){
  $('#hud').hidden=true;canvas.hidden=true;$('#fallback').hidden=false;
  if(window.ELVisuals)window.ELVisuals.buildWorld();
  $('#fallback>div:last-child').textContent=message;
  for(let b of document.querySelectorAll('.gameControls button,#interactBtn,#startExp,#wardrobeBtn'))b.disabled=true;
}
if(!gl){fallback('WebGL is unavailable. Displaying scene artwork.');return}
function program(vs,fs){
  function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
  const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p;
}
const meshVS=`
attribute vec3 aPos;attribute vec3 aNormal;attribute vec3 aColor;attribute float aMat;
uniform mat4 uVP;uniform float uTime;uniform float uDungeon;
varying vec3 vPos;varying vec3 vNormal;varying vec3 vColor;varying float vMat;
void main(){
  vec3 p=aPos;
  if(aMat>0.5&&aMat<1.5){
    if(uDungeon>2.5){
      if(aMat>1.3){
        float wing=smoothstep(1.,5.,abs(p.x+21.));
        p.y+=sin(uTime*2.1+1.)*wing*.48+sin(uTime*.7)*.22;
        p.x+=sin(uTime*.5)*.3;
      }else{
        float wing=smoothstep(3.,12.,abs(p.x));
        p.y+=sin(uTime*1.7)*wing*1.05+sin(uTime*.8)*.08;
        p.x+=sin(uTime*.9+p.z*.45)*(1.-smoothstep(-28.,-19.,p.z))*.4;
      }
    }else if(uDungeon>1.5){
      float step=sin(uTime*2.1+p.x*.7+p.z*.45);
      p.x+=step*.13;p.z+=cos(uTime*2.1+p.x*.7+p.z*.45)*.08;
      p.y+=abs(step)*.025*min(1.,max(0.,p.y));
    }else p.x+=sin(uTime*1.3+p.x*.33+p.z*.22)*.055*max(.2,aNormal.y);
  }
  vPos=p;vNormal=aNormal;vColor=aColor;vMat=aMat;gl_Position=uVP*vec4(p,1.0);
}`;
const meshFS=`
precision highp float;
uniform vec3 uEye;uniform float uTime;uniform float uDungeon;
varying vec3 vPos;varying vec3 vNormal;varying vec3 vColor;varying float vMat;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec3 N=normalize(vNormal),V=normalize(uEye-vPos),L=normalize(vec3(-.46,.59,-.66));
  float dist=length(uEye-vPos);vec3 base=vColor;
  if(uDungeon>2.5){
    float grain=noise(vPos.xz*2.8+vPos.y*.7)*.11;
    float sun=max(dot(N,normalize(vec3(-.55,.72,-.42))),0.);
    float rim=pow(1.-max(dot(N,V),0.),3.);
    vec3 col=base*(vec3(.42,.36,.53)+grain+vec3(.92,.62,.42)*sun);
    col+=vec3(.22,.12,.30)*rim;
    if(vMat>2.5||(vMat>1.15&&vMat<1.25)||(vMat>1.36&&vMat<1.4))col=mix(col,base*1.5,.8);
    float fog=1.-exp(-pow(dist*.009,1.5));
    col=mix(col,vec3(.30,.20,.37),clamp(fog,0.,.92));
    gl_FragColor=vec4(pow(max(col,vec3(.001)),vec3(.92)),1.);return;
  }
  if(uDungeon>.5&&uDungeon<1.5){
    float grain=noise(vPos.xz*3.7+vPos.y*1.8)*.12+noise(vPos.xy*.83)*.10;
    vec3 col=base*(vec3(.33,.32,.46)+grain);
    float nearest=floor((11.-vPos.z)/16.+.5);
    for(int j=-1;j<=1;j++){
      float z=11.-(nearest+float(j))*16.;
      vec3 A=vec3(-9.,3.4,z)-vPos,B=vec3(9.,4.5,z)-vPos;
      float la=max(dot(N,normalize(A)),0.)/(1.+dot(A,A)*.033);
      float lb=max(dot(N,normalize(B)),0.)/(1.+dot(B,B)*.033);
      col+=base*(vec3(.26,1.08,1.2)*la+vec3(1.05,.39,1.4)*lb)*1.5;
    }
    vec3 core=vec3(0.,5.,-44.)-vPos;
    col+=base*vec3(.34,.9,.83)*max(dot(N,normalize(core)),0.)*2./(1.+dot(core,core)*.025);
    if(vMat>2.5)col=mix(col,base*1.32,.82);
    if(vMat>3.5){
      vec2 p=(vPos.xy-vec2(0.,6.1))/3.75;
      float r=length(p),a=atan(p.y,p.x+.0001);
      float swirl=.5+.5*sin(a*5.-r*20.+uTime*1.8);
      float filament=pow(max(0.,sin(a*9.+r*30.-uTime*2.)),10.);
      col=mix(vec3(.11,.11,.38),vec3(.33,.95,.86),swirl*.68+filament*.32)+pow(r,5.)*.35;
    }
    float fog=1.-exp(-pow(dist*.017,1.5));
    col=mix(col,vec3(.105,.081,.18),clamp(fog,0.,.94));
    gl_FragColor=vec4(pow(max(col,vec3(.001)),vec3(.9)),1.);return;
  }
  if(vMat>1.5&&vMat<2.5){
    float w=sin(vPos.x*2.8+vPos.z*1.5+uTime*1.7)*.07+sin(vPos.z*4.1-vPos.x*.7+uTime*1.3)*.05;
    N=normalize(vec3(w*.7,1.,w));float fr=pow(1.-max(dot(N,V),0.),3.);
    base=mix(vec3(.18,.52,.51),vec3(.57,.76,.76),fr)+w*.32;
  }else if(vMat<1.5){
    float detail=noise(vPos.xz*2.7+vPos.y*.3)*.07+noise(vPos.xz*.43)*.08;
    base*=1.+(detail-.075)*(1.-smoothstep(35.,90.,dist));
  }
  float sun=max(dot(N,L),0.);
  vec3 ambient=mix(vec3(.32,.38,.39),vec3(.60,.71,.75),N.y*.5+.5);
  vec3 col=base*(ambient+vec3(.68,.55,.36)*sun);
  vec3 H=normalize(L+V);
  if(vMat>1.5&&vMat<2.5){col+=vec3(1.,.88,.62)*pow(max(dot(N,H),0.),90.)*1.3;}
  else if(vMat>2.5&&vMat<3.5){col=mix(col,base*1.4,.76);}
  else if(vMat>3.5){
    vec2 p=(vPos.xy-vec2(0.,7.4))/3.12;float r=length(p),a=atan(p.y,p.x+.0001);
    float swirl=sin(a*5.-r*21.+uTime*1.4)*.5+.5;
    float thin=pow(max(0.,sin(a*9.+r*32.-uTime*2.)),12.);
    col=mix(vec3(.07,.34,.40),vec3(.40,1.,.78),swirl*.72+thin*.28);
    col+=vec3(.37,.79,.70)*pow(r,5.)+vec3(.35,.54,.46)*exp(-r*9.);
  }
  if(uDungeon>1.5&&vMat>1.1&&vMat<1.4)col=mix(col,base*1.4,.75);
  float fog=1.-exp(-pow(dist*.0062,1.55));
  col=mix(col,vec3(.63,.77,.77),clamp(fog,0.,.94));
  gl_FragColor=vec4(pow(max(col,vec3(.001)),vec3(.94)),1.);
}`;
const skyVS=`
attribute vec2 aQuad;varying vec2 vUV;
void main(){vUV=aQuad;gl_Position=vec4(aQuad,1.,1.);}`;
const skyFS=`
precision highp float;varying vec2 vUV;
uniform vec3 uF;uniform vec3 uR;uniform vec3 uU;uniform float uAspect;uniform float uTan;uniform float uTime;uniform float uDungeon;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(12.1,7.8);a*=.5;}return v;}
void main(){
 if(uDungeon>2.5){
   vec3 d=normalize(uF+vUV.x*uR*uTan*uAspect+vUV.y*uU*uTan);
   float h=clamp(d.y*.9+.26,0.,1.);
   vec3 col=mix(vec3(.59,.31,.38),vec3(.14,.12,.29),pow(h,.7));
   vec3 sun=normalize(vec3(-.35,.24,-.91));float s=max(dot(d,sun),0.);
   col+=vec3(1.,.57,.29)*(pow(s,16.)*.25+pow(s,90.)*.4);
   col=mix(col,vec3(1.,.77,.53),smoothstep(.9983,.9986,s));
   float cloud=fbm(d.xz/(max(d.y,0.)+.32)*3.+vec2(uTime*.008,0.));
   col=mix(col,vec3(.38,.24,.42),smoothstep(.52,.78,cloud)*.44);
   gl_FragColor=vec4(col,1.);return;
 }
 if(uDungeon>.5&&uDungeon<1.5){
   float mist=fbm(vUV*3.+vec2(uTime*.012,0.));
   gl_FragColor=vec4(mix(vec3(.055,.043,.10),vec3(.16,.11,.24),mist),1.);return;
 }
 vec3 d=normalize(uF+uR*vUV.x*uTan*uAspect+uU*vUV.y*uTan);
 float h=max(d.y,0.);vec3 col=mix(vec3(.63,.77,.77),vec3(.17,.42,.62),pow(h,.55));
 vec3 sun=normalize(vec3(-.46,.59,-.66));float s=max(dot(d,sun),0.);
 col+=vec3(1.,.72,.39)*(pow(s,18.)*.24+pow(s,160.)*.5);
 col=mix(col,vec3(1.,.94,.75),smoothstep(.99945,.9997,s));
 vec3 moon=normalize(vec3(.38,.48,-.82));float m=dot(d,moon);
 float disk=smoothstep(.9957,.9960,m);
 vec3 mc=mix(vec3(.50,.72,.77),vec3(.87,.91,.81),clamp((m-.9957)*210.,0.,1.));
 col=mix(col,mc,disk*.9);
 if(d.y>.035){
  vec2 p=d.xz/(d.y+.15)*2.3+vec2(uTime*.009,0.);
  float cloud=fbm(p*1.1);float alpha=smoothstep(.54,.73,cloud)*smoothstep(.035,.22,d.y);
  col=mix(col,vec3(.86,.89,.83),alpha*.65);
 }
 gl_FragColor=vec4(col,1.);
}`;
let meshP,skyP;
try{meshP=program(meshVS,meshFS);skyP=program(skyVS,skyFS)}catch(e){console.error(e);fallback('The 3D scene could not be initialized. Displaying scene artwork.');return}
const meshLoc={};for(let k of ['aPos','aNormal','aColor','aMat'])meshLoc[k]=gl.getAttribLocation(meshP,k);
for(let k of ['uVP','uEye','uTime','uDungeon'])meshLoc[k]=gl.getUniformLocation(meshP,k);
const skyLoc={};for(let k of ['uF','uR','uU','uAspect','uTan','uTime','uDungeon'])skyLoc[k]=gl.getUniformLocation(skyP,k);
const skyQuad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,skyQuad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const quadLoc=gl.getAttribLocation(skyP,'aQuad'),staticBuf=gl.createBuffer(),avatarBuf=gl.createBuffer();
let staticCount=0;
function ensureWorld(){
  if(staticCount)return true;
  try{
    const terrain=W.makeWorld();staticCount=terrain.length/10;
    gl.bindBuffer(gl.ARRAY_BUFFER,staticBuf);gl.bufferData(gl.ARRAY_BUFFER,terrain,gl.STATIC_DRAW);return true;
  }catch(e){console.error(e);fallback('The 3D scene could not be built on this device.');return false}
}
if(!window.ELDungeon&&!ensureWorld())return;
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.63,.77,.77,1);
function sub(a,b){return a.map((v,i)=>v-b[i])}
function norm(a){let d=Math.hypot(...a)||1;return a.map(v=>v/d)}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function look(eye,target){
  const f=norm(sub(target,eye)),r=norm(cross(f,[0,1,0])),u=cross(r,f);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const v=[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,eye),-dot(u,eye),dot(f,eye),1];
  return {f,r,u,v};
}
function multiply(a,b){
  let o=new Float32Array(16);
  for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];
  return o;
}
function perspective(aspect){
  const f=1/Math.tan(57*Math.PI/360),near=.15,far=360;
  return [f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
}
function drawMesh(buf,count){
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  for(const [k,size,offset] of [['aPos',3,0],['aNormal',3,12],['aColor',3,24],['aMat',1,36]]){
    const loc=meshLoc[k];gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,40,offset);
  }
  gl.drawArrays(gl.TRIANGLES,0,count);
  for(const k of ['aPos','aNormal','aColor','aMat'])gl.disableVertexAttribArray(meshLoc[k]);
}
const keys=new Set(),collected=new Set();
const E=window.ELExpedition;
let expedition=E.read(),bonded=new Set(expedition.bonds),outfit=expedition.outfit??0,burstLeft=0,chosen=outfit;
for(const i of expedition.crystals)collected.add(i);
let mode='tour',tourTime=0,sceneTime=0,last=0,paused=false,hud=true,quality='high';
let dungeonActive=!!window.ELDungeon,dungeonTime=window.ELBoss?96:window.ELCity?48:0,dungeonChapter=-1,dungeonPlaying=true;
let dungeonBuf=null,dungeonAnim=null,dungeonCount=0,dungeonAnimCount=0,dungeonTick=-1,shownChapter=-1;
let cityBuf=null,cityAnim=null,cityCount=0,cityAnimCount=0,cityTick=-1;
let bossBuf=null,bossDragon=null,bossAnim=null,bossCount=0,bossDragonCount=0,bossAnimCount=0,bossTick=-1;
const cityCrowds=new Map();let cityCrowd=null;
const cinemaShots=[...(window.ELDungeon?.shots||[]),...(window.ELCity?.shots||[]),...(window.ELBoss?.shots||[])];
function setDungeon(active){
  if(dungeonActive&&!active){camEye=null;camTarget=null}
  dungeonActive=active&&!!window.ELDungeon;
  stage.classList.toggle('dungeonMode',dungeonActive);
  $('#dungeonHUD').hidden=!dungeonActive;
  if(!dungeonActive)$('#bossStatus').hidden=true;
  $('#dungeonToggle').textContent=dungeonActive?'Return to exploration':'✦ 3D cinematic';
}
function updateDungeonLabel(chapter){
  if(chapter===shownChapter)return;shownChapter=chapter;
  $('#dungeonName').textContent=cinemaShots[chapter].name;
  document.querySelectorAll('[data-chapter]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.chapter)===chapter)));
}
$('#dungeonToggle').onclick=()=>setDungeon(!dungeonActive);
$('#dungeonPause').onclick=()=>{
  dungeonPlaying=!dungeonPlaying;$('#dungeonPause').textContent=dungeonPlaying?'Ⅱ':'▶';
  $('#dungeonPause').setAttribute('aria-label',dungeonPlaying?'Pause cinematic':'Resume cinematic');
};
document.querySelectorAll('[data-chapter]').forEach(b=>b.onclick=()=>{
  dungeonChapter=Number(b.dataset.chapter);dungeonTime=dungeonChapter*16;dungeonPlaying=true;
  $('#dungeonPause').textContent='Ⅱ';$('#dungeonPause').setAttribute('aria-label','Pause cinematic');
  updateDungeonLabel(dungeonChapter);
});
let player=[0,74],yaw=0,camYaw=0,pitch=.31,distance=9.5,moving=0,energy=1,camEye=null,camTarget=null;
let noticeTimer,near=-1,crystals=collected.size,recording=null,recordTimer=null,guideClock=0;
function syncExp(){
  expedition=E.save({outfit:expedition.outfit,crystals:[...collected],bonds:[...bonded]});
  const s=E.summary(expedition);
  $('#rewardValue').textContent=s.reward+' ÉT';
  $('#crystalCount').textContent='Crystals · '+crystals;
  document.querySelectorAll('[data-step]').forEach(el=>el.classList.toggle('done',s.steps[Number(el.dataset.step)]));
  $('#expStatus').textContent=s.complete?'Expedition complete · 50 ÉT bonus.':'Complete all three steps to unlock the 50 ÉT bonus.';
  $('#questText').textContent=s.complete?'Expedition complete · '+s.reward+' ÉT':crystals+' crystal(s) · '+bonded.size+' bond(s)';
}
function burst(){burstLeft=.85}
function guide(){
  const s=E.summary(expedition);
  if(s.complete)return;
  if(expedition.outfit===null){$('#questText').textContent='Choose a cloak in Wardrobe.';return}
  const type=crystals===0?'crystal':'creature',used=type==='crystal'?collected:bonded;
  let best=null,dist=Infinity;
  W.targets.forEach((t,i)=>{
    if(t.type!==type||used.has(i))return;
    const d=Math.hypot(t.x-player[0],t.z-player[1]);if(d<dist){dist=d;best=t}
  });
  if(best)$('#questText').textContent=(type==='crystal'?'Crystal':best.name)+' · '+Math.round(dist)+' m';
}
function wardrobe(){
  chosen=outfit;document.querySelectorAll('[data-outfit]').forEach(b=>{
    b.classList.toggle('selected',Number(b.dataset.outfit)===chosen);b.setAttribute('aria-pressed',String(Number(b.dataset.outfit)===chosen));
  });
  const d=$('#wardrobeDialog');if(d.showModal)d.showModal();else d.setAttribute('open','');
}
function closeWardrobe(){const d=$('#wardrobeDialog');if(d.close)d.close();else d.removeAttribute('open')}
document.querySelectorAll('[data-outfit]').forEach(b=>b.onclick=()=>{
  chosen=Number(b.dataset.outfit);document.querySelectorAll('[data-outfit]').forEach(x=>{
    x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));
  });
});
$('#wardrobeBtn').onclick=wardrobe;$('#wardrobeClose').onclick=closeWardrobe;
$('#equipBtn').onclick=()=>{
  outfit=chosen;expedition.outfit=chosen;syncExp();burst();closeWardrobe();note('Appearance equipped');
};
$('#startExp').onclick=()=>{manual();canvas.scrollIntoView({behavior:'smooth',block:'center'});canvas.focus({preventScroll:true})};
syncExp();
if(new URLSearchParams(location.search).get('acao')==='vestuario')wardrobe();
function note(s){
  const el=$('#sceneNotice');el.textContent=s;el.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.hidden=true,2600);
}
function angleMix(a,b,t){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t}
function setMode(m){
  mode=m;paused=m==='paused';
  $('#modeText').textContent=m==='tour'?'Cinematic tour':m==='manual'?'Free exploration':'Tour paused';
  $('#controlBtn').textContent=m==='manual'?'Return to tour':'Take control';
  $('#tourBtn').textContent=m==='tour'?'Ⅱ Pause tour':'▶ Resume tour';
}
function manual(){
  if(dungeonActive)setDungeon(false);
  if(mode!=='manual'){camYaw=yaw;setMode('manual');note('Manual control · WASD or arrow keys')}
}
function reset(){
  tourTime=0;sceneTime=0;player=[0,74];yaw=0;camYaw=0;pitch=.31;distance=9.5;camEye=null;camTarget=null;
  energy=1;keys.clear();syncExp();setMode('tour');note('Tour restarted · progress preserved');
}
function interact(){
  if(near<0){note('Approach a creature, crystal, market, or portal.');return}
  const t=W.targets[near];
  if(t.type==='crystal'){
    if(collected.has(near)){note('Crystal already collected.');return}
    collected.add(near);crystals++;syncExp();burst();note('✧ Crystal collected · +10 ÉT');
  }else if(t.type==='creature'){
    if(bonded.has(near)){note(t.name+' is already your companion.');return}
    bonded.add(near);syncExp();burst();note('✧ Bonded with '+t.name+' · +25 ÉT');
  }else if(t.type==='portal'){note('Celestial portal · Aether Convergence')}
  else{note('Aurora Market · Artifact Square')}
}
$('#controlBtn').onclick=()=>{if(dungeonActive){setDungeon(false);manual()}else if(mode==='manual'){setMode('tour');note('Cinematic tour')}else manual();canvas.focus()};
$('#tourBtn').onclick=()=>{if(dungeonActive)setDungeon(false);setMode(mode==='tour'?'paused':'tour');canvas.focus()};
$('#resetBtn').onclick=reset;
$('#hudBtn').onclick=()=>{hud=!hud;$('#hud').hidden=!hud;$('#hudBtn').textContent=hud?'HUD':'Show HUD'};
$('#quality').onchange=e=>{quality=e.target.value};
$('#fullBtn').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(stage.requestFullscreen)await stage.requestFullscreen();else note('Fullscreen is unavailable in this browser.')}
  catch{note('Fullscreen is unavailable in this browser.')}
};
document.addEventListener('fullscreenchange',()=>$('#fullBtn').textContent=document.fullscreenElement?'Exit fullscreen':'⛶ Fullscreen');
function stopRecord(){if(recording&&recording.state!=='inactive')recording.stop();clearTimeout(recordTimer)}
$('#recordBtn').onclick=()=>{
  if(recording&&recording.state!=='inactive'){stopRecord();return}
  if(!canvas.captureStream||typeof MediaRecorder==='undefined'){note('WebM recording is unavailable in this browser.');return}
  const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  if(!mime){note('This browser does not support WebM recording.');return}
  let stream;
  try{
    stream=canvas.captureStream(30);recording=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000});
    const chunks=[];recording.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    recording.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop());
      if(chunks.length){
        const blob=new Blob(chunks,{type:'video/webm'}),href=URL.createObjectURL(blob),a=document.createElement('a');
        a.href=href;a.download='eternal-lands-aurora.webm';a.click();setTimeout(()=>URL.revokeObjectURL(href),15000);
      }
      recording=null;$('#recordBtn').textContent='● Record WebM';
    };
    recording.start();$('#recordBtn').textContent='■ Stop recording';note('Recording 3D scene · 30 s maximum');recordTimer=setTimeout(stopRecord,30000);
  }catch{if(stream)stream.getTracks().forEach(t=>t.stop());recording=null;note('Recording could not be started.')}
};
const movement=['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright','shift'];
document.addEventListener('keydown',e=>{
  if(document.querySelector('#rewardDemo')?.open)return;
  if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(document.activeElement?.tagName))return;
  const k=e.key.toLowerCase();
  if(movement.includes(k)){
    e.preventDefault();if(k!=='shift')manual();keys.add(k);
  }else if(k==='e'&&!e.repeat){e.preventDefault();interact()}
  else if(['1','2','3'].includes(k)&&!e.repeat){
    const t=W.targets[4],d=Math.round(Math.hypot(t.x-player[0],t.z-player[1]));
    note(k==='1'?'Minimap · north at the top':k==='2'?'Collection · '+crystals+' of 4 crystals':'Celestial portal · '+d+' m');
  }
  else if(k===' '&&!e.repeat){e.preventDefault();setMode(mode==='paused'?'tour':'paused')}
});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys.clear());
let dragging=null;
canvas.addEventListener('pointerdown',e=>{
  if(dungeonActive)return;
  canvas.focus();if(e.pointerType==='mouse'||e.pointerType==='pen'){manual();dragging=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
});
canvas.addEventListener('pointermove',e=>{
  if(!dragging||e.pointerId!==dragging[0])return;
  camYaw-=(e.clientX-dragging[1])*.005;pitch=Math.max(.08,Math.min(.95,pitch+(e.clientY-dragging[2])*.004));
  dragging=[e.pointerId,e.clientX,e.clientY];
});
for(let t of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(t,()=>dragging=null);
canvas.addEventListener('wheel',e=>{if(mode==='manual'){e.preventDefault();distance=Math.max(5,Math.min(17,distance+e.deltaY*.01))}},{passive:false});
document.querySelectorAll('[data-key]').forEach(b=>{
  const k=b.dataset.key;
  b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(k==='e')interact();else{manual();keys.add(k)}});
  for(let type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,()=>keys.delete(k));
});
const map=$('#minimap'),mc=map.getContext('2d'),mapBase=document.createElement('canvas');
mapBase.width=mapBase.height=160;
const bc=mapBase.getContext('2d'),mapX=x=>(x+55)/110*160,mapZ=z=>(z+80)/165*160;
for(let y=0;y<160;y+=2)for(let x=0;x<160;x+=2){
  let wx=x/160*110-55,wz=y/160*165-80,h=W.height(wx,wz);
  bc.fillStyle=h<-.5?'#427e85':h>10?'#697c65':h>4?'#658458':'#53794f';bc.fillRect(x,y,2,2);
}
bc.strokeStyle='#b5a97d';bc.lineWidth=2;bc.beginPath();
for(let z=-53;z<80;z+=1){let x=mapX(W.pathX(z)),y=mapZ(z);if(z===-53)bc.moveTo(x,y);else bc.lineTo(x,y)}bc.stroke();
bc.fillStyle='#c8ae75';bc.fillRect(mapX(-13),mapZ(-66),26/110*160,17/165*160);
function drawMap(){
  mc.clearRect(0,0,160,160);mc.drawImage(mapBase,0,0);
  for(let i=0;i<W.targets.length;i++){
    const t=W.targets[i];mc.fillStyle=t.type==='crystal'?(collected.has(i)?'#829391':'#80f3e4'):t.type==='creature'?(bonded.has(i)?'#83ebd4':'#c6a0ff'):'#f3d68d';
    mc.beginPath();mc.arc(mapX(t.x),mapZ(t.z),2.6,0,Math.PI*2);mc.fill();
  }
  mc.save();mc.translate(mapX(player[0]),mapZ(player[1]));mc.rotate(-yaw);
  mc.fillStyle='#fff0b8';mc.strokeStyle='#233344';mc.lineWidth=1.5;mc.beginPath();mc.moveTo(0,-8);mc.lineTo(5,5);mc.lineTo(0,2);mc.lineTo(-5,5);mc.closePath();mc.fill();mc.stroke();mc.restore();
}
function lerp(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t)}
function smooth(a,b,x){let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function update(dt){
  let old=player.slice();if(mode!=='paused')sceneTime+=dt;
  if(mode==='tour'){
    tourTime=(tourTime+dt)%65;let t=tourTime/65,p=W.route(t),q=W.route(t+.0005);
    player=p;let desired=Math.atan2(-(q[0]-p[0]),-(q[1]-p[1]));yaw=angleMix(yaw,desired,Math.min(1,dt*4));camYaw=yaw;
  }else if(mode==='manual'){
    let f=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);
    let s=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
    let len=Math.hypot(f,s)||1;f/=len;s/=len;
    let sprint=keys.has('shift')&&energy>.04&&(f||s),speed=sprint?6.2:3.4;
    energy=Math.max(0,Math.min(1,energy+(sprint?-.22:.15)*dt));
    let dx=-Math.sin(camYaw)*f+Math.cos(camYaw)*s,dz=-Math.cos(camYaw)*f-Math.sin(camYaw)*s;
    if(f||s){
      let nx=player[0]+dx*speed*dt,nz=player[1]+dz*speed*dt;
      if(W.canMove(nx,player[1],player[0],player[1]))player[0]=nx;
      if(W.canMove(player[0],nz,player[0],player[1]))player[1]=nz;
      yaw=angleMix(yaw,Math.atan2(-dx,-dz),Math.min(1,dt*10))}
  }
  moving=mode==='paused'?0:Math.min(1,Math.hypot(player[0]-old[0],player[1]-old[1])/Math.max(dt,.001)/3);
  guideClock+=dt;if(guideClock>.3){guideClock=0;guide()}
  $('#energy').style.width=(energy*100)+'%';
  near=-1;let best=3.5;
  W.targets.forEach((t,i)=>{let d=Math.hypot(t.x-player[0],t.z-player[1]);if(d<best){best=d;near=i}});
  $('#interaction').hidden=near<0;
  if(near>=0){const t=W.targets[near];$('#interactionText').textContent=t.type==='crystal'?'Collect crystal':t.type==='creature'?'Form bond · '+t.name:t.type==='portal'?'Examine portal':'Visit market'}
  let [x,z]=player,y=W.walkHeight(x,z)+.07,cy=mode==='tour'?yaw:camYaw;
  if(mode==='paused'&&camEye)return y;
  let eye=[x+Math.sin(cy)*distance,y+1.5+Math.sin(pitch)*distance,z+Math.cos(cy)*distance];
  let target=[x-Math.sin(cy)*2.4,y+1.45,z-Math.cos(cy)*2.4];
  if(mode==='tour'&&tourTime<8){
    let u=Math.max(0,Math.min(1,tourTime/8));u=u*u*(3-2*u);
    eye=lerp([x+16,y+17,z+24],eye,u);target=lerp([x-2,y+3,z-27],target,u);
  }
  if(mode==='tour'){
    // Wide establishing shot at the observatory, then a side view of the market.
    let city=smooth(16,21,tourTime)*(1-smooth(29,34,tourTime));
    eye=lerp(eye,[x+13*Math.cos(tourTime*.13),y+15,z+18],city*.88);
    target=lerp(target,[0,10,-55],city*.8);
    let market=smooth(37,41,tourTime)*(1-smooth(47,52,tourTime));
    eye=lerp(eye,[x+11,y+10,z+12],market*.8);
    target=lerp(target,[x-2,y+2,z-5],market*.8);
    let end=smooth(60,65,tourTime);
    eye=lerp(eye,[x+16,y+17,z+24],end);target=lerp(target,[x-2,y+3,z-27],end);
  }
  eye[1]=Math.max(eye[1],W.height(eye[0],eye[2])+1.3);
  const t=1-Math.exp(-dt*8);
  camEye=camEye?lerp(camEye,eye,t):eye;camTarget=camTarget?lerp(camTarget,target,t):target;
  return y;
}
function render(now){
  const dt=last?Math.min(.05,Math.max(.001,(now-last)/1000)):.016;last=now;
  let y=0,cam,cityScene=false,bossScene=false;
  if(dungeonActive){
    if(dungeonPlaying)dungeonTime=(dungeonTime+dt)%(cinemaShots.length*16);
    const chapter=Math.floor(dungeonTime/16),local=(dungeonTime%16)/16;
    bossScene=chapter>=6&&!!window.ELBoss;
    $('#bossStatus').hidden=!bossScene;
    if(bossScene){
      const health=Math.round(chapter===6?100:chapter===7?100-local*42:58-local*45);
      $('#bossHealthFill').style.width=health+'%';$('#bossHealthText').textContent=health+'%';
    }
    cityScene=chapter>=3&&chapter<6&&!!window.ELCity;
    if(!cityScene&&!bossScene&&!dungeonBuf){
      try{
        const mesh=window.ELDungeon.build();dungeonCount=mesh.length/10;
        dungeonBuf=gl.createBuffer();dungeonAnim=gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,dungeonBuf);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
      }catch(e){console.error(e);setDungeon(false)}
    }
    if(cityScene&&!cityBuf){
      try{
        const mesh=window.ELCity.build();cityCount=mesh.length/10;
        cityBuf=gl.createBuffer();cityAnim=gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,cityBuf);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
      }catch(e){console.error(e);setDungeon(false)}
    }
    if(bossScene&&!bossBuf){
      try{
        const arena=window.ELBoss.build(),dragon=window.ELBoss.dragonMesh();
        bossCount=arena.length/10;bossDragonCount=dragon.length/10;
        bossBuf=gl.createBuffer();bossDragon=gl.createBuffer();bossAnim=gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,bossBuf);gl.bufferData(gl.ARRAY_BUFFER,arena,gl.STATIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,bossDragon);gl.bufferData(gl.ARRAY_BUFFER,dragon,gl.STATIC_DRAW);
      }catch(e){console.error(e);setDungeon(false)}
    }
    if(cityScene&&dungeonActive){
      const close=chapter===5;
      if(!cityCrowds.has(close)){
        const mesh=window.ELCity.crowd(close),buf=gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
        cityCrowds.set(close,{buf,count:mesh.length/10});
      }
      cityCrowd=cityCrowds.get(close);
    }
    if(dungeonActive){
      sceneTime=dungeonTime;
      const shot=bossScene?window.ELBoss.camera(chapter-6,local):cityScene?window.ELCity.camera(chapter-3,local):window.ELDungeon.camera(chapter,local);
      updateDungeonLabel(chapter);camEye=shot.eye;camTarget=shot.target;cam=look(camEye,camTarget);
      const tick=Math.floor(dungeonTime*12);
      if(bossScene&&tick!==bossTick){
        const mesh=window.ELBoss.actors(tick/12,chapter-6,local);bossAnimCount=mesh.length/10;
        gl.bindBuffer(gl.ARRAY_BUFFER,bossAnim);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.DYNAMIC_DRAW);bossTick=tick;
      }else if(cityScene&&tick!==cityTick){
        const mesh=window.ELCity.actors(tick/12,chapter-3,local);cityAnimCount=mesh.length/10;
        gl.bindBuffer(gl.ARRAY_BUFFER,cityAnim);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.DYNAMIC_DRAW);cityTick=tick;
      }else if(!cityScene&&!bossScene&&tick!==dungeonTick){
        const mesh=window.ELDungeon.creatures(tick/12);dungeonAnimCount=mesh.length/10;
        gl.bindBuffer(gl.ARRAY_BUFFER,dungeonAnim);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.DYNAMIC_DRAW);dungeonTick=tick;
      }
    }
  }
  if(!dungeonActive){if(!ensureWorld())return;y=update(dt);cam=look(camEye,camTarget)}
  const ratio=quality==='low'?Math.min(devicePixelRatio||1,1)*.72:Math.min(devicePixelRatio||1,1.6);
  const w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const aspect=w/h;
  gl.disable(gl.DEPTH_TEST);gl.useProgram(skyP);gl.bindBuffer(gl.ARRAY_BUFFER,skyQuad);
  gl.enableVertexAttribArray(quadLoc);gl.vertexAttribPointer(quadLoc,2,gl.FLOAT,false,0,0);
  gl.uniform3fv(skyLoc.uF,cam.f);gl.uniform3fv(skyLoc.uR,cam.r);gl.uniform3fv(skyLoc.uU,cam.u);
  gl.uniform1f(skyLoc.uDungeon,dungeonActive?(bossScene?3:cityScene?2:1):0);
  gl.uniform1f(skyLoc.uAspect,aspect);gl.uniform1f(skyLoc.uTan,Math.tan(57*Math.PI/360));gl.uniform1f(skyLoc.uTime,sceneTime);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disableVertexAttribArray(quadLoc);
  gl.enable(gl.DEPTH_TEST);gl.useProgram(meshP);
  gl.uniformMatrix4fv(meshLoc.uVP,false,multiply(perspective(aspect),cam.v));gl.uniform3fv(meshLoc.uEye,camEye);gl.uniform1f(meshLoc.uTime,sceneTime);
  gl.uniform1f(meshLoc.uDungeon,dungeonActive?(bossScene?3:cityScene?2:1):0);
  if(dungeonActive&&bossScene){drawMesh(bossBuf,bossCount);drawMesh(bossDragon,bossDragonCount);drawMesh(bossAnim,bossAnimCount)}
  else if(dungeonActive&&cityScene){drawMesh(cityBuf,cityCount);drawMesh(cityCrowd.buf,cityCrowd.count);drawMesh(cityAnim,cityAnimCount)}
  else if(dungeonActive){drawMesh(dungeonBuf,dungeonCount);drawMesh(dungeonAnim,dungeonAnimCount)}
  else{
    drawMesh(staticBuf,staticCount);
    burstLeft=Math.max(0,burstLeft-dt);
    const av=W.avatar(player[0],y,player[1],yaw,sceneTime,moving,outfit,bonded,burstLeft/.85);
    gl.bindBuffer(gl.ARRAY_BUFFER,avatarBuf);gl.bufferData(gl.ARRAY_BUFFER,av,gl.DYNAMIC_DRAW);drawMesh(avatarBuf,av.length/10);
    drawMap();
  }
  requestAnimationFrame(render);
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback('3D rendering was interrupted. Reload the page to try again.')});
setMode('tour');setDungeon(dungeonActive);requestAnimationFrame(render);
})();
