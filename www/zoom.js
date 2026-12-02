(()=>{
let LB=[],lt=0;
function calc(){
 const n=NEU,L=co.length,sx=new Float64Array(n),sy=new Float64Array(n),k=new Int32Array(n),x0=new Int16Array(n).fill(9999),x1=new Int16Array(n).fill(-1);
 for(let i=0;i<L;i++){const o=co[i];if(o<0||o>=n)continue;const x=i%W;sx[o]+=x;sy[o]+=(i/W)|0;k[o]++;if(x<x0[o])x0[o]=x;if(x>x1[o])x1[o]=x;}
 const bd=new Float64Array(n).fill(1e12),bi=new Int32Array(n).fill(-1);
 for(let i=0;i<L;i++){const o=co[i];if(o<0||o>=n||k[o]<10)continue;const dx=i%W-sx[o]/k[o],dy=((i/W)|0)-sy[o]/k[o],d=dx*dx+dy*dy;if(d<bd[o]){bd[o]=d;bi[o]=i;}}
 LB=[];
 for(let o=0;o<n;o++)if(bi[o]>=0)LB.push({n:String(N[K[o]][0]).toUpperCase(),i:bi[o],k:k[o],w:x1[o]-x0[o]+1});
}
function labels(c){
 const now=Date.now();
 if(now-lt>1200||!LB.length){lt=now;try{calc();}catch(e){LB=[];}}
 cx.save();cx.textAlign='center';cx.textBaseline='middle';
 try{cx.letterSpacing='3px';}catch(e){}
 for(const b of LB){
  const fs=Math.min(b.w*c*.9/(b.n.length*.8),Math.sqrt(b.k)*c*.7,150);
  if(fs<16)continue;
  const x=ox+(b.i%W+.5)*c,y=oy+(((b.i/W)|0)+.5)*c;
  if(x<-fs*4||x>innerWidth+fs*4||y<-fs||y>innerHeight+fs)continue;
  cx.font='bold '+Math.round(fs)+'px serif';
  cx.fillStyle='rgba(15,15,15,.32)';cx.fillText(b.n,x,y);
 }
 cx.restore();
}
const safe=c=>{try{labels(c);}catch(e){console.log('zoom',e);}};
if(typeof drawCoast==='function'){const _dc=drawCoast;window.drawCoast=function(c){_dc.apply(this,arguments);safe(c);};}
else window.drawCoast=function(c){safe(c);};
})();
