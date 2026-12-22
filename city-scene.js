(function(){
'use strict';
const Mesh=window.ELWorld.Mesh,TAU=Math.PI*2;
const stone='#a29b87',light='#d1c39b',gold='#c39b58',roof='#286b79',dark='#384858';
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function rand(n){const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)}
function shadow(g,x,z,r){
  g.cyl(x,.045,z,r,r,.012,'#777c6f',0,14);
}
function roofTile(g,x,y,z,w,d,h){
  const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],c=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2];
  const t=[x,y+h,z-d*.25],u=[x,y+h,z+d*.25];
  g.quad(a,e,u,t,roof);g.quad(b,t,u,c,'#39818b');g.tri(a,t,b,roof);g.tri(e,c,u,roof);
  g.box(x,y-.12,z,w+.22,.24,d+.22,gold);
  for(let i=1;i<5;i++){
    const f=i/5;g.box(x,y+h*f,z+d*(.5-.25*f),w*(1-f),.045,.07,'#54969b');
  }
}
function building(g,x,z,w,d,h,seed,angle=0){
  g.frame(x,0,z,angle,()=>{
    g.box(0,.28,0,w+1,.55,d+1,'#777c72');
    g.box(0,h/2+.45,0,w,h,d,stone);
    g.box(0,.78,0,w+.24,.2,d+.24,light);
    for(let floor=0;floor<Math.floor(h/2.7);floor++){
      const y=1.85+floor*2.7;
      g.box(0,y+1.25,0,w+.15,.12,d+.15,light);
      for(let j=0;j<Math.floor(w/1.8);j++){
        const xx=-w/2+.9+j*1.8;
        g.box(xx,y,d/2+.04,.92,1.45,.14,'#75674e');
        g.box(xx,y,d/2+.13,.65,1.14,.08,'#e7c985',3);
        g.box(xx,y,d/2+.19,.06,1.17,.05,gold);
      }
      for(const s of [-1,1])for(let j=0;j<Math.floor(d/2);j++){
        const zz=-d/2+1+j*2;
        g.box(s*(w/2+.05),y,zz,.12,1.36,.86,'#786d57');
        g.box(s*(w/2+.13),y,zz,.07,1.04,.61,'#c9b482',3);
      }
    }
    for(const s of [-1,1])g.box(s*(w/2-.1),h/2+.4,d/2+.12,.2,h,.2,light);
    roofTile(g,0,h+.55,0,w+.8,d+.8,2.1+rand(seed)*1.5);
    if(seed%2===0){
      g.cyl(0,h+2.7,0,.45,.3,1.2,gold,0,8);
      g.sphere(0,h+4,0,.28,.4,.28,'#81dfd7',3,8,5);
    }
  });
}
function tower(g,x,z,h){
  g.cyl(x,.05,z,3.7,3.3,.7,'#777c72',0,12);
  g.cyl(x,.75,z,2.75,2.35,h,stone,0,12);
  for(let j=1;j<=4;j++){
    const y=.75+h*j/4;
    g.cyl(x,y-.18,z,2.95-j*.09,2.95-j*.09,.19,light,0,12);
    for(let i=0;i<8;i++){
      const a=TAU*i/8,r=2.62-j*.07;
      g.frame(x,y-1.3,z,a,()=>{
        g.box(0,0,r,.72,1.1,.15,'#76684f');
        g.box(0,0,r+.09,.48,.83,.09,'#f0cc88',3);
      });
    }
  }
  const top=.75+h;
  g.cyl(x,top,z,2.9,2.9,.32,gold,0,16);
  g.sphere(x,top+.25,z,2.65,2.8,2.65,roof,0,16,8,true);
  g.cyl(x,top+2.6,z,.28,0,1.7,gold,0,8);
}
function tree(g,x,z,seed){
  g.cyl(x,0,z,.22,.14,2.2,'#755c44',0,7);
  const c=seed%2?'#568b75':'#719768';
  g.sphere(x,2.5,z,1.3,1.6,1.3,c,0,8,5);
  g.sphere(x-.6,2.35,z+.2,.85,1,1,c,0,7,4);
  g.sphere(x+.7,2.7,z-.3,.9,1,1,'#79a284',0,7,4);
}
function build(){
  const g=new Mesh(),tiles=['#a6a08d','#b1a995','#9d998a','#b7ae99'];
  g.box(0,-.35,0,72,.6,76,'#77786c');
  for(let j=0;j<34;j++)for(let i=0;i<32;i++){
    const x=(i-15.5)*1.8,z=29-j*1.8;
    g.box(x,.002,z,1.76,.07,1.76,tiles[Math.floor(rand(i*37+j*73)*4)]);
  }
  for(const x of [-8,8])for(let j=0;j<32;j++)g.box(x,.053,27-j*1.8,.08,.025,1.75,gold);
  for(let j=0;j<4;j++){
    const z=17-j*13;
    building(g,-20,z,8,9,7+rand(j+2)*5,j,-Math.PI/2);
    building(g,20,z,8,9,7+rand(j+7)*5,j+9,Math.PI/2);
    for(const x of [-11,11]){
      g.cyl(x,.05,z,1.45,1.45,.32,light,0,12);
      g.cyl(x,.37,z,1.25,1.25,.06,'#678568',0,12);
      tree(g,x,z,j);
    }
  }
  tower(g,-13,-26,15);tower(g,13,-26,17);
  building(g,0,-32,18,6,11,8);
  for(const x of [-29,29])tower(g,x,22,13);
  // Market pavilions and woven awnings.
  for(const s of [-1,1])for(let j=0;j<2;j++){
    const x=s*8.4,z=-6-j*14,c=j?'#735b9c':'#367c88';
    g.box(x,.75,z,2.4,1.3,2,'#887253');
    g.box(x,1.45,z,2.7,.16,2.2,light);
    for(const dx of [-1.2,1.2])for(const dz of [-.9,.9])g.cyl(x+dx,.1,z+dz,.07,.07,3.3,gold,0,6);
    for(let k=0;k<8;k++){
      const xx=x-1.5+k*.375,cc=k%2?c:'#d6c69e';
      g.quad([xx,3.35,z-1.25],[xx+.375,3.35,z-1.25],[xx+.375,3.8,z],[xx,3.8,z],cc);
      g.quad([xx,3.8,z],[xx+.375,3.8,z],[xx+.375,3.35,z+1.25],[xx,3.35,z+1.25],cc);
      g.box(xx+.1875,3.23,z+1.25,.36,.24,.06,cc);
    }
  }
  // Central fountain, paved basin and luminous water.
  g.cyl(0,.06,-15,5.6,5.6,.18,light,0,32);
  g.cyl(0,.24,-15,5.15,5.15,.45,stone,0,32);
  g.cyl(0,.69,-15,4.7,4.7,.06,'#57a9aa',2,32);
  g.cyl(0,.75,-15,1.35,.72,1.4,light,0,12);
  g.cyl(0,2.05,-15,1.8,1.8,.23,gold,0,20);
  g.cyl(0,2.28,-15,.7,.36,1.6,light,0,10);
  g.cyl(0,3.85,-15,.4,0,1.1,'#79e3d6',3,5);
  for(let i=0;i<24;i++){
    const a=TAU*i/24;
    g.cyl(Math.cos(a)*5.3,.72,-15+Math.sin(a)*5.3,.11,.07,.16,gold,0,6);
  }
  // Pavilion columns frame the armor demonstration.
  for(const x of [-4,4])for(const z of [-6,3]){
    g.cyl(x,.06,z,.8,.65,.38,light,0,12);
    g.cyl(x,.44,z,.45,.35,5.8,stone,0,10);
    g.cyl(x,6.15,z,.65,.65,.3,gold,0,12);
  }
  for(const x of [-4,4])g.box(x,6.55,-1.5,1,.38,10,light);
  g.box(0,6.55,-6,9,.38,1,light);
  g.cyl(0,.07,-2,2.3,2.3,.1,'#888a7b',0,24);
  g.cyl(0,.17,-2,2.05,2.05,.04,gold,0,24);
  return new Float32Array(g.data);
}
const cloth=['#27677b','#76559a','#397a62','#9b6047','#45649b','#8a5078'];
const trim=['#e3b96f','#d4a9ef','#e0c887','#edbb79','#a6d9ec','#e5bdcf'];
const skin=['#d6a27f','#a87255','#e1b795','#80573f'];
function segment(g,a,b,r,s,color){
  const v=b.map((n,i)=>n-a[i]),len=Math.hypot(...v)||1,d=v.map(n=>n/len);
  let u=Math.abs(d[1])>.9?[1,0,0]:[d[2],0,-d[0]];
  const ul=Math.hypot(...u)||1;u=u.map(n=>n/ul);
  const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
  const normal=t=>u.map((n,i)=>n*Math.cos(t)+w[i]*Math.sin(t));
  const point=(p,rad,n)=>p.map((v,i)=>v+rad*n[i]);
  for(let i=0;i<7;i++){
    const n=normal(TAU*i/7),m=normal(TAU*(i+1)/7);
    g.quad(point(a,r,n),point(a,r,m),point(b,s,m),point(b,s,n),color,0,n);
  }
}
function person(g,x,y,z,yaw,t,index,armor=1,hero=false){
  const c=cloth[index%cloth.length],edge=trim[index%trim.length],s=skin[index%skin.length];
  const stride=hero?0:Math.sin(t*3+index)*.13,bob=hero?0:Math.abs(Math.sin(t*3+index))*.025;
  g.frame(x,y,z,yaw,()=>{
    g.cyl(0,0,0,.45,.45,.015,'#777a6b',0,12);
    for(const side of [-1,1]){
      const zz=side*stride;
      g.box(side*.16,.28,zz,.22,.51,.23,'#51483f');
      g.box(side*.16,.08,zz+.05,.24,.16,.39,'#51443b');
      g.cyl(side*.16,.23,zz,.105,.115,.54,c,0,7);
    }
    g.cyl(0,.75+bob,0,.32,.3,.4,c,0,10);
    g.cyl(0,1.12+bob,0,.3,.39,.37,c,0,10);
    g.cyl(0,1.04+bob,0,.325,.325,.075,edge,0,10);
    g.sphere(0,1.57+bob,0,.2,.24,.2,s,0,10,6);
    g.sphere(0,1.71+bob,-.035,.23,.17,.22,'#493c42',0,10,5);
    g.sphere(0,1.58+bob,.19,.055,.075,.05,s,0,7,4);
    for(const side of [-1,1]){
      g.sphere(side*.086,1.63+bob,.177,.027,.025,.018,'#303344',0,6,4);
      const reach=hero?Math.sin(Math.PI*clamp(armor/.82)):0;
      const shoulder=[side*.38,1.43+bob,0];
      const elbow=[side*(.47+.05*reach),1.13+bob+.09*reach,side*stride*.35+.10*reach];
      const hand=[side*(.45-.35*reach),.97+bob+.40*reach,side*stride*.5+.34*reach];
      segment(g,shoulder,elbow,.12,.09,c);
      segment(g,elbow,hand,.095,.075,c);
      g.sphere(...hand,.085,.105,.085,s,0,7,4);
    }
    g.quad([-.3,1.47,-.16],[.3,1.47,-.16],[.42,.69,-.32],[-.42,.69,-.32],c);
    g.quad([-.42,.69,-.32],[.42,.69,-.32],[.42,.65,-.32],[-.42,.65,-.32],edge);
    // Each plate travels into place during the close-up.
    const plate='#687b91',shine='#b2c4cb';
    function move(threshold){const p=ease((armor-threshold)/.23);return [p,(1-p)*1.45]}
    let [p,d]=move(0);
    if(p>0){
      g.frame(d,0,.22,0,()=>{
        g.sphere(0,1.32+bob,0,.34,.31,.15,plate,0,9,5);
        g.quad([-.29,1.48+bob,.1],[0,1.55+bob,.16],[0,1.16+bob,.17],[-.19,1.26+bob,.12],shine);
        g.quad([0,1.55+bob,.16],[.29,1.48+bob,.1],[.19,1.26+bob,.12],[0,1.16+bob,.17],plate);
        g.box(0,1.38+bob,.18,.11,.14,.045,edge,3);
      });
    }
    [p,d]=move(.19);
    if(p>0)for(const side of [-1,1])
      g.sphere(side*(.4+d),1.43+bob,0,.19,.17,.2,shine,0,8,5);
    [p,d]=move(.4);
    if(p>0)for(const side of [-1,1]){
      g.cyl(side*(.4+d),1.01+bob,.01,.115,.12,.25,plate,0,8);
      g.cyl(side*(.4+d),1.02+bob,.01,.12,.12,.04,edge,0,8);
    }
    [p,d]=move(.59);
    if(p>0)for(const side of [-1,1]){
      g.cyl(side*.16,.22,side*stride+d,.12,.13,.48,plate,0,8);
      g.cyl(side*.16,.65,side*stride+d,.135,.135,.05,edge,0,8);
    }
    [p,d]=move(.77);
    if(p>0){
      g.sphere(0,1.76+d,0,.25,.22,.25,plate,0,10,6);
      g.box(0,1.69+d,.20,.35,.1,.12,'#39495a');
      g.box(0,1.72+d,.267,.28,.025,.03,'#87e5de',3);
      g.box(0,1.79+d,.18,.36,.045,.14,edge);
    }
    if(hero&&armor<1&&armor>0){
      const r=.55+Math.sin(t*3)*.06;
      g.cyl(0,.05,0,r,r,.018,'#74e8d7',3,24);
      for(let i=0;i<14;i++){
        const a=TAU*i/14+t*1.7,yy=.3+((i/14+t*.23)%1)*1.8;
        g.sphere(Math.cos(a)*r,yy,Math.sin(a)*r,.027,.05,.027,'#9ff6dc',3,5,3);
      }
    }
  });
}
function turtle(g,x,z,t){
  g.frame(x,.1,z,Math.sin(t*.28)*.08,()=>{
    g.sphere(0,1.2,0,2.25,1.35,2.7,'#557c74',0,13,7,true);
    g.cyl(0,1.1,0,2.15,2.15,.2,gold,0,18);
    for(let i=0;i<7;i++){
      const a=TAU*i/7;
      g.sphere(Math.cos(a)*1.32,1.85,Math.sin(a)*1.6,.66,.48,.78,'#75a59a',0,6,4);
    }
    g.cyl(0,2.2,0,.35,0,1.2,'#75d9d2',3,5);
    for(const s of [-1,1])for(const zz of [-1.5,1.5]){
      const y=Math.sin(t*1.5+s+zz)*.07;
      g.sphere(s*1.65,.55+y,zz,.56,.58,.68,'#597b6c',0,8,5);
    }
    g.sphere(0,1.05,2.55,.68,.58,.83,'#719584',0,10,6);
    for(const s of [-1,1])g.sphere(s*.43,1.25,3.05,.12,.13,.12,'#b6f5dc',3,7,4);
  });
}
function stag(g,x,z,t){
  g.frame(x,.08,z,Math.sin(t*.22)*.12-.4,()=>{
    const bob=Math.sin(t*1.1)*.045,c='#819e9d';
    g.cyl(0,0,0,1.8,1.8,.015,'#777a6b',0,16);
    for(const s of [-1,1])for(const zz of [-.9,.9]){
      const y=Math.sin(t*1.4+s+zz)*.04;
      g.cyl(s*.55,.13+y,zz,.13,.19,1.33,c,0,7);
      g.sphere(s*.55,.13+y,zz+.06,.19,.13,.27,'#586975',0,7,4);
    }
    g.sphere(0,1.7+bob,0,.79,.9,1.55,c,0,10,6);
    g.cyl(0,1.8+bob,1.0,.45,.32,1.02,c,0,8);
    g.sphere(0,2.88+bob,1.28,.43,.48,.64,'#92b3a7',0,9,5);
    g.sphere(0,2.74+bob,1.76,.3,.25,.39,'#c4c2a4',0,8,5);
    for(const s of [-1,1]){
      g.sphere(s*.29,2.98+bob,1.63,.07,.09,.07,'#b5f8e8',3,6,4);
      g.cyl(s*.29,3.13+bob,1.16,.075,.045,.8,gold,0,6);
      g.cyl(s*.38,3.75+bob,1.16,.06,0,.51,'#8fe6da',3,5);
      g.cyl(s*.44,3.46+bob,1.16,.065,0,.39,'#b6e4d3',3,5);
      g.sphere(s*.43,3.04+bob,1.12,.24,.13,.13,c,0,7,4);
    }
    for(let i=0;i<5;i++)g.cyl(0,2.35+bob,-1.05+i*.45,.13,0,.34,'#91e1cf',3,5);
  });
}
function crowd(close=false){
  const g=new Mesh();
  for(let i=0;i<15;i++){
    const a=TAU*i/15,r=6+(i%4)*1.65;
    const x=Math.cos(a)*r+Math.sin(i)*.8,z=-11+Math.sin(a)*r+Math.cos(i)*.65;
    if(close&&Math.hypot(x,z+2)<7)continue;
    person(g,x,.07,z,a,0,i,1);
  }
  turtle(g,-4,4,0);stag(g,8,-5,0);
  // The vertex shader animates the crowd without rebuilding its geometry.
  for(let i=9;i<g.data.length;i+=10)g.data[i]=g.data[i]>=2.5?1.2:1;
  return new Float32Array(g.data);
}
function actors(t,chapter,progress){
  const g=new Mesh();
  // Small floating creatures above the fountain.
  for(let i=0;i<5;i++){
    const x=Math.cos(t*.55+i*1.25)*3,z=-15+Math.sin(t*.55+i*1.25)*3,y=3.7+Math.sin(t*1.5+i)*.4;
    g.sphere(x,y,z,.25,.32,.25,i%2?'#d39af2':'#80dfd5',3,7,4);
    g.cyl(x,y-.5,z,.04,0,.3,'#9eeadd',3,5);
  }
  const armor=chapter===2?clamp(progress/.85):1;
  person(g,0,.22,-2,0,t,0,armor,true);
  return new Float32Array(g.data);
}
const shots=[
  {name:'Aurora Square',from:[9,6,17],to:[-8,4.8,10],look:[0,3,-12]},
  {name:'City creatures',from:[7,3.3,12],to:[-8,3.1,8],look:[-3,1.7,3]},
  {name:'Armor equipment',from:[1.8,1.7,1.1],to:[-1.5,1.55,.6],look:[0,1.15,-2]}
];
function camera(chapter,progress){
  const s=shots[chapter],v=ease(progress);
  return {eye:s.from.map((n,i)=>n+(s.to[i]-n)*v),target:s.look};
}
window.ELCity={build,crowd,actors,camera,shots};
})();
