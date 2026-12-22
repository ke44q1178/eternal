(function(){
'use strict';
const Mesh=window.ELWorld.Mesh,TAU=Math.PI*2;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function rand(n){const x=Math.sin(n*127.1+17.3)*43758.5453;return x-Math.floor(x)}
function tube(g,a,b,r,s,c,m=0,n=7){
  const d=b.map((v,i)=>v-a[i]),len=Math.hypot(...d)||1,v=d.map(x=>x/len);
  let u=Math.abs(v[1])>.9?[1,0,0]:[v[2],0,-v[0]];
  const ul=Math.hypot(...u)||1;u=u.map(x=>x/ul);
  const w=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];
  const normal=t=>u.map((x,i)=>x*Math.cos(t)+w[i]*Math.sin(t));
  const pt=(p,r,n)=>p.map((x,i)=>x+r*n[i]);
  for(let i=0;i<n;i++){
    const p=normal(TAU*i/n),q=normal(TAU*(i+1)/n);
    g.quad(pt(a,r,p),pt(a,r,q),pt(b,s,q),pt(b,s,p),c,m,p);
  }
}
function peak(g,x,y,z,h,r,c,seed){
  const base=[];
  for(let i=0;i<7;i++){
    const a=TAU*i/7,k=r*(.75+rand(seed+i)*.5);
    base.push([x+Math.cos(a)*k,y,z+Math.sin(a)*k]);
  }
  const top=[x+(rand(seed+9)-.5)*r,y+h,z+(rand(seed+7)-.5)*r];
  for(let i=0;i<7;i++)g.tri(base[i],top,base[(i+1)%7],c);
}
function build(){
  const g=new Mesh(),slate=['#484056','#51465e','#5c4d65','#443d53'];
  g.cyl(0,-1.1,0,34,34,1.1,'#353245',0,64);
  for(let ring=0;ring<12;ring++){
    const r0=ring*2.7+.05,r1=(ring+1)*2.7;
    for(let i=0;i<64;i++){
      const a=TAU*(i+(ring%2)*.5)/64+.0009,b=TAU*(i+1+(ring%2)*.5)/64-.0009;
      const p=(r,t)=>[Math.cos(t)*r,.018,Math.sin(t)*r];
      g.quad(p(r0,a),p(r0,b),p(r1,b),p(r1,a),slate[Math.floor(rand(ring*81+i)*4)],0,[0,1,0]);
    }
  }
  for(const r of [8.1,21.6,29.7,32.5]){
    for(let i=0;i<96;i++){
      const a=TAU*i/96,b=TAU*(i+1)/96,p=(rr,t)=>[Math.cos(t)*rr,.04,Math.sin(t)*rr];
      g.quad(p(r,a),p(r,b),p(r+.08,b),p(r+.08,a),'#c69b61',3,[0,1,0]);
    }
  }
  for(let i=0;i<48;i++){
    const a=TAU*i/48,x=Math.cos(a)*22.2,z=Math.sin(a)*22.2;
    g.frame(x,.05,z,-a,()=>g.box(0,0,0,.34,.035,.34,'#c69b61',3));
  }
  for(let i=0;i<18;i++){
    const a=TAU*i/18,x=Math.cos(a)*31,z=Math.sin(a)*31;
    if(z>21&&Math.abs(x)<12)continue;
    const h=4+rand(i+8)*5;
    g.cyl(x,.04,z,1.5,1.4,.5,'#746477',0,8);
    g.cyl(x,.54,z,.88,.68,h,'#605168',0,8);
    g.cyl(x,h+.5,z,.99,.98,.25,'#b48b58',0,8);
    peak(g,x,h+.75,z,1.1,.65,'#805f99',i);
  }
  // Distant floating rock formations and crystalline mountains.
  for(let i=0;i<42;i++){
    const a=TAU*i/42,r=48+rand(i)*15,x=Math.cos(a)*r,z=Math.sin(a)*r;
    peak(g,x,-8,z,15+rand(i+3)*24,5+rand(i+9)*8,i%2?'#504663':'#5c4d70',i);
  }
  for(let i=0;i<8;i++){
    const a=TAU*i/8,x=Math.cos(a)*38,z=Math.sin(a)*38,y=4+rand(i+6)*9;
    peak(g,x,y,z,3+rand(i)*4,1.4,'#715688',i+90);
    g.cyl(x,y-1.3,z,0,1.2,1.3,'#55465e',0,7);
  }
  return new Float32Array(g.data);
}
function dragon(g,t){
  const sway=Math.sin(t*.8)*.42,wing=Math.sin(t*1.7)*.24;
  g.frame(0,0,-15,0,()=>{
    // Feet, body, overlapping scales and a long articulated tail.
    for(const s of [-1,1])for(const z of [-2,2]){
      tube(g,[s*2.0,4.1,z],[s*3.1,2.1,z+.6],.92,.57,'#553653');
      tube(g,[s*3.1,2.1,z+.6],[s*3.2,.62,z+.85],.56,.42,'#63405d');
      g.sphere(s*3.2,.56,z+1.05,.68,.38,1.0,'#68435f',0,8,5);
      for(let k=-1;k<=1;k++)g.sphere(s*3.2+k*.3,.47,z+1.77,.18,.2,.38,'#ad90a0',0,6,4);
    }
    g.sphere(0,4.35,0,2.75,2.25,4.2,'#65405d',0,13,8);
    g.sphere(0,3.5,.5,1.95,1.65,3.5,'#a0727f',0,11,6);
    for(let i=0;i<20;i++){
      const u=i/19,x=Math.sin(t*.75+u*4)*u*2.8,y=3.4-u*2.4,z=-3.4-u*10.5,r=1.2*(1-u)+.13;
      g.sphere(x,y,z,r,r*.75,r*1.12,'#65405d',0,7,4);
      if(i%2===0)g.cyl(x,y+r*.54,z,r*.25,0,r*.68,'#b482a5',0,5);
    }
    for(let j=0;j<7;j++){
      const z=-3+j*1.02,y=6.1+Math.sin(j/6*Math.PI)*.7;
      g.cyl(0,y,z,.38,0,1.0,'#bd89af',0,5);
      for(const s of [-1,1])g.sphere(s*1.8,5.25,z,.62,.32,.7,'#79506e',0,6,4);
    }
    // Neck and expressive head face the approaching explorer.
    for(let i=0;i<5;i++){
      const f=i/4,x=sway*f,y=4.8+f*2.15,z=2.7+f*2.5,r=1.25-f*.35;
      g.sphere(x,y,z,r,r*1.05,r*1.14,'#714766',0,9,5);
    }
    g.frame(sway,6.95,5.5,Math.sin(t*.45)*.08,()=>{
      g.sphere(0,0,0,1.2,.92,1.35,'#815574',0,10,6);
      g.sphere(0,-.31,1.05,.86,.48,1.18,'#a27686',0,9,5);
      g.sphere(0,-.63,1.02,.74,.23,1.05,'#775669',0,8,5);
      for(const s of [-1,1]){
        g.sphere(s*.75,.19,.72,.29,.27,.26,'#ffd48d',3,8,5);
        g.sphere(s*.78,.19,.92,.085,.16,.08,'#30223c',0,6,4);
        tube(g,[s*.64,.54,-.45],[s*1.1,1.16,-1.05],.29,.17,'#bb92a7');
        tube(g,[s*1.1,1.16,-1.05],[s*1.32,1.55,-1.75],.17,.015,'#d1acb5');
        g.sphere(s*.39,.03,1.91,.13,.09,.14,'#50384c',0,6,4);
      }
    });
    // Broad, articulated wings with ribbed membranes.
    for(const s of [-1,1]){
      const p0=[s*1.65,5.7,-.7],p1=[s*5.3,8.4+wing*2,-1.6],p2=[s*9.7,9.3+wing*4,-3.8],p3=[s*13.4,7.5+wing*5,-6.8];
      const ends=[[s*3.1,4.8,-4.2],[s*6.4,5.1+wing,-6.7],[s*9.4,5.8+wing*2,-8.1],[s*12.2,6.6+wing*4,-8.5],p3];
      for(const [a,b,r,q] of [[p0,p1,.43,.3],[p1,p2,.3,.21],[p2,p3,.21,.08]])tube(g,a,b,r,q,'#875876');
      for(let i=0;i<4;i++){
        const root=i<2?p1:p2;
        tube(g,root,ends[i],.15,.045,'#966683');
        if(i<3){
          g.tri(root,ends[i],ends[i+1],i%2?'#875779':'#744969');
          if(i===1)g.tri(p1,p2,ends[i+1],'#81516f');
        }
      }
      g.tri(p0,p1,ends[0],'#805273');
    }
  });
}
function hero(g,t,chapter,p){
  let travel=chapter===0?ease(p)*5:chapter===1?5+ease(p)*19:24+ease(p)*2;
  const z=24-travel,run=chapter===2?0:1,cast=chapter===1?Math.pow(Math.max(0,Math.sin(p*Math.PI*3)),2):chapter===2?1:0;
  const stride=Math.sin(t*9)*.42*run,bob=Math.abs(Math.sin(t*9))*.07*run;
  g.frame(Math.sin(t*2)*.12*run,.12+bob,z,Math.PI,()=>{
    const plate='#8193aa',edge='#e5bd78',cloth='#3d6588';
    for(const s of [-1,1]){
      const zz=s*stride;
      tube(g,[s*.16,.92,0],[s*.17,.48,zz*.55],.13,.11,cloth);
      tube(g,[s*.17,.48,zz*.55],[s*.17,.15,zz],.12,.10,plate);
      g.box(s*.17,.1,zz+.06,.24,.18,.42,'#544c4b');
    }
    g.cyl(0,.84,0,.34,.3,.38,cloth,0,10);
    g.cyl(0,1.18,0,.31,.42,.36,plate,0,10);
    g.cyl(0,1.12,0,.34,.34,.09,edge,0,10);
    g.sphere(0,1.38,.22,.13,.18,.09,'#8cf3db',3,7,4);
    g.sphere(0,1.68,0,.24,.29,.24,plate,0,10,6);
    g.box(0,1.68,.20,.36,.12,.09,'#394c63');
    g.box(0,1.71,.25,.28,.028,.035,'#95f3dd',3);
    for(const s of [-1,1]){
      g.sphere(s*.41,1.44,0,.21,.16,.22,plate,0,8,5);
      const elbow=[s*.5,1.12+cast*.21,s*stride*.3+cast*.2],hand=[s*(.46-cast*.27),.98+cast*.48,-s*stride*.35+cast*.45];
      tube(g,[s*.4,1.43,0],elbow,.11,.095,cloth);
      tube(g,elbow,hand,.105,.085,plate);
      g.sphere(...hand,.085,.105,.085,'#d2a688',0,7,4);
    }
    const sway=Math.sin(t*3)*.16*run;
    g.quad([-.32,1.45,-.18],[.32,1.45,-.18],[.48+sway,.61,-.52],[-.48+sway,.61,-.52],'#6e477e');
    g.quad([-.48+sway,.61,-.52],[.48+sway,.61,-.52],[.48+sway,.65,-.52],[-.48+sway,.65,-.52],edge);
  });
  return [Math.sin(t*2)*.12,.12+bob+1.4,z-.5];
}
function actors(t,chapter,p){
  const g=new Mesh(),hand=hero(g,t,chapter,p);
  if(chapter>0){
    const cycle=(p*3)%1,charge=chapter===2?1:Math.sin(cycle*Math.PI);
    if(charge>.12){
    // Expanding luminous rings and a flowing ribbon of light.
    for(let j=0;j<3;j++){
      const u=(cycle+j/3)%1,r=.18+u*1.8;
      g.ring(hand[0],hand[1],hand[2]-u*5,r,.045*(1-u)+.008,'#8effdd',3,20);
    }
    const end=[Math.sin(t*1.2)*.4,6.1,-9.1];
    for(let i=0;i<24;i++){
      const u=i/24,xx=hand[0]+(end[0]-hand[0])*u+Math.sin(u*15+t*5)*.18,
        yy=hand[1]+(end[1]-hand[1])*u+Math.sin(u*9+t*4)*.2,zz=hand[2]+(end[2]-hand[2])*u;
      g.sphere(xx,yy,zz,.09+charge*.06,.09+charge*.06,.18,'#a3ffe2',3,5,3);
    }
    if(charge>.65){
      const burst=chapter===2?(t*.38)%1:clamp((charge-.65)/.35);
      for(let i=0;i<28;i++){
        const a=TAU*i/28,r=.3+burst*2.3;
        const x=Math.cos(a)*r,y=6.35+Math.sin(a)*r,z=-8.7+Math.sin(a*3+t)*.23;
        g.sphere(x,y,z,.07,.07,.12,i%2?'#c8a5ff':'#87ffe3',3,5,3);
      }
    }
    if(chapter===2){
      g.ring(0,5.4,-9.4,1.7+Math.sin(t*3)*.22,.12,'#c59bff',3,32);
      g.ring(0,5.4,-9.3,2.25+Math.sin(t*2)*.2,.045,'#8df5db',3,32);
    }
    }
  }
  for(let i=0;i<70;i++){
    const x=(rand(i+100)*2-1)*21,y=.4+rand(i+200)*10,z=(rand(i+300)*2-1)*26;
    g.quad([x-.025,y,z],[x,y+.09,z],[x+.025,y,z],[x,y-.09,z],'#e8a5ef',3,[0,0,1]);
  }
  return new Float32Array(g.data);
}
function dragonMesh(){
  const g=new Mesh();dragon(g,0);
  // Mark the dragon for continuous wing and tail motion in the vertex shader.
  for(let i=9;i<g.data.length;i+=10)g.data[i]=g.data[i]>=2.5?1.2:1;
  const first=g.data.length,c=Math.cos(.55),s=Math.sin(.55);
  for(let i=0;i<first;i+=10){
    const [x,y,z,nx,ny,nz,r,green,b,m]=g.data.slice(i,i+10),zz=z+15;
    g.data.push(-21+.43*(c*x+s*zz),8+.43*y,-29+.43*(-s*x+c*zz),
      c*nx+s*nz,ny,-s*nx+c*nz,r*.68,Math.min(1,green*1.15+.08),Math.min(1,b*1.25+.15),m>1.1?1.38:1.32);
  }
  return new Float32Array(g.data);
}
const shots=[
  {name:'The Convergence Dragon',from:[22,12,30],to:[13,8,17],look:[0,5,-15]},
  {name:'The explorer’s charge',from:[4,2.3,29],to:[3,2.5,7],look:[0,3.7,-13]},
  {name:'Aether convergence',from:[-12,5,9],to:[-8,4,-1],look:[0,5,-13]}
];
function camera(chapter,p){
  const s=shots[chapter],v=ease(p);
  return {eye:s.from.map((n,i)=>n+(s.to[i]-n)*v),target:s.look};
}
window.ELBoss={build,dragonMesh,actors,camera,shots};
})();
