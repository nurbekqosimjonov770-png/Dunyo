(()=>{
if(!window.ARX||!ARX.ARM){console.log('field: ARX yoq');return;}
const X=ARX,ARM=X.ARM,TH=4;
let SEL=null,D=null;
const T2=(tx,x,y,fs,fc)=>{cx.font='bold '+fs+'px sans-serif';cx.lineWidth=3;cx.strokeStyle='#000b';cx.strokeText(tx,x,y);cx.fillStyle=fc;cx.fillText(tx,x,y);};
function heading(a){
 if(a.st==='march'&&a.route&&a.route.length>1){
  const L=a.route.length-1,i=Math.min(L,Math.floor(a.p)),j=Math.min(L,i+4),c1=a.route[i],c2=a.route[j];
  const dx=(c2%W)-(c1%W),dy=((c2/W)|0)-((c1/W)|0);
  if(dx||dy){let d=Math.atan2(dy,dx)-(a.hd||0);d=Math.atan2(Math.sin(d),Math.cos(d));a.hd=(a.hd||0)+d*.2;}
 }
 return a.hd||0;
}
function fig(x,y,r,col,sp,ca,sa){
 cx.fillStyle=col;cx.strokeStyle='rgba(0,0,0,.65)';cx.lineWidth=Math.max(.7,r*.28);
 cx.beginPath();cx.arc(x,y,r,0,6.3);cx.fill();cx.stroke();
 cx.fillStyle='#e8d2b0';cx.beginPath();cx.arc(x,y-r*.55,r*.5,0,6.3);cx.fill();
 if(sp){cx.strokeStyle='#ddd';cx.lineWidth=Math.max(.6,r*.2);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+ca*r*2.6,y+sa*r*2.6);cx.stroke();}
}
X.draw=function(c){
 if(c<TH||me<0||!ARM.length)return false;
 const t=performance.now(),col=COL[me];
 cx.save();cx.textAlign='center';cx.textBaseline='middle';
 for(const a of ARM){
  const p=X.apos(a);if(!p)continue;if(window.FBAT&&FBAT.arm===a)continue;
  const x=ox+p[0]*c,y=oy+p[1]*c;
  if(x<-160||y<-160||x>innerWidth+160||y>innerHeight+160)continue;
  const mr=a.st==='march',atk=mr&&a.mode==='atk';
  if(mr){const L=a.route.length-1,lk=a.route[L];cx.strokeStyle=atk?'#f84':'#6cf';cx.lineWidth=2;cx.setLineDash([5,5]);cx.beginPath();cx.moveTo(x,y);
   for(let k=Math.floor(a.p)+1;k<L;k+=2){const q=a.route[k];cx.lineTo(ox+((q%W)+.5)*c,oy+(((q/W)|0)+.5)*c);}
   cx.lineTo(ox+((lk%W)+.5)*c,oy+(((lk/W)|0)+.5)*c);cx.stroke();cx.setLineDash([]);}
  else{cx.strokeStyle='rgba(120,210,255,.6)';cx.lineWidth=1.5;cx.setLineDash([4,4]);cx.beginPath();cx.arc(x,y,5*c,0,6.3);cx.stroke();cx.setLineDash([]);}
  const n=Math.max(4,Math.min(48,Math.round(a.n/35))),cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols);
  const s=Math.max(3,Math.min(11,c*.34)),r=s*.42,hd=heading(a),ca=Math.cos(hd),sa=Math.sin(hd);
  for(let i=0;i<n;i++){
   const u=-((i/cols)|0)*s*.95+rows*s*.47+((i*7919)%5-2)*s*.09,v=((i%cols)-(cols-1)/2)*s+((i*104729)%5-2)*s*.09;
   fig(x+u*ca-v*sa,y+u*sa+v*ca+(mr?Math.sin(t/130+i*1.7)*r*.3:0),r,col,mr,ca,sa);
  }
  const lu=rows*s*.47+s*1.4,lx=x+lu*ca,ly=y+lu*sa,lr=r*1.9;
  cx.strokeStyle='#4a3320';cx.lineWidth=Math.max(1,r*.35);cx.beginPath();cx.moveTo(lx,ly);cx.lineTo(lx,ly-lr*3);cx.stroke();
  cx.fillStyle=col;cx.beginPath();cx.moveTo(lx,ly-lr*3);cx.lineTo(lx+lr*1.8,ly-lr*2.5);cx.lineTo(lx,ly-lr*2);cx.closePath();cx.fill();
  cx.beginPath();cx.arc(lx,ly,lr,0,6.3);cx.fillStyle=col;cx.fill();cx.lineWidth=Math.max(1,r*.5);cx.strokeStyle='#ffd24a';cx.stroke();
  if(SEL===a){cx.strokeStyle='#ffd';cx.lineWidth=2;cx.setLineDash([4,3]);cx.beginPath();cx.arc(x,y,Math.max(cols,rows)*s*.8+lr+6,0,6.3);cx.stroke();cx.setLineDash([]);}
  T2(fmt(a.n),x,y+rows*s*.6+12,Math.max(10,Math.min(15,r*1.7)),'#fff');
  if(c>=6)T2(a.cmd,lx,ly-lr*3-8,Math.max(10,Math.min(14,r*1.6)),'#ffd');
 }
 cx.restore();return true;
};
function arrow(c){
 if(!D||!D.mv)return;
 const p=X.apos(D.a);if(!p)return;
 const sx=ox+p[0]*c,sy=oy+p[1]*c,ex=D.x,ey=D.y;
 const tx=Math.floor((ex-ox)/c),ty=Math.floor((ey-oy)/c),ok=tx>=0&&ty>=0&&tx<W&&ty<H,t=ty*W+tx,o=ok?co[t]:SEA;
 const hos=ok&&o<NEU&&o!==me&&!allied(me,o),col=o===SEA?'#999':hos?'#ff5a36':'#46a6ff';
 const dx=ex-sx,dy=ey-sy,L=Math.hypot(dx,dy)||1,cxp=(sx+ex)/2-dy/L*L*.14,cyp=(sy+ey)/2+dx/L*L*.14,w=Math.max(5,Math.min(16,L*.07));
 cx.save();cx.lineCap='round';cx.globalAlpha=.9;
 cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=w+3;cx.beginPath();cx.moveTo(sx,sy);cx.quadraticCurveTo(cxp,cyp,ex,ey);cx.stroke();
 cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.moveTo(sx,sy);cx.quadraticCurveTo(cxp,cyp,ex,ey);cx.stroke();
 const ang=Math.atan2(ey-cyp,ex-cxp),hl=w*2.6;
 cx.fillStyle=col;cx.strokeStyle='rgba(0,0,0,.45)';cx.lineWidth=2;cx.beginPath();
 cx.moveTo(ex+Math.cos(ang)*hl*.5,ey+Math.sin(ang)*hl*.5);
 cx.lineTo(ex+Math.cos(ang+2.5)*hl,ey+Math.sin(ang+2.5)*hl);cx.lineTo(ex+Math.cos(ang-2.5)*hl,ey+Math.sin(ang-2.5)*hl);cx.closePath();cx.fill();cx.stroke();
 if(ok&&c>=1.4){cx.strokeStyle='#ffd';cx.lineWidth=2;cx.strokeRect(ox+tx*c,oy+ty*c,c,c);}
 cx.restore();
}
const _dfF=drawFleets;
drawFleets=function(c){_dfF(c);try{arrow(c);}catch(e){console.log('field',e);}};
function path(s,t,sea){
 if(s===t)return[t];
 const prev=new Int32Array(W*H).fill(-2);prev[s]=-1;const q=[s];
 for(let h=0;h<q.length;h++){
  const c=q[h];if(c===t)break;const x=c%W,y=(c/W)|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;
   const n=ny*W+nx;if(prev[n]!==-2)continue;if(co[n]===SEA&&!sea)continue;prev[n]=c;q.push(n);}
 }
 if(prev[t]===-2)return null;
 const p=[];for(let c=t;c!==-1;c=prev[c])p.push(c);return p.reverse();
}
function order(a,px,py){
 const c=c0*sc,x=Math.floor((px-ox)/c),y=Math.floor((py-oy)/c);
 if(x<0||y<0||x>=W||y>=H)return;
 const t=y*W+x,o=co[t],p=X.apos(a);if(!p)return;
 if(o===SEA){note("Dengizni tanlab bo'lmaydi");return;}
 const hos=o<NEU&&o!==me&&!allied(me,o);let mode='def';
 if(hos){mode='atk';
  if(peace[o]>months){note("Tinchlik bor, hujum mumkin emas");return;}
  if(typeof peaceMode!=='undefined'&&peaceMode){note("Tinch rejim: faqat mahalliy hududlarga hujum");return;}}
 const s=Math.floor(p[1])*W+Math.floor(p[0]);
 let sea=false,rt=path(s,t,false);
 if(!rt&&ships>0){rt=path(s,t,true);sea=true;}
 if(!rt){note("Yo'l topilmadi (dengiz uchun kema kerak)");return;}
 if(!sea)sea=rt.some(k=>co[k]===SEA);
 const pc=(typeof GR!=='undefined'&&GR[t]>=0)?GR[t]:null;
 X.dispatch({arm:a,cmd:a.cmd,sk:a.sk,n:a.n},mode,t,rt,sea,pc);
}
function hit(px,py){
 const c=c0*sc;let b=null,bd=1e9;
 for(const a of ARM){const p=X.apos(a);if(!p)continue;
  const x=ox+p[0]*c,y=oy+p[1]*c,d=Math.hypot(px-x,py-y),R=Math.max(28,c>=TH?Math.min(64,c*3.2):28);
  if(d<R&&d<bd){b=a;bd=d;}}
 return b;
}
cv.addEventListener('pointerdown',e=>{
 if(me<0||over||!ARM.length||D)return;
 if(typeof ptr!=='undefined'&&ptr.size>0)return;
 const a=hit(e.clientX,e.clientY);if(!a)return;
 D={id:e.pointerId,a,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,mv:false};SEL=a;
 try{cv.setPointerCapture(e.pointerId);}catch(_){}
 e.stopImmediatePropagation();e.preventDefault();draw();
},true);
cv.addEventListener('pointermove',e=>{
 if(!D||e.pointerId!==D.id)return;
 D.x=e.clientX;D.y=e.clientY;if(Math.hypot(D.x-D.x0,D.y-D.y0)>14)D.mv=true;
 e.stopImmediatePropagation();draw();
},true);
cv.addEventListener('pointerup',e=>{
 if(!D||e.pointerId!==D.id)return;
 e.stopImmediatePropagation();
 const d=D;D=null;SEL=null;
 if(!d.mv){draw();if(X.menu)X.menu(d.a);return;}
 try{order(d.a,e.clientX,e.clientY);}catch(err){console.log('field',err);}
 draw();
},true);
cv.addEventListener('pointercancel',e=>{if(D&&e.pointerId===D.id){D=null;SEL=null;draw();}},true);
})();
