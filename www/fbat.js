(()=>{
const OLD=startBattle;let FB=null;
const colD=d=>(d>=0&&d<NEU&&COL[d])||'#8a8a8a';
function calc(o){
 const A=Math.max(1,o.commit*(o.sea?.85:1))*(.85+Math.random()*.3),D=Math.max(1,o.Td*(o.fort?1.5:1))*(.85+Math.random()*.3),r=D/A;
 let sa,sd;
 if(r<=1){sa=1-.9*Math.pow(r,1.3);sd=.05;}else{const q=1/r;sd=1-.9*Math.pow(q,1.3);sa=.1*q;}
 return{sa,sd};
}
function finish(){
 if(!FB||FB.done)return;
 const f=FB;f.done=true;FB=null;clearInterval(f.iv);
 if(f.btn)f.btn.remove();if(f.sh)f.sh.remove();
 const o=f.o,r=f.r;let res={lossA:0,kill:0,got:0,D:0};
 try{res=battleDone(o,r.sa,r.sd,0);}catch(e){console.log('fbat',e);}
 if(typeof inB!=='undefined')inB=false;
 if(typeof battling!=='undefined')battling=false;
 const adv=r.sa-r.sd;
 try{sfx(adv>.05?'win':'lose');}catch(e){}
 const tx=(adv>.05?"🏆 G'alaba!":adv<-.05?"💀 Mag'lubiyat":"⚖️ Durang")+" | Yo'qotish: "+res.lossA+" | Dushman: "+res.kill+" | "+(res.got?"🗺 Egallandi: "+res.got+" hudud":"Hudud egallanmadi");
 if(typeof toast==='function')toast(tx);else{msg=tx;mt=Date.now()+6000;}
 afterBattle();
}
startBattle=function(o){
 if(o.naval)return OLD.apply(this,arguments);
 const r=calc(o);
 if(FB){try{battleDone(o,r.sa,r.sd,0);}catch(e){}afterBattle();return;}
 sc=Math.max(sc,6);const c=c0*sc;
 ox=innerWidth/2-(o.cell%W+.5)*c;oy=innerHeight/2-((o.cell/W|0)+.5)*c;
 const sh=document.createElement('div');sh.style.cssText='position:fixed;inset:0;z-index:99997;background:transparent;touch-action:none';
 const b=document.createElement('button');b.textContent="⏩ O'tkazib yuborish";
 b.style.cssText='position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:99998;padding:8px 14px;border:0;border-radius:10px;background:#000a;color:#fff;font-size:14px';
 b.onclick=finish;document.body.append(sh,b);
 FB={o,r,t0:performance.now(),dur:7000,na:Math.max(4,Math.min(48,Math.round(o.commit/35))),nd:Math.max(3,Math.min(48,Math.round(Math.max(o.Td,20)/35))),btn:b,sh,done:false};
 FB.iv=setInterval(()=>{if(FB&&performance.now()-FB.t0>=FB.dur)finish();else draw();},50);
 draw();
};
window.FBAT={get arm(){return FB&&FB.o.arm;},get on(){return !!FB;}};
const tx2=(t,x,y,fs,fc)=>{cx.font='bold '+fs+'px sans-serif';cx.lineWidth=3;cx.strokeStyle='#000b';cx.strokeText(t,x,y);cx.fillStyle=fc;cx.fillText(t,x,y);};
function fig(x,y,r,col,ca,sa){
 cx.fillStyle=col;cx.strokeStyle='rgba(0,0,0,.65)';cx.lineWidth=Math.max(.7,r*.28);
 cx.beginPath();cx.arc(x,y,r,0,6.3);cx.fill();cx.stroke();
 cx.fillStyle='#e8d2b0';cx.beginPath();cx.arc(x,y-r*.55,r*.5,0,6.3);cx.fill();
 cx.strokeStyle='#ddd';cx.lineWidth=Math.max(.6,r*.2);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+ca*r*2.6,y+sa*r*2.6);cx.stroke();
}
function group(n,x,y,dir,ca,sa,s,r,col,t){
 const cols=Math.ceil(Math.sqrt(n*1.6));
 for(let i=0;i<n;i++){
  const row=(i/cols)|0,v=((i%cols)-(cols-1)/2)*s+((i*104729)%5-2)*s*.08,u=-row*s*.95+((i*7919)%5-2)*s*.08;
  const lunge=row<2?Math.max(0,Math.sin(t/105+i*1.3))*r*1.1:0;
  const f=dir*(u+lunge);
  fig(x+f*ca-v*sa,y+f*sa+v*ca,r,col,dir*ca,dir*sa);
 }
}
function drawF(c){
 if(!FB)return;
 const o=FB.o,t=performance.now(),p=Math.min(1,(t-FB.t0)/FB.dur);
 const x=ox+(o.cell%W+.5)*c,y=oy+((o.cell/W|0)+.5)*c;
 const hd=(o.arm&&o.arm.hd)||0,ca=Math.cos(hd),sa=Math.sin(hd);
 const s=Math.max(5,Math.min(11,c*.34)),r=s*.42,gap=s*3.2;
 const fa=1-(1-FB.r.sa)*p,fd=1-(1-FB.r.sd)*p;
 const nA=Math.max(1,Math.round(FB.na*fa)),nD=Math.max(0,Math.round(FB.nd*fd));
 cx.save();cx.textAlign='center';cx.textBaseline='middle';
 group(nA,x-ca*gap,y-sa*gap,1,ca,sa,s,r,COL[me],t);
 group(nD,x+ca*gap,y+sa*gap,-1,ca,sa,s,r,colD(o.d),t);
 for(let k=0;k<7;k++){
  const a=Math.random()*6.3,d=Math.random()*s*2.4,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;
  cx.strokeStyle=k%2?'#fff':'#ffcc33';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(px,py);cx.lineTo(px+(Math.random()-.5)*s,py+(Math.random()-.5)*s);cx.stroke();
 }
 const fs=Math.max(11,Math.min(16,r*1.8));
 tx2("⚔ "+Math.round(o.commit*fa),x-ca*gap*2.2,y-sa*gap*2.2-s*3,fs,'#9fe');
 tx2(String(Math.round(o.Td*fd)),x+ca*gap*2.2,y+sa*gap*2.2-s*3,fs,'#fa9');
 cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(x-60,y-s*7,120,6);
 cx.fillStyle='#e55';cx.fillRect(x-60,y-s*7,120*p,6);
 cx.restore();
}
const _dfB=drawFleets;
drawFleets=function(c){_dfB(c);try{drawF(c);}catch(e){console.log('fbat',e);}};
})();
