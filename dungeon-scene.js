(function(){
'use strict';
const Mesh=window.ELWorld.Mesh,TAU=Math.PI*2;
function rand(n){const v=Math.sin(n*127.1+19.3)*43758.5453;return v-Math.floor(v)}
function rock(g,x,y,z,rx,ry,rz,c,seed,mat=0){
  const rings=[];
  for(let j=0;j<4;j++){
    const h=[-.85,-.35,.4,.83][j],r=[.48,1,.9,.42][j],row=[];
    for(let i=0;i<7;i++){
      const a=TAU*(i/7+j*.055),k=r*(.8+rand(seed+j*31+i)*.34);
      row.push([x+Math.cos(a)*rx*k,y+h*ry,z+Math.sin(a)*rz*k]);
    }rings.push(row);
  }
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    const n=(i+1)%7;g.tri(rings[j][i],rings[j+1][n],rings[j][n],c,mat);
    g.tri(rings[j][i],rings[j+1][i],rings[j+1][n],c,mat);
  }
  for(let i=0;i<7;i++)g.tri(rings[3][i],rings[3][(i+1)%7],[x,y+ry,z],c,mat);
}
function crystal(g,x,y,z,h,r,c,seed){
  g.frame(x,y,z,rand(seed)*TAU,()=>{
    g.cyl(0,0,0,r*.7,r,h*.65,c,3,5);
    g.cyl(0,h*.65,0,r,0,h*.35,c,3,5);
    g.cyl(0,.02,0,r*1.35,r*1.35,.06,'#41405a',0,8);
  });
}
function arch(g,z){
  const stone='#443950',trim='#78617a',gold='#b88b59';
  for(const s of [-1,1]){
    g.box(s*9,.35,z,3.3,.7,3.1,stone);
    g.box(s*9,.8,z,2.7,.22,2.7,gold);
    for(let j=0;j<7;j++){
      g.box(s*9,1.45+j*1.12,z,2.1-(j%2)*.15,1.07,2.1, j%3?stone:trim);
      g.box(s*7.91,1.45+j*1.12,z,.08,.76,.85,'#67546b');
    }
    g.box(s*9,8.7,z,2.9,.48,2.8,trim);
    g.box(s*9,9.02,z,3.1,.17,2.9,gold);
  }
  for(let i=0;i<13;i++){
    const a=Math.PI*i/13+.009,b=Math.PI*(i+1)/13-.009;
    const p=(t,r,zz)=>[Math.cos(t)*r,8.9+Math.sin(t)*r*.77,zz];
    const A=p(a,8.0,z-1),B=p(b,8,z-1),C=p(b,10,z-1),D=p(a,10,z-1);
    const E=p(a,8,z+1),F=p(b,8,z+1),H=p(b,10,z+1),I=p(a,10,z+1);
    g.quad(A,B,C,D,i%3?stone:trim);g.quad(E,I,H,F,i%3?stone:trim);
    g.quad(A,E,F,B,trim);g.quad(D,C,H,I,stone);
    g.quad(p(a,8.15,z+1.025),p(b,8.15,z+1.025),p(b,8.36,z+1.025),p(a,8.36,z+1.025),gold,3);
  }
}
function build(){
  const g=new Mesh(),slate=['#302d43','#39334a','#423950','#343145'];
  g.box(0,-.55,-32,32,1,112,'#211e30');
  // Individually cut stone paving and gilded inlays.
  for(let j=0;j<47;j++)for(let i=0;i<12;i++){
    const x=(i-5.5)*2.35,z=20-j*2.35;
    g.box(x,-.015+rand(i*131+j)*.018,z,2.29,.11,2.29,slate[Math.floor(rand(i*73+j*17)*4)]);
    if(i===2||i===9)g.box(x,.065,z,.045,.025,2.2,'#95734e',3);
    if((i===4||i===7)&&j%3===0){
      g.frame(x,.07,z,Math.PI/4,()=>g.box(0,0,0,.24,.03,.24,'#947253',3));
    }
  }
  for(const z of [11,-5,-21,-37,-53,-69])arch(g,z);
  for(const z of [11,-5,-21,-37,-53,-69])for(const s of [-1,1]){
    const x=s*7.55;
    g.cyl(x,3.0,z+.9,.08,.08,1.5,'#a48563',0,7);
    g.cyl(x,4.2,z+.9,.46,.29,.19,'#b6915d',0,8);
    g.sphere(x,4.65,z+.9,.28,.46,.28,s<0?'#72e6df':'#da8cf5',3,7,4);
    g.cyl(x,5.04,z+.9,.38,.12,.18,'#b6915d',0,8);
  }
  // Broken cavern faces, overhead strata and mineral seams.
  for(let side of [-1,1])for(let j=0;j<27;j++){
    const z=23-j*4.2;
    for(let k=0;k<4;k++){
      const n=j*41+k*13+(side+1)*100;
      rock(g,side*(14+rand(n)*3),2+k*5,z,3.2+rand(n+3)*3.2,4.5+rand(n+5)*3,4.2,
        ['#29283b','#353047','#40364a'][Math.floor(rand(n+1)*3)],n);
    }
    if(j%2===0){
      const x=side*(11.5+rand(j)*1.5),c=side<0?'#4dc6d3':'#b36bea';
      for(let k=0;k<4;k++)crystal(g,x+(rand(j+k)-.5)*1.6,.05,z+(rand(j*3+k)-.5)*2,1.1+rand(j*9+k)*2,.24+rand(k+j)*.22,c,j+k);
    }
  }
  for(let j=0;j<18;j++){
    const z=20-j*6;
    rock(g,(rand(j)*2-1)*7,22+rand(j+4)*2,z,8,5,6,'#28243a',j+900);
    for(let k=0;k<3;k++){
      const x=(rand(j*8+k)*2-1)*10,h=1+rand(j+k+4)*3;
      g.cyl(x,18-h,z+k*.7,0,.45,h,'#4c3b58',0,5);
    }
  }
  // Pools and concentric carved platforms.
  for(const z of [-12,-44,-76]){
    g.cyl(0,.07,z,5.4,5.4,.16,'#51425a',0,32);
    g.cyl(0,.24,z,4.8,4.8,.05,'#273e54',0,32);
    for(let i=0;i<32;i++){
      const a=TAU*i/32;
      g.frame(Math.cos(a)*5.1,.27,z+Math.sin(a)*5.1,-a,()=>g.box(0,0,0,.18,.04,.18,'#dfaa70',3));
    }
  }
  // The distant gate and suspended crystal crown.
  g.ring(0,6.1,-78,5.1,.34,'#94724d',0,48);
  g.ring(0,6.1,-78,4.65,.11,'#6ce5db',3,48);
  g.ring(0,6.1,-78.1,3.8,.07,'#b082ff',3,48);
  for(let i=0;i<64;i++){
    const a=TAU*i/64,b=TAU*(i+1)/64;
    g.tri([0,6.1,-78.2],[Math.cos(a)*3.75,6.1+Math.sin(a)*3.75,-78.2],
      [Math.cos(b)*3.75,6.1+Math.sin(b)*3.75,-78.2],'#69dcd9',4,[0,0,1]);
  }
  for(let i=0;i<12;i++)rock(g,(i-5.5)*3.5,7,-84,4,12,5,'#332940',2100+i);
  for(let i=0;i<20;i++){
    const a=TAU*i/20;
    rock(g,Math.cos(a)*5.55,6.1+Math.sin(a)*5.55,-78,.36,.53,.42,'#76617b',i+1700);
  }
  for(let s of [-1,1]){
    g.box(s*6,3,-78,2.2,6,3,'#493a53');
    crystal(g,s*6,6,-78,3.3,.7,'#b284fb',s+90);
  }
  for(let i=0;i<55;i++){
    const x=(rand(i+500)*2-1)*12,z=18-rand(i+700)*94;
    if(Math.abs(x)<7)continue;
    crystal(g,x,.06,z,.35+rand(i+4)*1.5,.12+rand(i)*.25,i%2?'#79ded9':'#b888f2',i);
  }
  return new Float32Array(g.data);
}
function creatures(t){
  const g=new Mesh(),bob=Math.sin(t*.8)*.26;
  // A luminous, floating colony with articulated tendrils.
  g.frame(-5,1+Math.sin(t*1.2)*.35,-22,Math.sin(t*.4)*.2,()=>{
    g.sphere(0,2.4,0,1.65,1.05,1.65,'#7866c7',0,12,7,true);
    g.cyl(0,2.27,0,1.66,1.62,.15,'#81eee0',3,16);
    g.sphere(0,2.5,0,.65,.95,.65,'#bb91fa',3,9,5);
    for(let i=0;i<9;i++){
      const a=TAU*i/9,x=Math.cos(a)*1.12,z=Math.sin(a)*1.12;
      for(let j=0;j<5;j++){
        const y=2.22-j*.37,xx=x+Math.sin(t*1.9+i+j*.5)*j*.07;
        g.sphere(xx,y,z,.13-j*.017,.27,.13-j*.017,j===4?'#9cf3d9':'#806cbd',j===4?3:0,5,3);
      }
    }
  });
  // The immense stone guardian.
  g.frame(0,.32,-44,Math.sin(t*.32)*.055,()=>{
    for(const s of [-1,1]){
      rock(g,s*1.25,1.15,0,.9,1.4,1.05,'#51435c',80+s);
      rock(g,s*1.15,2.9,0,.83,1.18,.85,'#675571',90+s);
      rock(g,s*2.45,5.3+bob,0,1.16,.87,1.03,'#65536c',100+s);
      rock(g,s*2.8,4.1+bob,0,.73,1.05,.75,'#514459',110+s);
      rock(g,s*2.9,2.9+bob,0,.79,.8,.88,'#675573',120+s);
      crystal(g,s*2.5,5.8+bob,0,1.8,.35,'#a787f4',130+s);
    }
    rock(g,0,4.4+bob,0,1.6,1.7,1.0,'#53475f',140);
    g.ring(0,4.7+bob,1.01,.7,.095,'#7ef3dd',3,20);
    g.sphere(0,4.7+bob,1.02,.43,.59,.22,'#73e9db',3,8,5);
    rock(g,0,6.55+bob,0,.86,1.0,.83,'#74607c',150);
    for(const s of [-1,1])g.sphere(s*.34,6.6+bob,.68,.17,.18,.14,'#a9fff2',3,7,4);
    crystal(g,0,7.15+bob,0,1.4,.35,'#ba91ff',162);
  });
  // A serpentine, suspended creature in the inner sanctum.
  for(let i=0;i<20;i++){
    const u=i/19,x=5+Math.sin(u*5+t*.42)*2.2,y=4.5+Math.cos(u*5+t*.42)*1.5,z=-62-u*11;
    const r=.24+(1-u)*.7;
    g.sphere(x,y,z,r,r*.88,r*1.3,'#61578e',0,7,4);
    g.cyl(x,y+r*.6,z,r*.38,0,r*.8,'#aa8bf2',3,5);
    if(i===0){
      rock(g,x,y,z+.4,1.02,.76,1.13,'#74639f',200);
      for(const s of [-1,1])g.sphere(x+s*.47,y+.12,z+1.05,.16,.16,.15,'#9effe8',3,7,4);
    }
  }
  for(let i=0;i<120;i++){
    const x=(rand(i+1000)*2-1)*11+Math.sin(t*.5+i)*.3,y=rand(i+1100)*12+.3,z=21-rand(i+1200)*98;
    const r=.018+rand(i+1300)*.045,c=i%3?'#79dfd5':'#bb90fa';
    g.quad([x-r,y,z],[x,y+r*1.6,z],[x+r,y,z],[x,y-r*1.6,z],c,3,[0,0,1]);
  }
  return new Float32Array(g.data);
}
const shots=[
  {name:'Gallery of Tides',from:[6,3.7,16],to:[-4,3.2,-12],look:[0,3.8,-31]},
  {name:'Amethyst Guardian',from:[8,4.1,-25],to:[-7,5.4,-37],look:[0,4.7,-44]},
  {name:'Convergence Sanctuary',from:[8,4.2,-50],to:[-4,5.4,-66],look:[0,6,-78]}
];
function camera(chapter,progress){
  const s=shots[chapter],u=Math.max(0,Math.min(1,progress)),v=u*u*(3-2*u);
  return {eye:s.from.map((n,i)=>n+(s.to[i]-n)*v),target:s.look};
}
window.ELDungeon={build,creatures,camera,shots};
})();
