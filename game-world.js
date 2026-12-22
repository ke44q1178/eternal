(function(){
'use strict';
const TAU=Math.PI*2,cache=new Map();
function rgb(s){if(Array.isArray(s))return s;if(!cache.has(s)){let n=parseInt(s.replace('#',''),16);cache.set(s,[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255])}return cache.get(s)}
function mix(a,b,t){a=rgb(a);b=rgb(b);return a.map((v,i)=>v+(b[i]-v)*t)}
function shade(c,k){return rgb(c).map(v=>Math.min(1,Math.max(0,v*k)))}
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
function hash(x,z){let n=Math.sin(x*127.1+z*311.7)*43758.5453;return n-Math.floor(n)}
function noise(x,z){let ix=Math.floor(x),iz=Math.floor(z),u=x-ix,v=z-iz;u=u*u*(3-2*u);v=v*v*(3-2*v);
  let a=hash(ix,iz)*(1-u)+hash(ix+1,iz)*u,b=hash(ix,iz+1)*(1-u)+hash(ix+1,iz+1)*u;return a*(1-v)+b*v}
function fbm(x,z){return noise(x,z)*.57+noise(x*2.07+19,z*2.07)*.28+noise(x*4.17,z*4.17+31)*.15}
function riverX(z){return -36+5*Math.sin(z*.046)+3*Math.sin(z*.083)}
function pathX(z){return 3*Math.sin((z+25)*.045)}
function height(x,z){
  let h=1.05+1.4*Math.sin(x*.043+z*.023)+2.2*fbm(x*.038,z*.038);
  h+=smooth(46,130,Math.abs(x))*(13+33*fbm(x*.035+5,z*.032));
  h+=smooth(92,165,-z)*(14+29*fbm(x*.045,z*.03));
  h+=smooth(95,145,z)*(5+12*fbm(x*.03,z*.03));
  let d=Math.hypot(x,z+45),flat=1-smooth(22,40,d);h=h*(1-flat)+1.8*flat;
  let river=1-smooth(3.2,8,Math.abs(x-riverX(z)));return h*(1-river)+(-1.4)*river;
}
function norm(a){let d=Math.hypot(...a)||1;return a.map(v=>v/d)}
function cross(a,b,c){return norm([(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])])}
class Mesh{
  constructor(){this.data=[];this.f={x:0,y:0,z:0,a:0}}
  frame(x,y,z,a,fn){
    const f=this.f,c=Math.cos(f.a),s=Math.sin(f.a);
    this.f={x:f.x+c*x+s*z,y:f.y+y,z:f.z-s*x+c*z,a:f.a+a};fn();this.f=f;
  }
  vertex(p,n,c,m){let f=this.f,cs=Math.cos(f.a),sn=Math.sin(f.a);c=rgb(c);
    this.data.push(f.x+cs*p[0]+sn*p[2],f.y+p[1],f.z-sn*p[0]+cs*p[2],
      cs*n[0]+sn*n[2],n[1],-sn*n[0]+cs*n[2],c[0],c[1],c[2],m);
  }
  tri(a,b,c,col,m=0,na,nb,nc){let n=na||cross(a,b,c);this.vertex(a,n,col,m);this.vertex(b,nb||n,col,m);this.vertex(c,nc||n,col,m)}
  quad(a,b,c,d,col,m=0,n){this.tri(a,b,c,col,m,n,n,n);this.tri(a,c,d,col,m,n,n,n)}
  box(x,y,z,w,h,d,col,m=0){
    let X=w/2,Y=h/2,Z=d/2;
    let p=[[x-X,y-Y,z-Z],[x+X,y-Y,z-Z],[x+X,y+Y,z-Z],[x-X,y+Y,z-Z],
      [x-X,y-Y,z+Z],[x+X,y-Y,z+Z],[x+X,y+Y,z+Z],[x-X,y+Y,z+Z]];
    for(let [a,b,c,d,n] of [[0,1,2,3,[0,0,-1]],[5,4,7,6,[0,0,1]],[4,0,3,7,[-1,0,0]],[1,5,6,2,[1,0,0]],[3,2,6,7,[0,1,0]],[4,5,1,0,[0,-1,0]]])
      this.quad(p[a],p[b],p[c],p[d],col,m,n);
  }
  cyl(x,y,z,rb,rt,h,col,m=0,seg=10,phase=0){
    for(let i=0;i<seg;i++){
      let a=TAU*i/seg+phase,b=TAU*(i+1)/seg+phase,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      let p=[x+rb*ca,y,z+rb*sa],q=[x+rb*cb,y,z+rb*sb],r=[x+rt*cb,y+h,z+rt*sb],t=[x+rt*ca,y+h,z+rt*sa];
      let n1=norm([ca,(rb-rt)/h,sa]),n2=norm([cb,(rb-rt)/h,sb]);
      this.tri(p,q,r,col,m,n1,n2,n2);this.tri(p,r,t,col,m,n1,n2,n1);
      if(rt>0)this.tri([x,y+h,z],t,r,col,m,[0,1,0],[0,1,0],[0,1,0]);
    }
  }
  sphere(x,y,z,rx,ry,rz,col,m=0,seg=9,rings=6,half=false){
    const point=(a,b)=>[x+rx*Math.cos(a)*Math.cos(b),y+ry*Math.sin(b),z+rz*Math.sin(a)*Math.cos(b)];
    const normal=(a,b)=>norm([Math.cos(a)*Math.cos(b)/rx,Math.sin(b)/ry,Math.sin(a)*Math.cos(b)/rz]);
    let low=half?0:-Math.PI/2,span=half?Math.PI/2:Math.PI;
    for(let j=0;j<rings;j++)for(let i=0;i<seg;i++){
      let a=TAU*i/seg,b=TAU*(i+1)/seg,u=low+span*j/rings,v=low+span*(j+1)/rings;
      let p=point(a,u),q=point(b,u),r=point(b,v),t=point(a,v),n=normal(a,u),o=normal(b,u),s=normal(b,v),w=normal(a,v);
      this.tri(p,q,r,col,m,n,o,s);this.tri(p,r,t,col,m,n,s,w);
    }
  }
  ring(x,y,z,r,t,col,m=0,seg=32){
    for(let i=0;i<seg;i++)for(let j=0;j<6;j++){
      const point=(a,b)=>[x+(r+t*Math.cos(b))*Math.cos(a),y+(r+t*Math.cos(b))*Math.sin(a),z+t*Math.sin(b)];
      const normal=(a,b)=>[Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)];
      let a=TAU*i/seg,b=TAU*(i+1)/seg,u=TAU*j/6,v=TAU*(j+1)/6;
      this.tri(point(a,u),point(b,u),point(b,v),col,m,normal(a,u),normal(b,u),normal(b,v));
      this.tri(point(a,u),point(b,v),point(a,v),col,m,normal(a,u),normal(b,v),normal(a,v));
    }
  }
}
let seed=9261;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function groundDisc(g,x,z,r,col){
  let y=height(x,z)+.045;
  for(let i=0;i<12;i++){
    let a=TAU*i/12,b=TAU*(i+1)/12,xa=x+Math.cos(a)*r,za=z+Math.sin(a)*r*.72,xb=x+Math.cos(b)*r,zb=z+Math.sin(b)*r*.72;
    g.tri([x,y,z],[xa,height(xa,za)+.055,za],[xb,height(xb,zb)+.055,zb],col,0,[0,1,0],[0,1,0],[0,1,0]);
  }
}
function terrainColor(x,z,y){
  let nse=fbm(x*.11+7,z*.11),big=fbm(x*.035,z*.035);
  let col=mix('#315e50','#80934e',clamp(big*.85+nse*.3));
  col=mix(col,'#687779',smooth(13,33,y)*.85);
  col=mix(col,'#9a9e89',smooth(30,48,y)*.75);
  return shade(mix(col,'#827c61',(1-smooth(4,8,Math.abs(x-riverX(z))))*.82),.86+nse*.23);
}
function castShadow(g,x,z,h,r){
  // Soft baked contact and sun shadows follow the terrain surface.
  let cx=x+h*.27,cz=z+h*.38;
  function point(a,t){
    let xx=cx+Math.cos(a)*(r+h*.12)*t,zz=cz+Math.sin(a)*(r+h*.3)*t;
    let yy=height(xx,zz),color=shade(terrainColor(xx,zz,yy),.56+.44*smooth(.15,1,t));
    return {p:[xx,yy+.13,zz],c:color};
  }
  const n=[0,1,0];
  function tri(a,b,c){g.vertex(a.p,n,a.c,0);g.vertex(b.p,n,b.c,0);g.vertex(c.p,n,c.c,0)}
  for(let j=0;j<3;j++)for(let i=0;i<16;i++){
    let a=TAU*i/16,b=TAU*(i+1)/16,t=j/3,u=(j+1)/3;
    let p=point(a,t),q=point(b,t),r1=point(b,u),s=point(a,u);tri(p,q,r1);tri(p,r1,s);
  }
}
function roof(g,x,y,z,w,d,h,c){
  let a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],q=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2],
    t=[x,y+h,z-d*.27],u=[x,y+h,z+d*.27];
  g.quad(a,e,u,t,shade(c,.87));g.quad(b,t,u,q,c);g.tri(a,t,b,shade(c,.8));g.tri(e,q,u,c);
  g.box(x,y-.08,z,w+.15,.2,d+.15,'#ad9366');
  // Fine horizontal roof courses.
  for(let j=1;j<5;j++){
    let s=j/5,ww=w*(1-s),yy=y+h*s+.025,dd=d*(1-.46*s);
    g.box(x,yy,z-dd/2,ww,.035,.055,shade(c,1.23));
    g.box(x,yy,z+dd/2,ww,.035,.055,shade(c,1.23));
  }
}
function house(g,x,z,a=0){
  g.frame(x,height(x,z),z,a,()=>{
    const stone='#a9a58b',trim='#d1bc8c',roofC='#286778';
    g.box(0,.22,0,6.8,.44,6.2,'#777f73');g.box(0,2.2,0,6.2,4,5.6,stone);
    g.box(0,3.9,0,6.45,.19,5.9,trim);roof(g,0,4.2,0,7.1,6.6,2.7,roofC);
    g.box(0,1.4,2.84,1.2,2.7,.13,'#594c39');
    for(let xx of [-2.15,2.15]){
      g.box(xx,2.2,2.84,1.05,1.55,.12,'#796a4f');g.box(xx,2.2,2.92,.75,1.23,.12,'#ffd48b',3);
      g.box(xx,2.2,3,.07,1.3,.1,'#927d5a');g.box(xx,2.17,3,.82,.06,.1,'#927d5a');
    }
    for(let zz of [-1.5,1.5]){
      g.box(3.13,2.15,zz,.1,1.35,1.05,'#807252');g.box(3.2,2.15,zz,.1,1.05,.72,'#f2c77c',3);
    }
    for(let xx of [-3,3])g.box(xx,2,2.84,.18,3.9,.17,trim);
    g.box(-1.7,5.7,-1.4,.65,1.7,.7,'#847d6a');g.box(-1.7,6.5,-1.4,.85,.18,.9,trim);
  });
}
function dome(g,x,y,z,r){
  g.cyl(x,y-.2,z,r*1.04,r*1.04,.35,'#d3b276',0,24);
  g.sphere(x,y,z,r,r*.88,r,'#368594',0,24,9,true);
  for(let i=0;i<12;i++){
    let a=TAU*i/12;
    for(let j=0;j<8;j++){
      let b=j*Math.PI/16,c=(j+1)*Math.PI/16;
      let p=[x+(r+.025)*Math.cos(b)*Math.cos(a),y+r*.88*Math.sin(b)+.02,z+(r+.025)*Math.cos(b)*Math.sin(a)];
      let q=[x+(r+.025)*Math.cos(c)*Math.cos(a),y+r*.88*Math.sin(c)+.02,z+(r+.025)*Math.cos(c)*Math.sin(a)];
      g.tri(p,q,[p[0]+.06,p[1],p[2]+.06],'#d8b673');
    }
  }
  g.cyl(x,y+r*.85,z,.18,.08,.8,'#f0cf8b',0,8);g.sphere(x,y+r*.85+.8,z,.22,.28,.22,'#f2d38c',3);
}
function observatory(g){
  const stone='#ada78c',trim='#d1b77e';
  g.frame(0,1.8,-61,0,()=>{
    for(let i=0;i<4;i++)g.box(0,.13+i*.23,2,27-i*1.5,.26,22-i*1.2,shade(stone,.77+i*.05));
    g.box(0,6,0,15,10,11,stone);g.box(0,10.8,0,16,.55,12,trim);
    g.cyl(0,11,0,6.3,6.3,3,stone,0,24);dome(g,0,14,0,6.5);
    // Portal and concentric engraved arch.
    g.box(0,5.3,5.65,8.5,8.8,.6,'#746b53');
    g.ring(0,5.6,6.1,3.65,.34,trim);g.ring(0,5.6,6.15,3.21,.12,'#6bd6c8',3);
    for(let i=0;i<24;i++){let a=TAU*i/24;g.sphere(Math.cos(a)*3.66,5.6+Math.sin(a)*3.66,6.4,.12,.12,.12,'#efd399',3,6,4)}
    for(let i=0;i<48;i++){
      let a=TAU*i/48,b=TAU*(i+1)/48;
      g.tri([0,5.6,6.22],[3.12*Math.cos(a),5.6+3.12*Math.sin(a),6.22],[3.12*Math.cos(b),5.6+3.12*Math.sin(b),6.22],'#6ce4d0',4,[0,0,1],[0,0,1],[0,0,1]);
    }
    for(let x of [-10.5,10.5]){
      g.cyl(x,0,0,3,3,13,stone,0,16);g.cyl(x,11.8,0,3.3,3.3,.6,trim,0,16);
      for(let j=0;j<8;j++){let a=TAU*j/8;g.frame(x+Math.sin(a)*2.92,0,Math.cos(a)*2.92,a,()=>{
        g.box(0,9.7,0,.85,2.5,.2,'#6f624b');g.box(0,9.7,.13,.54,2.05,.16,'#f4ca81',3);
      })}
      dome(g,x,13,0,3.2);
    }
    for(let x of [-6,6]){g.box(x,5.7,5.8,1.05,8.8,.9,trim);g.box(x,8.4,6.3,.5,1.4,.2,'#ffd68c',3)}
  });
}
function lamp(g,x,z){
  let y=height(x,z);g.cyl(x,y,z,.32,.24,.35,'#8e7953',0,8);g.cyl(x,y+.3,z,.10,.075,2.9,'#6b6353',0,8);
  g.box(x,y+3.18,z,.52,.12,.52,'#a58d5b');g.box(x,y+3.55,z,.34,.65,.34,'#ffcf77',3);
  g.cyl(x,y+3.86,z,.43,0,.42,'#8e754d',0,4,Math.PI/4);
}
function crystal(g,x,z,col='#65d8d2'){
  let y=height(x,z);g.cyl(x,y-.04,z,.8,.65,.21,'#697b78',0,7);
  for(let i=0;i<3;i++){
    let a=TAU*i/3,xx=x+Math.cos(a)*.3,zz=z+Math.sin(a)*.3,h=.8+i*.34;
    g.cyl(xx,y+.1,zz,.23,.2,h,col,3,5);g.cyl(xx,y+.1+h,zz,.2,0,.45,shade(col,1.1),3,5);
  }
}
const targets=[{x:4,z:44,type:'crystal'},{x:-8,z:25,type:'crystal'},{x:10,z:4,type:'crystal'},
  {x:-12,z:-12,type:'crystal'},{x:0,z:-47,type:'portal'},{x:15,z:-30,type:'market'},
  {x:3,z:58,type:'creature',name:'Aurora Fox'},{x:-6,z:30,type:'creature',name:'Mist Lumen'},
  {x:8,z:-17,type:'creature',name:'Aether Fox'}];
