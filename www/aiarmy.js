(()=>{
if(!window.ARX||!ARX.ARM){console.log('aiarmy: ARX yoq');return;}
const X=ARX,AA=[],TH=4;let AID=1,INT=false,FX=[],lm=typeof months==='number'?months:0;
const spd=()=>typeof armySp==='function'?armySp():2.6;
const busy=()=>(typeof inB!=='undefined'&&inB)||(typeof battling!=='undefined'&&battling)||(window.FBAT&&FBAT.on)||(typeof DPB!=='undefined'&&DPB&&DPB.style.display!=='none')||(typeof DPO!=='undefined'&&DPO&&DPO.style.display!=='none');
const gone=o=>typeof cnt!=='undefined'&&cnt[o]<=0;
const names=o=>{const k=N[K[o]],L=[k[4]].concat(Array.isArray(k[5])?k[5]:[]).filter(Boolean).map(String);return L.length?L:["Sarkarda"];};
const maxA=o=>{const g=N[K[o]][5];return Math.max(1,Math.min(3,Array.isArray(g)?g.length:1));};
function adjOwn(o,t){const x=t%W,y=(t/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(co[n]===o)return n;}return -1;}
function bfs(o,s,t,adj){
 if(s<0||co[s]!==o)return null;
 const tx=t%W,ty=(t/W)|0,prev=new Int32Array(W*H).fill(-2);prev[s]=-1;const q=[s];
 for(let h=0;h<q.length;h++){
  const c=q[h],x=c%W,y=(c/W)|0;
  if(adj?(Math.abs(x-tx)<=1&&Math.abs(y-ty)<=1):c===t){const p=[];for(let k=c;k!==-1;k=prev[k])p.push(k);return p.reverse();}
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;
   const n=ny*W+nx;if(prev[n]!==-2||co[n]!==o)continue;prev[n]=c;q.push(n);}
 }
 return null;
}
function order(o,d,t,commit){
 if(gone(o))return 0;
 let a=AA.find(x=>x.o===o&&x.st==='idle'),fresh=false;
 if(!a){
  const mine=AA.filter(x=>x.o===o);if(mine.length>=maxA(o))return 0;
  const cap=CAPC[o],s=co[cap]===o?cap:adjOwn(o,t);if(s<0)return -1;
  const L=names(o);a={id:AID++,o,cmd:L[mine.length%L.length],st:'idle',cell:s,hd:0,p:0};fresh=true;
 }
 let rt=bfs(o,a.cell,t,true);
 if(!rt){const s2=adjOwn(o,t);if(s2<0)return -1;rt=[s2];a.cell=s2;}
 rt.push(t);a.route=rt;a.p=0;a.tg=t;a.st='march';a.n=Math.max(20,Math.min(commit,T[o]*.6));a.n0=a.n;
 if(fresh)AA.push(a);
 if(d===me&&me>=0){msg="⚠️ "+N[K[o]][0]+" qo'shini ("+a.cmd+") sizning yeringiz tomon yo'lga chiqdi";mt=Date.now()+5000;}
 return 1;
}
function rest(a){a.st='rest';a.rm=3+((Math.random()*4)|0);a.full=Math.max(40,T[a.o]*.25);}
function retreat(a){
 const o=a.o,cap=CAPC[o];
 if(co[a.cell]!==o){a.dead=1;return;}
 if(co[cap]===o&&a.cell!==cap){const rt=bfs(o,a.cell,cap,false);if(rt&&rt.length>1){a.route=rt;a.p=0;a.st='ret';return;}}
 rest(a);
}
function arrive(a){
 const t=a.tg,o=a.o,q=co[t],L=a.route.length;
 a.cell=L>1?a.route[L-2]:a.route[0];
 if(co[a.cell]!==o){a.dead=1;return;}
 if(q===o||q===SEA||q===undefined){a.st='idle';return;}
 if(q<NEU&&((typeof allied==='function'&&allied(o,q))||(q===me&&peace[o]>months))){a.st='idle';return;}
 const before=T[o],Td=q===NEU?35:T[q]*.4;let got=0;
 try{got=autoWar(o,q,t,a.n,Td)||0;}catch(e){console.log('aiarmy',e);}
 a.n=Math.max(0,a.n-Math.max(0,before-T[o]));
 FX.push({c:t,t0:performance.now()});
 if(q===me&&got>0){msg="⚠️ "+N[K[o]][0]+" hujum qildi: "+got+" hudud yo'qotildi";mt=Date.now()+5000;}
 if(got>0&&co[t]===o)a.cell=t;
 if(a.n<a.n0*.4||T[o]<30)retreat(a);else a.st='idle';
}
function monthly(m){
 for(const a of AA){
  if(a.st==='rest'){a.rm-=m;a.n+=(a.full-a.n)*Math.min(1,m/Math.max(1,a.rm+m));if(a.rm<=0){a.n=a.full;a.n0=a.n;a.st='idle';}}
  else if(a.st==='idle'&&a.n<a.n0)a.n=Math.min(a.n0,a.n+a.n0*.05*m);
  const cap=T[a.o]*.6;if(a.n>cap)a.n=Math.max(5,cap);
 }
 try{autoPlayer(m);}catch(e){console.log('aiarmy auto',e);}
}
setInterval(()=>{
 if(me<0||over||!speed||busy())return;
 if(months!==lm){const m=months-lm;lm=months;if(m>0&&m<24)monthly(m);}
 const dt=.1*speed,sp=spd()*.85;let any=false;
 for(const a of AA){
  if(a.st!=='march'&&a.st!=='ret')continue;
  any=true;a.p+=sp*dt;const L=a.route.length-1;
  if(a.p>=L){a.p=L;if(a.st==='march')arrive(a);else{a.cell=CAPC[a.o];if(co[a.cell]===a.o)rest(a);else a.dead=1;}}
  else a.cell=a.route[Math.min(Math.floor(a.p),a.st==='march'?L-1:L)];
 }
 for(let i=AA.length-1;i>=0;i--)if(AA[i].dead||gone(AA[i].o))AA.splice(i,1);
 const now=performance.now();FX=FX.filter(f=>now-f.t0<1600);
 if(any||FX.length)draw();
},100);
function pos(a){
 if(a.st==='march'||a.st==='ret'){
  const L=a.route.length-1,i=Math.min(L,Math.floor(a.p)),j=Math.min(L,i+1),f=a.p-i,c1=a.route[i],c2=a.route[j];
  return[(c1%W)+.5+((c2%W)-(c1%W))*f,((c1/W)|0)+.5+(((c2/W)|0)-((c1/W)|0))*f];
 }
 return a.cell!=null?[(a.cell%W)+.5,((a.cell/W)|0)+.5]:null;
}
function head(a){
 if((a.st==='march'||a.st==='ret')&&a.route.length>1){
  const L=a.route.length-1,i=Math.min(L,Math.floor(a.p)),j=Math.min(L,i+3),c1=a.route[i],c2=a.route[j];
  const dx=(c2%W)-(c1%W),dy=((c2/W)|0)-((c1/W)|0);
  if(dx||dy){let d=Math.atan2(dy,dx)-a.hd;d=Math.atan2(Math.sin(d),Math.cos(d));a.hd+=d*.2;}
 }
 return a.hd;
}
function fg(x,y,r,col,ca,sa,sp){
 cx.fillStyle=col;cx.strokeStyle='rgba(0,0,0,.65)';cx.lineWidth=Math.max(.7,r*.28);
 cx.beginPath();cx.arc(x,y,r,0,6.3);cx.fill();cx.stroke();
 cx.fillStyle='#e8d2b0';cx.beginPath();cx.arc(x,y-r*.55,r*.5,0,6.3);cx.fill();
 if(sp){cx.strokeStyle='#ddd';cx.lineWidth=Math.max(.6,r*.2);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+ca*r*2.6,y+sa*r*2.6);cx.stroke();}
}
function txt(t,x,y,fs,fc){cx.font='bold '+fs+'px sans-serif';cx.lineWidth=3;cx.strokeStyle='#000b';cx.strokeText(t,x,y);cx.fillStyle=fc;cx.fillText(t,x,y);}
function drawAI(c){
 if(c<TH||(!AA.length&&!FX.length))return;
 const t=performance.now();
 cx.save();cx.textAlign='center';cx.textBaseline='middle';
 for(const a of AA){
  const p=pos(a);if(!p)continue;
  const x=ox+p[0]*c,y=oy+p[1]*c;
  if(x<-140||y<-140||x>innerWidth+140||y>innerHeight+140)continue;
  const mv=a.st==='march'||a.st==='ret',col=COL[a.o]||'#888',hd=head(a),ca=Math.cos(hd),sa=Math.sin(hd);
  const n=Math.max(3,Math.min(24,Math.round(a.n/45))),cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols);
  const s=Math.max(4,Math.min(9,c*.3)),r=s*.42;
  for(let i=0;i<n;i++){
   const u=-((i/cols)|0)*s*.95+rows*s*.47,v=((i%cols)-(cols-1)/2)*s;
   fg(x+u*ca-v*sa,y+u*sa+v*ca+(mv?Math.sin(t/130+i*1.7)*r*.3:0),r,col,ca,sa,mv);
  }
  const lu=rows*s*.47+s*1.2,lx=x+lu*ca,ly=y+lu*sa,lr=r*1.7;
  cx.strokeStyle='#4a3320';cx.lineWidth=Math.max(1,r*.35);cx.beginPath();cx.moveTo(lx,ly);cx.lineTo(lx,ly-lr*3);cx.stroke();
  cx.fillStyle=col;cx.beginPath();cx.moveTo(lx,ly-lr*3);cx.lineTo(lx+lr*1.7,ly-lr*2.5);cx.lineTo(lx,ly-lr*2);cx.closePath();cx.fill();
  if(a.st==='rest'&&c>=5){cx.font=Math.round(s*2.2)+'px serif';cx.fillText('⛺',x-s*2,y);}
  txt(fmt(a.n),x,y+rows*s*.6+10,Math.max(9,Math.min(13,r*1.6)),'#fff');
  if(c>=7)txt(a.cmd,lx,ly-lr*3-7,Math.max(9,Math.min(12,r*1.5)),a.st==='rest'?'#9fe':'#ffd');
 }
 for(const f of FX){
  const k=(t-f.t0)/1600,x=ox+((f.c%W)+.5)*c,y=oy+(((f.c/W)|0)+.5)*c;
  if(x<-60||y<-60||x>innerWidth+60||y>innerHeight+60)continue;
  cx.strokeStyle='rgba(255,210,80,'+(1-k)+')';cx.lineWidth=2;
  for(let i=0;i<8;i++){const an=i*.785+k*2,d1=c*.4*k+4,d2=d1+c*.5;cx.beginPath();cx.moveTo(x+Math.cos(an)*d1,y+Math.sin(an)*d1);cx.lineTo(x+Math.cos(an)*d2,y+Math.sin(an)*d2);cx.stroke();}
 }
 cx.restore();
}
let AUTO=true;try{AUTO=localStorage.getItem('autoGen')!=='0';}catch(e){}
function landPath(s,t){
 const prev=new Int32Array(W*H).fill(-2);prev[s]=-1;const q=[s];
 for(let h=0;h<q.length;h++){
  const c=q[h];
  if(c===t){const p=[];for(let k=c;k!==-1;k=prev[k])p.push(k);return p.reverse();}
  const x=c%W,y=(c/W)|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;
   const n=ny*W+nx;if(prev[n]!==-2||co[n]===SEA)continue;prev[n]=c;q.push(n);}
 }
 return null;
}
function autoPlayer(m){
 if(!AUTO||me<0||!X.ARM.length)return;
 const pm=typeof peaceMode!=='undefined'&&peaceMode;
 for(const a of X.ARM){
  if(a.st==='march')continue;
  if(!a.n0||a.n>a.n0)a.n0=a.n;
  if(X.reserve&&a.n<a.n0*.9){const add=Math.min(X.reserve(),Math.max(10,a.n0*.12*m));if(add>0)a.n+=add;}
  if(a.n<a.n0*.55||a.n<80||(a.cool||0)>months)continue;
  const p=X.apos(a);if(!p)continue;
  const sx=Math.floor(p[0]),sy=Math.floor(p[1]),s=sy*W+sx;
  let best=-1,bv=0;
  for(let dy=-12;dy<=12;dy++)for(let dx=-12;dx<=12;dx++){
   const x=sx+dx,y=sy+dy;if(x<0||y<0||x>=W||y>=H)continue;
   const t=y*W+x,o=co[t];if(o===SEA||o===me)continue;
   if(o<NEU&&((typeof allied==='function'&&allied(me,o))||peace[o]>months||pm))continue;
   if(X.ARM.some(b=>b!==a&&b.st==='march'&&b.route&&b.route[b.route.length-1]===t))continue;
   const Td=o===NEU?35:T[o]*.4,sc=(a.n*a.sk)/Math.max(1,Td);
   if(sc<1.5)continue;
   const v=sc/(1+Math.hypot(dx,dy)*.08);if(v>bv){bv=v;best=t;}
  }
  if(best<0)continue;
  const rt=landPath(s,best);if(!rt||rt.length>24)continue;
  const pc=(typeof GR!=='undefined'&&GR[best]>=0)?GR[best]:null;
  a.cool=months+3;
  X.dispatch({arm:a,cmd:a.cmd,sk:a.sk,n:a.n},'atk',best,rt,false,pc);
  break;
 }
}
const bt=document.createElement('button');
const paint2=()=>{bt.textContent='🤖';bt.style.opacity=AUTO?'1':'.45';bt.style.borderColor=AUTO?'#7f7':'#fff8';};
bt.style.cssText='position:fixed;right:10px;bottom:104px;z-index:40;width:46px;height:46px;border-radius:23px;border:2px solid #fff8;background:#000b;color:#fff;font-size:22px;padding:0';
bt.onclick=()=>{AUTO=!AUTO;try{localStorage.setItem('autoGen',AUTO?'1':'0');}catch(e){}paint2();if(typeof note==='function')note(AUTO?"🤖 Avto-sarkardalar: YOQILDI":"🤖 Avto-sarkardalar: O'CHIRILDI");};
paint2();document.body.appendChild(bt);
const _dfAI=drawFleets;
drawFleets=function(c){_dfAI(c);try{drawAI(c);}catch(e){console.log('aiarmy',e);}};
const _tkAI=tick;
tick=function(){INT=true;try{_tkAI();}finally{INT=false;}};
const _aiT=aiTurn;
aiTurn=function(){const w=INT;INT=true;try{return _aiT.apply(this,arguments);}finally{INT=w;}};
const _awAI=autoWar;
autoWar=function(a,d,n,commit,Td){
 if(INT&&me>=0&&a!==me&&a>=0&&a<NEU){const r=order(a,d,n,commit);if(r>=0)return 0;}
 return _awAI.apply(this,arguments);
};
const _inAI=intro;
intro=function(i){AA.length=0;AID=1;FX=[];lm=typeof months==='number'?months:0;return _inAI.apply(this,arguments);};
const _ldAI=load;
load=function(sv){const r=_ldAI.apply(this,arguments);AA.length=0;AID=1;FX=[];lm=months;return r;};
window.AIARMY={AA};
})();
