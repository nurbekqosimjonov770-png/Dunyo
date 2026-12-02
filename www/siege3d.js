(()=>{
const S={on:localStorage.getItem('siege3d')!=='0'};window.S3D=S;
let TH=null,LD=null;
const load=()=>LD||(LD=import('./lib/three.module.js').then(m=>(TH=m)));
const BTN='min-width:44px;height:38px;border:0;border-radius:8px;background:#fff3;color:#fff;font-size:15px;padding:0 8px';
const MC={},GC={};
const mat=c=>MC[c]||(MC[c]=new TH.MeshLambertMaterial({color:c}));
const geo=(k,f)=>GC[k]||(GC[k]=f());
const bx=(w,h,d,c,x,y,z)=>{const m=new TH.Mesh(geo('b'+w+'_'+h+'_'+d,()=>new TH.BoxGeometry(w,h,d)),mat(c));m.position.set(x||0,y||0,z||0);return m;};
const cy=(r,h,c,x,y,z,s)=>{const m=new TH.Mesh(geo('c'+r+'_'+h+'_'+(s||8),()=>new TH.CylinderGeometry(r,r,h,s||8)),mat(c));m.position.set(x||0,y||0,z||0);return m;};
const sp=(r,c,x,y,z)=>{const m=new TH.Mesh(geo('s'+r,()=>new TH.SphereGeometry(r,8,6)),mat(c));m.position.set(x||0,y||0,z||0);return m;};
const fig=(c,s)=>{const g=new TH.Group();g.add(cy(2.2*s,8*s,c,0,4*s,0,6),sp(1.8*s,'#e0b890',0,9.6*s,0));return g;};
let BG=null,BO=null,BK=null;
function mkBar(){
 if(!BG){BG=new TH.MeshBasicMaterial({color:0x44ff44});BO=new TH.MeshBasicMaterial({color:0xffaa44});BK=new TH.MeshBasicMaterial({color:0x000000});}
 const pg=geo('pl',()=>new TH.PlaneGeometry(1,1)),g=new TH.Group(),bg=new TH.Mesh(pg,BK),fg=new TH.Mesh(pg,BG);
 bg.scale.set(14,2,1);fg.scale.set(14,1.4,1);fg.position.z=.1;g.add(bg,fg);g.userData={fg};return g;
}
function setBar(m,r){const f=m.userData.bar.userData.fg;r=Math.max(.02,Math.min(1,r));f.scale.x=14*r;f.position.x=-7*(1-r);f.material=r>.5?BG:BO;}
function mkAT(u,cA){
 const g=new TH.Group(),ud=g.userData;let hb=18;
 if(u.k==='inf'){[[-4,-4],[4,-4],[-4,4],[4,4]].forEach(p=>{const f=fig(cA,1);f.position.set(p[0],0,p[1]);g.add(f);});ud.fs=g.children.slice();}
 else if(u.k==='lad'){const l=new TH.Group();l.add(bx(1.5,44,1.5,'#8a5a2a',0,22,-7),bx(1.5,44,1.5,'#8a5a2a',0,22,7));
  for(let i=0;i<8;i++)l.add(bx(1.2,1.2,14,'#a67c4a',0,4+i*5.5,0));g.add(l);ud.l=l;
  [-9,9].forEach(z=>{const f=fig(cA,1);f.position.set(-8,0,z);g.add(f);});hb=26;}
 else if(u.k==='ram'){g.add(bx(28,3,14,'#5b3a1c',0,3,0),bx(30,2,16,'#7a4f27',0,20,0));
  [[-12,-6],[-12,6],[12,-6],[12,6]].forEach(p=>g.add(bx(2,16,2,'#5b3a1c',p[0],11,p[1])));
  const lg=cy(2.6,34,'#3b2a18',0,9,0,8);lg.rotation.z=Math.PI/2;g.add(lg);ud.lg=lg;hb=26;}
 else if(u.k==='cat'){const w1=cy(4,2,'#333',0,4,8,10),w2=cy(4,2,'#333',0,4,-8,10);w1.rotation.x=w2.rotation.x=Math.PI/2;
  g.add(bx(18,4,14,'#6b4a2b',0,4,0),w1,w2);
  const a=new TH.Group();a.position.y=9;a.add(bx(24,2.4,2.4,'#8a5a2a',-6,0,0),sp(3,'#555',6,1,0));g.add(a);ud.arm=a;hb=22;}
 else{const br=cy(2.6,18,'#222',0,8,0,8);br.rotation.z=-Math.PI/2+.15;g.add(br);
  const w1=cy(5,2,'#4a3320',0,5,6,10),w2=cy(5,2,'#4a3320',0,5,-6,10);w1.rotation.x=w2.rotation.x=Math.PI/2;g.add(w1,w2);ud.br=br;hb=16;}
 const bar=mkBar();bar.position.y=hb;g.add(bar);ud.bar=bar;
 return g;
}
function scene(OV,api){
 const C=api.C,b0=api.b,gl=document.createElement('canvas');
 gl.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 const R=new TH.WebGLRenderer({canvas:gl,antialias:false});
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
 OV.cv.after(gl);
 const win=[11,0,1].includes(((months%12)+12)%12),sky=win?'#c9d6df':'#9cc7e8';
 const sc=new TH.Scene(),cam=new TH.PerspectiveCamera(50,2,1,3000);
 sc.background=new TH.Color(sky);sc.fog=new TH.Fog(sky,800,2000);
 sc.add(new TH.AmbientLight(0xffffff,.65));
 const dl=new TH.DirectionalLight(0xfff2d8,.9);dl.position.set(250,500,350);sc.add(dl);
 const fl=(w,h,x,y,z,m)=>{const p=new TH.Mesh(new TH.PlaneGeometry(w,h),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);sc.add(p);};
 fl(1800,1100,450,0,200,mat(win?'#e4eaee':'#4a6b34'));
 fl(C.WW-C.WX,C.WH,(C.WX+C.WW)/2,.2,200,mat(win?'#cfd2c0':'#8a8760'));
 fl(C.ZN,C.WH,C.ZN/2,.3,200,new TH.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.12}));
 let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let i=0;i<46;i++){
  const x=-200+rn()*1300,z=rn()<.5?-260+rn()*230:430+rn()*230,t=new TH.Group();
  t.add(cy(2,8,'#5a3d20',0,4,0,5));
  const cn=new TH.Mesh(geo('cone',()=>new TH.ConeGeometry(10,30,7)),mat(win?'#d8e6e2':'#2f5a2a'));cn.position.y=22;t.add(cn);
  t.position.set(x,0,z);sc.add(t);
 }
 const wl=[0,1,2].map(i=>{
  const g=new TH.Group(),h=C.Y1[i]-C.Y0[i],m=new TH.MeshLambertMaterial({color:i===1?'#7a4f27':'#9a9a9a'});
  const b=new TH.Mesh(new TH.BoxGeometry(28,40,h),m),mg=new TH.Group();
  b.position.y=20;g.add(b);
  for(let k=0;k<h/12;k++)mg.add(bx(6,5,6,i===1?'#6b4423':'#8a8a8a',-8,42.5,-h/2+6+k*12));
  if(i===1)mg.add(bx(6,28,36,'#2a1a0c',-12,14,0));
  g.add(mg);g.position.set(C.WX,0,(C.Y0[i]+C.Y1[i])/2);sc.add(g);
  return{b,m,mg};
 });
 const tw=b0.TW.map(t=>{
  const g=new TH.Group(),main=cy(18,70,'#8c8c8c',0,35,0,10);
  const rf=new TH.Mesh(geo('roof',()=>new TH.ConeGeometry(22,24,10)),mat('#a33'));rf.position.y=82;
  const rb=cy(16,10,'#5a5a5a',0,5,0,8);rb.visible=false;
  const bar=mkBar();bar.position.y=100;g.add(main,rf,rb,bar);g.userData.bar=bar;
  g.position.set(t.x,0,t.y);sc.add(g);
  return{g,main,rf,rb,t};
 });
 const kp=new TH.Group();
 kp.add(bx(50,40,50,'#7d7358',0,20,0),cy(1,40,'#444',0,60,0,5),bx(14,9,.8,b0.cD,7,56,0));
 kp.position.set(C.KX,0,C.KY);sc.add(kp);
 const ring=new TH.Mesh(new TH.RingGeometry(10,13,24),new TH.MeshBasicMaterial({color:0xffffff,side:TH.DoubleSide}));
 ring.rotation.x=-Math.PI/2;sc.add(ring);
 return{R,sc,cam,gl,wl,tw,ring};
}
function syncMap(sc,M,list,mk,upd){
 const s=new Set(list);
 for(const e of list){let m=M.get(e);if(!m){m=mk(e);sc.add(m);M.set(e,m);}upd(m,e);}
 for(const [e,m] of M)if(!s.has(e)){sc.remove(m);M.delete(e);}
}
function build(OV,api,d3){
 const{R,sc,cam,gl,wl,tw,ring}=scene(OV,api),C=api.C;
 d3.gl=gl;d3.dispose=()=>{try{R.dispose();}catch(e){}};
 const AM=new Map(),DM=new Map(),PM=new Map(),v2=new TH.Vector2(),rc=new TH.Raycaster(),pl=new TH.Plane(new TH.Vector3(0,1,0),0);
 const hp=document.createElement('div');
 hp.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.65);color:#fff;padding:10px 16px;border-radius:10px;font:13px sans-serif;text-align:center;pointer-events:none;white-space:pre-line;display:none';
 OV.el.appendChild(hp);d3.help=hp;
 const VW=[[450,420,700,450,0,200],[-140,150,200,C.WX,20,200],[450,720,215,450,0,200]];let vi=0,lw=0,lh=0;
 const setV=()=>{const v=VW[vi];cam.position.set(v[0],v[1],v[2]);cam.lookAt(v[3],v[4],v[5]);};setV();
 const cb=document.createElement('button');cb.textContent='📷';cb.style.cssText=BTN;
 cb.onclick=()=>{vi=(vi+1)%3;setV();};OV.el.children[2].appendChild(cb);d3.cb=cb;
 gl.onpointerdown=e=>{
  const b=api.b;if(!b||b.done)return;
  const r=gl.getBoundingClientRect();
  v2.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
  rc.setFromCamera(v2,cam);const p=new TH.Vector3();
  if(!rc.ray.intersectPlane(pl,p))return;
  const x=p.x,y=p.z;if(x<0||y<0||x>C.WW||y>C.WH)return;
  if(x<=C.ZN)api.put(x,y);else api.aim(x,y);
 };
 d3.draw=()=>{
  const b=api.b;if(!b)return;
  const w=innerWidth,h=innerHeight;
  if(w!==lw||h!==lh){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();lw=w;lh=h;}
  const t=performance.now()/1000;
  wl.forEach((o,i)=>{
   const w2=b.WL[i],r=w2.hp/w2.m;
   if(w2.hp<=0){o.b.scale.y=.2;o.b.position.y=4;o.mg.visible=false;}
   else{o.b.scale.y=1;o.b.position.y=20;o.mg.visible=true;o.m.color.set(i===1?(r>.5?'#7a4f27':'#a0743d'):(r>.6?'#9a9a9a':r>.3?'#b09070':'#8a6a55'));}
  });
  tw.forEach(o=>{const dead=o.t.hp<=0;o.main.visible=o.rf.visible=!dead;o.rb.visible=dead;o.g.userData.bar.visible=!dead;if(!dead)setBar(o.g,o.t.hp/o.t.m);});
  syncMap(sc,AM,b.AT,u=>mkAT(u,b.cA),(m,u)=>{
   const ud=m.userData,mv=Math.hypot(u.x-(ud.px===undefined?u.x:ud.px),u.y-(ud.py===undefined?u.y:ud.py))>.01;
   ud.px=u.x;ud.py=u.y;m.position.set(u.x,0,u.y);
   if(ud.fs)ud.fs.forEach((f,i)=>{f.position.y=mv?Math.abs(Math.sin(t*9+i))*1.3:0;});
   if(ud.l){ud.l.rotation.z=u.at?-.28:-1.45;ud.l.position.y=u.at?0:6;}
   if(ud.lg)ud.lg.position.x=u.x>=C.WX-22?Math.sin(t*5)*5:0;
   if(ud.arm)ud.arm.rotation.z=Math.max(0,u.t)/4*1.4-.7;
   if(ud.br)ud.br.position.x=-Math.max(0,u.t);
   setBar(m,u.hp/u.m);
  });
  syncMap(sc,DM,b.DF,d=>{const g=fig(b.cD,d.k==='arc'?.9:1),bar=mkBar();bar.position.y=15;g.add(bar);g.userData.bar=bar;return g;},(m,d)=>{
   m.position.set(d.x,d.k==='arc'?40:0,d.y);setBar(m,d.hp/(d.k==='arc'?20:30));
  });
  syncMap(sc,PM,b.PR,p=>{
   const m=p.st?new TH.Mesh(geo('st',()=>new TH.SphereGeometry(3,8,6)),mat('#555')):bx(5,.8,.8,'#f5e6a0');
   m.userData.d0=Math.hypot(p.tx-p.x,p.ty-p.y)||1;return m;
  },(m,p)=>{
   const d=Math.hypot(p.tx-p.x,p.ty-p.y),f=Math.max(0,1-d/m.userData.d0);
   m.position.set(p.x,(p.st?6:26)+Math.sin(Math.PI*f)*(p.st?60:12),p.y);
   if(!p.st)m.rotation.y=Math.atan2(-(p.ty-p.y),p.tx-p.x);
  });
  for(const m of AM.values())m.userData.bar.quaternion.copy(cam.quaternion);
  for(const m of DM.values())m.userData.bar.quaternion.copy(cam.quaternion);
  tw.forEach(o=>o.g.userData.bar.quaternion.copy(cam.quaternion));
  ring.position.set(b.aim.x,.6,b.aim.y);
  const hv=!b.run&&b.tm===0&&!b.done;
  hp.style.display=(hv||b.done)?'block':'none';hp.style.fontSize=b.done?'20px':'13px';
  hp.textContent=b.done?b.res:"1) Pastdan qurol tanlang, chap (och) zonaga bosing\n2) O'ng tomonga bosing: manjaniq/to'p nishoni\n3) ▶ bosib jangni boshlang\n📷 kamera, 🧊 2D/3D";
  OV.info.textContent=b.done?b.res:(b.tp&&Date.now()<b.tt)?b.tp:"Zaxira "+b.P+" | "+Math.max(0,Math.round(C.LIM-b.tm))+" s | qal'a ★"+b.lv;
  R.render(sc,cam);
 };
 d3.built=true;
}
S.attach=(OV,api)=>{
 const tb=OV.el.children[1],bt=document.createElement('button');
 bt.textContent='🧊';bt.style.cssText=BTN;tb.appendChild(bt);
 const d3={on:false,built:false,dispose(){}};OV.d3=d3;
 d3.show=v=>{
  d3.on=v;OV.cv.style.display=v?'none':'block';
  if(d3.gl)d3.gl.style.display=v?'block':'none';
  if(d3.cb)d3.cb.style.display=v?'':'none';
  if(d3.help&&!v)d3.help.style.display='none';
 };
 const go=()=>{
  if(!S.on){d3.show(false);return;}
  load().then(()=>{if(!OV.el.isConnected)return;if(!d3.built)build(OV,api,d3);d3.show(true);})
  .catch(e=>{console.log('3d',e);if(d3.gl)d3.gl.remove();S.on=false;api.say("3D yuklanmadi: "+(e&&e.message||e));d3.show(false);});
 };
 bt.onclick=()=>{S.on=!S.on;try{localStorage.setItem('siege3d',S.on?'1':'0');}catch(e){}go();};
 go();
};
})();