const obstacles=[];
function onBridge(x,z){return Math.abs(z+9)<1.85&&Math.abs(x-riverX(-9))<8.2}
function walkHeight(x,z){
  const h=height(x,z);
  if(!onBridge(x,z))return h;
  const edge=Math.abs(x-riverX(-9)),blend=1-smooth(6.7,8.2,edge);
  return Math.max(h,h*(1-blend)+2.2*blend);
}
function canMove(x,z,oldX,oldZ){
  if(x<-125||x>125||z<-140||z>110)return false;
  if(Math.abs(x-riverX(z))<4.3&&!onBridge(x,z))return false;
  if(obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+.3))return false;
  return Math.abs(walkHeight(x,z)-walkHeight(oldX,oldZ))<.18+Math.hypot(x-oldX,z-oldZ)*1.1;
}
function figure(g,x,y,z,yaw,t=0,variant=0,moving=1,outfit=0){
  g.frame(x,y,z,yaw,()=>{
    let stride=Math.sin(t*7)*.25*moving,bob=Math.abs(Math.sin(t*7))*.035*moving;
    const palettes=[['#275e75','#d4ad6c'],['#644583','#e2b6fa'],['#36735a','#e3c780']];
    let [cloth,edge]=variant?['#496a78','#bca579']:palettes[outfit%palettes.length];
    let skin='#c79571',leather='#51483e';
    for(let side of [-1,1]){
      let zz=side*stride;
      g.box(side*.19,.29,zz,.23,.53,.24,leather);
      g.box(side*.19,.09,zz-.07,.25,.18,.43,'#403b35');
      g.cyl(side*.19,.52,zz,.115,.13,.48,'#665847',0,7);
    }
    g.cyl(0,.84+bob,0,.36,.31,.42,cloth,0,10);
    g.cyl(0,1.18+bob,0,.32,.41,.39,cloth,0,10);
    g.cyl(0,1.13+bob,0,.34,.34,.09,edge,0,10);
    g.sphere(0,1.53+bob,0,.2,.23,.2,skin,0,10,7);
    g.sphere(0,1.65+bob,.045,.235,.23,.24,'#32383b',0,10,6);
    g.sphere(0,1.75+bob,.05,.23,.15,.24,'#343a3d',0,10,5);
    for(let side of [-1,1]){
      let zz=-side*stride*.75;
      g.sphere(side*.38,1.43+bob,zz,.14,.16,.15,edge,0,8,5);
      g.cyl(side*.42,1.03+bob,zz,.095,.11,.37,cloth,0,7);
      g.sphere(side*.42,.99+bob,zz,.09,.11,.09,skin,0,7,5);
    }
    // Folded cloak facing the camera, with a moving hem and woven trim.
    let sway=Math.sin(t*2.4)*.07*moving;
    let topL=[-.34,1.49+bob,.19],topR=[.34,1.49+bob,.19],mid=[0,1.47+bob,.3],
      lowL=[-.43+sway,.64+bob,.34],lowR=[.43+sway,.64+bob,.34],lowM=[sway,.59+bob,.46];
    g.quad(topL,mid,lowM,lowL,shade(cloth,1.14));g.quad(mid,topR,lowR,lowM,shade(cloth,.8));
    g.quad(lowL,lowM,[lowM[0],lowM[1]+.04,lowM[2]],[lowL[0],lowL[1]+.04,lowL[2]],edge);
    g.quad(lowM,lowR,[lowR[0],lowR[1]+.04,lowR[2]],[lowM[0],lowM[1]+.04,lowM[2]],edge);
    g.box(0,1.21+bob,.35,.37,.4,.18,'#73593e');
    g.box(0,1.38+bob,.43,.39,.13,.12,'#97754b');g.box(0,1.25+bob,.46,.07,.1,.05,edge);
    if(!variant&&outfit>0){
      g.sphere(0,1.45+bob,.44,.10,.11,.06,edge,3,8,5);
      for(let side of [-1,1])g.sphere(side*.39,1.49+bob,0,.14,.08,.16,edge,0,8,5);
    }
  });
}
function companion(g,t,index,bonded){
  const target=targets[index],colors=['#dca263','#a38adb','#75bfaa'],c=colors[(index-6)%3];
  const x=target.x+Math.sin(t*.65+index)*.55,z=target.z+Math.cos(t*.53+index)*.48;
  const y=height(x,z)+.07,turn=Math.sin(t*.43+index)*.35+index*.7;
  g.frame(x,y,z,turn,()=>{
    const bob=Math.sin(t*3+index)*.035;
    g.cyl(0,-.025,0,.52,.52,.015,'#435a40',0,12);
    g.sphere(0,.55+bob,0,.28,.3,.49,c,0,10,6);
    for(let side of [-1,1])for(let zz of [-.28,.29]){
      g.cyl(side*.18,.04,zz,.075,.09,.41,shade(c,.72),0,7);
      g.sphere(side*.18,.08,zz-.035,.085,.075,.13,shade(c,.7),0,7,4);
    }
    g.sphere(0,.77+bob,-.4,.26,.27,.28,c,0,10,6);
    g.sphere(0,.68+bob,-.62,.16,.12,.2,'#e6d3a8',0,9,5);
    for(let s of [-1,1]){
      g.cyl(s*.15,.91+bob,-.4,.11,0,.27,c,0,5);
      g.sphere(s*.15,.80+bob,-.62,.045,.045,.045,'#e8f8d1',3,7,4);
    }
    for(let j=0;j<4;j++){
      let f=j/3;
      g.sphere(Math.sin(t*2+index)*f*.12,.57+f*.35+bob,.38+f*.43,.16-f*.055,.18-f*.055,.2-f*.06,
        j===3?'#e6d3a8':c,0,8,5);
    }
    g.sphere(0,1.55+bob,0,.065,.11,.065,bonded?'#83ebd4':'#f1d389',3,7,4);
  });
}
function makeWorld(){
  seed=9261;obstacles.length=0;
  let g=new Mesh();
  const nx=132,nz=140,x0=-142,z0=-168,dx=284/nx,dz=292/nz,grid=[];
  for(let j=0;j<=nz;j++){
    let row=[];
    for(let i=0;i<=nx;i++){
      let x=x0+i*dx,z=z0+j*dz,y=height(x,z),e=.4;
      let n=norm([height(x-e,z)-height(x+e,z),2*e,height(x,z-e)-height(x,z+e)]);
      row.push({p:[x,y,z],n,c:terrainColor(x,z,y)});
    }grid.push(row);
  }
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    let a=grid[j][i],b=grid[j][i+1],c=grid[j+1][i+1],d=grid[j+1][i];
    g.tri(a.p,d.p,c.p,a.c,0,a.n,d.n,c.n);g.tri(a.p,c.p,b.p,a.c,0,a.n,c.n,b.n);
  }
  // Flowing river surface.
  for(let z=-154;z<120;z+=2){
    let a=riverX(z),b=riverX(z+2),y=-.52,w=4.5;
    g.quad([a-w,y,z],[b-w,y,z+2],[b+w,y,z+2],[a+w,y,z],'#3eaaa6',2,[0,1,0]);
  }
  // Flagstone path and inset edges.
  for(let z=-53;z<82;z+=1.12){
    let x=pathX(z);
    for(let k=-1;k<=1;k++){
      let xx=x+k*1.13+(rnd()-.5)*.07,zz=z+(k===0?.11:0),y=height(xx,zz)+.09;
      g.frame(xx,y,zz,(rnd()-.5)*.09,()=>g.box(0,0,0,1.04,.12,1.03,shade('#a09a7d',.8+rnd()*.27)));
    }
    for(let s of [-1,1]){let xx=x+s*1.9;g.box(xx,height(xx,z)+.08,z,.16,.14,1.05,'#807c62')}
  }
  for(let z=68;z>-49;z-=9){lamp(g,pathX(z)-2.7,z);lamp(g,pathX(z)+2.7,z)}
  for(let z of [-22,-36,-50])for(let x of [-20,-11,11,20]){
    if(Math.hypot(x,z+61)<17||x===11&&z===-50)continue;
    obstacles.push({x,z,r:4});castShadow(g,x,z,6,4);house(g,x,z,x<0?Math.PI/2:-Math.PI/2);
  }
  obstacles.push({x:0,z:-61,r:12});castShadow(g,0,-61,17,12);observatory(g);
  // Market pavilion and fabric awnings.
  g.frame(15,height(15,-30),-30,0,()=>{
    g.box(0,.1,0,6,.2,4,'#837d66');
    for(let x of [-2.6,2.6])for(let z of [-1.6,1.6])g.cyl(x,.15,z,.1,.08,3.3,'#765b3e',0,7);
    for(let i=0;i<8;i++){
      let x=-3+i*.75,c=i%2?'#d5b875':'#377c80';
      g.quad([x,3.8,-2],[x+.75,3.8,-2],[x+.75,3.3,2],[x,3.3,2],c);
      g.box(x+.375,3.14,2,.75,.34,.08,c);
    }
    g.box(0,1.1,0,4.8,.25,1.7,'#72573c');
    for(let i=0;i<5;i++)g.sphere(-1.7+i*.82,1.4,0,.24,.25,.24,'#78ccbc',3,7,4);
  });
  // Timber bridge crossing the river.
  let bz=-9,bx=riverX(bz),by=2.1;
  for(let i=0;i<24;i++)g.box(bx-8+i*.7,by,bz,.65,.18,3.8,shade('#8d7853',.8+rnd()*.3));
  for(let s of [-1,1]){
    for(let i=0;i<7;i++)g.box(bx-8+i*2.65,by+.55,bz+s*1.75,.16,1.4,.16,'#6b583c');
    g.box(bx,by+1.12,bz+s*1.75,16.7,.15,.16,'#9f895d');
  }
  for(let t of targets)if(t.type==='crystal')crystal(g,t.x,t.z);
  for(let i=0;i<170;i++){
    let x=(rnd()-.5)*202,z=-113+rnd()*222;
    if(Math.abs(x-pathX(z))<6||Math.abs(x-riverX(z))<9||Math.hypot(x,z+44)<35||targets.some(t=>Math.hypot(t.x-x,t.z-z)<5))continue;
    let y=height(x,z),h=4.2+rnd()*5.5,rad=h*(.22+rnd()*.08);
    obstacles.push({x,z,r:.46});
    castShadow(g,x,z,h,rad*.9);
    g.cyl(x,y-.1,z,.25,.14,h*.46,'#68553b',0,7);
    if(rnd()<.72){
      let c=rnd()<.5?'#36775c':'#477f58';
      for(let j=0;j<4;j++){
        let yy=y+h*(.23+j*.16),rr=rad*(1-j*.17);
        g.cyl(x,yy,z,rr,0,h*.39,shade(c,.87+j*.07),1,9,j*.28);
      }
    }else{
      let c=rnd()<.5?'#6b995e':'#57916b';
      g.sphere(x,y+h*.72,z,rad*1.1,h*.31,rad*1.1,c,1,9,5);
      for(let j=0;j<3;j++){let a=j*TAU/3;g.sphere(x+Math.cos(a)*rad*.65,y+h*.64,z+Math.sin(a)*rad*.65,rad*.69,h*.22,rad*.69,shade(c,.9+j*.05),1,8,4)}
    }
  }
  for(let i=0;i<2800;i++){
    let x=(rnd()-.5)*145,z=-92+rnd()*190;
    if(Math.abs(x-pathX(z))<2.4||Math.abs(x-riverX(z))<5.8||Math.hypot(x,z+47)<24)continue;
    let y=height(x,z)+.035,c=rnd()<.5?'#71934d':'#567c45',h=.16+rnd()*.38;
    for(let j=0;j<3;j++){let a=j*2.1+rnd()*.3,xx=Math.cos(a)*.11,zz=Math.sin(a)*.11;
      g.tri([x-xx,y,z-zz],[x+xx,y,z+zz],[x+xx*1.5,y+h,z+zz*1.5],c,1)}
    if(i%9===0){let c=i%2?'#d7b2df':'#e3c56f';g.sphere(x,y+h,z,.10,.10,.10,c,3,5,3)}
  }
  for(let i=0;i<150;i++){
    let x=(rnd()-.5)*150,z=-100+rnd()*196;if(Math.abs(x-pathX(z))<3)continue;
    let y=height(x,z);g.sphere(x,y+.12,z,.25+rnd()*.6,.2+rnd()*.4,.3+rnd()*.6,'#818879',0,6,3);
  }
  for(let [x,z,a] of [[-5,-27,1],[7,-35,-.6],[13,-26,2],[-7,14,1.4],[4,-44,0]]){
    figure(g,x,height(x,z)+.05,z,a,0,1,0);groundDisc(g,x,z,.75,'#555c47');
  }
  return new Float32Array(g.data);
}
function avatar(x,y,z,yaw,t,moving,outfit=0,bonded=new Set(),burst=0){
  let g=new Mesh();g.cyl(x,y-.035,z,.5,.5,.014,'#42533d',0,16);figure(g,x,y,z,yaw,t,0,moving,outfit);
  for(let i=0;i<targets.length;i++)if(targets[i].type==='creature')companion(g,t,i,bonded.has(i));
  if(burst>0&&burst<1){
    for(let i=0;i<22;i++){
      let a=TAU*i/22,r=.3+(1-burst)*1.8,xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r,yy=y+.4+(1-burst)*2+(i%3)*.1;
      g.sphere(xx,yy,zz,.035*burst,.065*burst,.035*burst,'#a6f2d7',3,5,3);
    }
  }
  // Slow, luminous motes near the route.
  for(let i=0;i<38;i++){
    let xx=Math.sin(i*13.7)*17+Math.sin(t*.6+i)*.4,zz=66-i*2.9+Math.cos(i*4.2)*3,
      yy=height(xx,zz)+1.3+(i%5)*.41+Math.sin(t*1.1+i)*.32,r=.025+(i%3)*.012;
    g.quad([xx-r,yy,zz],[xx,yy+r*1.5,zz],[xx+r,yy,zz],[xx,yy-r*1.5,zz],'#e8d38d',3,[0,0,1]);
  }
  return new Float32Array(g.data);
}
const routePoints=[[0,74],[0,48],[1,18],[0,-12],[0,-39],[9,-43],[24,-31],[27,-3],[22,27],[9,58]];
function route(t){
  let n=routePoints.length,f=((t%1)+1)%1*n,i=Math.floor(f),u=f-i;
  const at=k=>routePoints[(i+k+n)%n];
  const [p0,p1,p2,p3]=[at(-1),at(0),at(1),at(2)];
  return [0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u*u*u));
}
window.ELWorld={height,walkHeight,canMove,makeWorld,avatar,route,targets,riverX,pathX,Mesh};
})();
