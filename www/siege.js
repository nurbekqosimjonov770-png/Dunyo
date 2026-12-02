(()=>{
const say=t=>{msg=t;mt=Date.now()+7000;hud();};
const SG=[];let lm=typeof months==='number'?months:0,BT=null,OV=null;
const nm=d=>N[K[d]][0];
const hh=a=>{let h=(a*374761393+668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295;};
const nearCap=(d,c)=>{const p=CAPC[d];return p>=0&&Math.hypot(c%W-p%W,((c/W)|0)-((p/W)|0))<=8;};
function lvOf(d,c){let l=1+Math.floor(hh(c)*2);if(nearCap(d,c))l=3;if(E.y>=1300&&hh(c+5)<.35)l++;return Math.min(4,l);}
const wn=s=>(nearCap(s.d,s.c)?"Poytaxt":"Viloyat qal'asi")+" ("+nm(s.d)+")";
const sgAt=c=>SG.find(s=>s.c===c);
const okD=d=>me>=0&&d>=0&&d<NEU&&d!==me&&!allied(me,d)&&!(peace[d]>months);
const okS=s=>okD(s.d)&&co[s.c]===s.d;
const rm=s=>{const i=SG.indexOf(s);if(i>=0)SG.splice(i,1);};
function sgStart(d,c){
 if(!okD(d)){say("Qamal qilib bo'lmaydi");return;}
 if(sgAt(c)){say("Bu yerda qamal davom etmoqda");return;}
 if(SG.length>=2){say("Bir vaqtda ko'pi bilan 2 ta qamal");return;}
 const f=Math.floor(T[me]*.35);if(f<30){say("Qamal uchun qo'shin yetmaydi");return;}
 const lv=lvOf(d,c),F=4+2*lv,s={d,c,f,lv,food:F,F0:F,m:0};
 SG.push(s);say("🏰 "+wn(s)+" qamal qilindi: "+f+" askar, qal'a ★"+lv);dirty=true;
}
function lift(s,t){rm(s);say("🏳 "+wn(s)+": "+t);}
function won(s,h){
 rm(s);const n=capture(me,s.d,s.c,3);
 if(h)T[me]=Math.max(1,T[me]-s.f*.05);
 say("🏰 "+wn(s)+(h?" ochlikdan taslim bo'ldi!":" shturm bilan olindi!")+(n?"":" (hudud o'zgarmadi)"));dirty=true;
}
function after(s,w,r){
 const l=s.f*r*.6;T[me]=Math.max(1,T[me]-l);s.f=Math.max(0,s.f-l);
 if(SG.indexOf(s)<0)return;
 if(w){T[s.d]=Math.max(1,T[s.d]*.85);won(s,false);}
 else{T[s.d]=Math.max(1,T[s.d]*.93);say("💥 Shturm qaytarildi: "+Math.round(l)+" askar yo'qoldi");if(s.f<20)lift(s,"qo'shin tugadi");}
}
function ask(s){
 dpCard("🏰 "+wn(s),"Qal'a ★"+s.lv+" | qamal "+s.m+" oy | oziq "+s.food+" oy | sizning kuchingiz "+Math.round(s.f)+". Oziq kamaygan sari himoyachi zaiflashadi.",
  [["⚔ Shturm (jang oynasi)",()=>battle(s)],["⏳ Kutish",null],["🏳 Qamalni olib tashlash",()=>lift(s,"qamal olib tashlandi")]]);
}
function mon(s){
 if(!okS(s)){lift(s,"qamal o'z-o'zidan tugadi");return;}
 s.m++;s.f=Math.min(s.f,Math.floor(T[me]));
 const w=[11,0,1].includes(((months%12)+12)%12)?2:1,l=s.f*.02*w;
 T[me]=Math.max(1,T[me]-l);s.f=Math.max(0,s.f-l);
 T[s.d]=Math.max(1,T[s.d]*.988);s.food--;
 if(s.f<20){lift(s,"qo'shin tugab qoldi");return;}
 if(s.food<=0){won(s,true)
~/dunyo
cd~/dunyo
cd ~/dunyo
.exit
cd ~/dunyo
~/dunyo $
cd ~/dunyo
cat > www/siege.js <<'EOF'
(()=>{
const say=t=>{msg=t;mt=Date.now()+7000;hud();};
const SG=[];let lm=typeof months==='number'?months:0,BT=null,OV=null;
const nm=d=>N[K[d]][0];
const hh=a=>{let h=(a*374761393+668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295;};
const nearCap=(d,c)=>{const p=CAPC[d];return p>=0&&Math.hypot(c%W-p%W,((c/W)|0)-((p/W)|0))<=8;};
function lvOf(d,c){let l=1+Math.floor(hh(c)*2);if(nearCap(d,c))l=3;if(E.y>=1300&&hh(c+5)<.35)l++;return Math.min(4,l);}
const wn=s=>(nearCap(s.d,s.c)?"Poytaxt":"Viloyat qal'asi")+" ("+nm(s.d)+")";
const sgAt=c=>SG.find(s=>s.c===c);
const okD=d=>me>=0&&d>=0&&d<NEU&&d!==me&&!allied(me,d)&&!(peace[d]>months);
const okS=s=>okD(s.d)&&co[s.c]===s.d;
const rm=s=>{const i=SG.indexOf(s);if(i>=0)SG.splice(i,1);};
function sgStart(d,c){
 if(!okD(d)){say("Qamal qilib bo'lmaydi");return;}
 if(sgAt(c)){say("Bu yerda qamal davom etmoqda");return;}
 if(SG.length>=2){say("Bir vaqtda ko'pi bilan 2 ta qamal");return;}
 const f=Math.floor(T[me]*.35);if(f<30){say("Qamal uchun qo'shin yetmaydi");return;}
 const lv=lvOf(d,c),F=4+2*lv,s={d,c,f,lv,food:F,F0:F,m:0};
 SG.push(s);say("🏰 "+wn(s)+" qamal qilindi: "+f+" askar, qal'a ★"+lv);dirty=true;
}
function lift(s,t){rm(s);say("🏳 "+wn(s)+": "+t);}
function won(s,h){
 rm(s);const n=capture(me,s.d,s.c,3);
 if(h)T[me]=Math.max(1,T[me]-s.f*.05);
 say("🏰 "+wn(s)+(h?" ochlikdan taslim bo'ldi!":" shturm bilan olindi!")+(n?"":" (hudud o'zgarmadi)"));dirty=true;
}
function after(s,w,r){
 const l=s.f*r*.6;T[me]=Math.max(1,T[me]-l);s.f=Math.max(0,s.f-l);
 if(SG.indexOf(s)<0)return;
 if(w){T[s.d]=Math.max(1,T[s.d]*.85);won(s,false);}
 else{T[s.d]=Math.max(1,T[s.d]*.93);say("💥 Shturm qaytarildi: "+Math.round(l)+" askar yo'qoldi");if(s.f<20)lift(s,"qo'shin tugadi");}
}
function ask(s){
 dpCard("🏰 "+wn(s),"Qal'a ★"+s.lv+" | qamal "+s.m+" oy | oziq "+s.food+" oy | sizning kuchingiz "+Math.round(s.f)+". Oziq kamaygan sari himoyachi zaiflashadi.",
  [["⚔ Shturm (jang oynasi)",()=>battle(s)],["⏳ Kutish",null],["🏳 Qamalni olib tashlash",()=>lift(s,"qamal olib tashlandi")]]);
}
function mon(s){
 if(!okS(s)){lift(s,"qamal o'z-o'zidan tugadi");return;}
 s.m++;s.f=Math.min(s.f,Math.floor(T[me]));
 const w=[11,0,1].includes(((months%12)+12)%12)?2:1,l=s.f*.02*w;
 T[me]=Math.max(1,T[me]-l);s.f=Math.max(0,s.f-l);
 T[s.d]=Math.max(1,T[s.d]*.988);s.food--;
 if(s.f<20){lift(s,"qo'shin tugab qoldi");return;}
 if(s.food<=0){won(s,true);return;}
 if(s.m%3===0)ask(s);else say("🏰 "+wn(s)+": oziq "+s.food+" oy, kuch "+Math.round(s.f));
}
const _tkS=tick;
tick=function(){_tkS();
 if(typeof months!=='number'||BT)return;
 if(months<lm){SG.length=0;lm=months;}
 if(months-lm>12)lm=months;
 while(lm<months){lm++;for(const s of SG.slice())mon(s);}
};
const _peS=panelEnemy;
panelEnemy=function(){
 _peS();
 try{
  if(!tgt||me<0)return;
  const d=tgt.d;if(d<0||d>=NEU||d===me||!okD(d))return;
  let c=tgt.c;if(!(Number.isInteger(c)&&c>=0&&c<W*H&&co[c]===d))c=CAPC[d];
  if(c<0)return;
  const s=sgAt(c),lv=lvOf(d,c);
  pbtn(s?"🏰 Qamal menyusi":"🏰 Qamal qilish (qal'a ★"+lv+")",()=>{
   if(typeof pn!=='undefined')pn.style.display='none';tgt=null;s?ask(s):sgStart(d,c);});
 }catch(e){console.log('siege',e);}
};
const WW=900,WH=400,WX=540,ZN=290,KX=830,KY=200,LIM=150,LYS=[90,200,310],Y0=[30,150,250],Y1=[150,250,370];
const CS={inf:[15,"⚔","Piyoda"],lad:[12,"🪜","Zinapoya"],ram:[25,"🐏","Taran"],cat:[20,"🏗","Manjaniq"],can:[35,"💣","To'p"]};
const lnOf=y=>y<150?0:y<250?1:2;
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const colr=c=>typeof c==='string'?c:'#888';
function nearest(list,p,r){let b=null,bd=r||1e9;for(const e of list){if(e.hp<=0)continue;const d=dst(e,p);if(d<bd){bd=d;b=e;}}return b;}
const tip=t=>{BT.tp=t;BT.tt=Date.now()+2200;};
function battle(s){
 if(BT)return;
 const g=Math.max(1,T[s.d]*.3*(.5+.5*s.food/s.F0)),nA=Math.max(3,Math.min(14,Math.round(Math.sqrt(g)*.8))),nS=Math.max(3,Math.min(12,Math.round(Math.sqrt(g)*.7))),P0=Math.max(60,Math.min(260,Math.round(Math.sqrt(s.f)*4))),lv=s.lv;
 BT={s,lv,gy:E.y>=1500,P:P0,P0,lost:0,sel:'inf',run:false,spd:1,tm:0,done:false,res:'',aim:{x:WX,y:200},LD:[0,0,0],
  WL:[0,1,2].map(i=>{const h=i===1?120+50*lv:160+70*lv;return{hp:h,m:h};}),
  TW:[60,340].map(y=>({x:WX+8,y,hp:200+60*lv,m:200+60*lv,t:0})),
  AT:[],DF:[],PR:[],cA:colr(N[K[me]][1]),cD:colr(N[K[s.d]][1])};
 for(let i=0;i<nA;i++)BT.DF.push({k:'arc',x:WX+14,y:30+(i+.5)*(340/nA),hp:20,t:Math.random()});
 for(let i=0;i<nS;i++)BT.DF.push({k:'sol',x:WX+90+Math.random()*90,y:40+Math.random()*320,hp:30});
 if(typeof inB!=='undefined')inB=true;
 ui();
}
function put(x,y){
 const b=BT,c=CS[b.sel];
 if(b.P<c[0]){tip("Zaxira yetmaydi");return;}
 x=Math.max(20,Math.min(ZN,x));y=Math.max(20,Math.min(380,y));
 const t=1+.04*tierOf(me);let u={k:b.sel,x,y,c:c[0],t:0};
 if(u.k==='inf'){u.y=LYS[lnOf(y)]+(Math.random()-.5)*30;u.hp=80*t;}
 else if(u.k==='lad'){u.y=LYS[lnOf(y)];u.hp=45*t;}
 else if(u.k==='ram'){u.y=200;u.hp=220*t;}
 else u.hp=60*t;
 u.m=u.hp;b.AT.push(u);b.P-=c[0];
}
function impact(x,y,dm){
 const b=BT,p={x,y};
 b.WL.forEach((w,i)=>{if(w.hp<=0)return;const cx=Math.max(WX-14,Math.min(WX+14,x)),cy=Math.max(Y0[i],Math.min(Y1[i],y));if(Math.hypot(x-cx,y-cy)<40)w.hp-=dm;});
 for(const t of b.TW)if(t.hp>0&&dst(t,p)<40)t.hp-=dm;
 for(const d of b.DF)if(d.hp>0&&dst(d,p)<45)d.hp-=dm*.6;
}
const shoot=(f,a,dm)=>BT.PR.push({x:f.x,y:f.y,tx:a.x,ty:a.y,sp:420,dm,tar:a});
function end(w){
 const b=BT;if(b.done)return;b.done=true;b.res=w?"🏰 QAL'A OLINDI!":"💥 Shturm qaytarildi";
 const r=Math.min(1,b.lost/b.P0);
 setTimeout(()=>{ui(true);if(typeof inB!=='undefined')inB=false;const s=b.s;BT=null;after(s,w,r);},1700);
}
function step(dt){
 const b=BT;if(b.done)return;
 b.tm+=dt;b.LD=[0,0,0];
 const open=i=>b.WL[i].hp<=0||b.LD[i]>0;
 for(const u of b.AT)if(u.k==='lad'&&u.at&&u.hp>0)b.LD[lnOf(u.y)]++;
 const al=b.AT.some(u=>u.hp>0&&u.x>WX-10)||b.WL.some(w=>w.hp<=0);
 for(const u of b.AT){if(u.hp<=0)continue;
  const L=lnOf(u.y);
  if(u.k==='inf'){
   const tg=nearest(b.DF,u);
   if(tg&&dst(tg,u)<26)tg.hp-=10*dt;
   else{
    let tx,ty;
    if(u.x<WX-16&&!open(L)){tx=WX-18;ty=u.y;if(u.x>=WX-20)b.WL[L].hp-=3*dt;}
    else if(tg){tx=tg.x;ty=tg.y;}else{tx=KX;ty=KY;}
    const d=Math.hypot(tx-u.x,ty-u.y)||1,m=Math.min(d,38*dt);
    let nx=u.x+(tx-u.x)/d*m,ny=u.y+(ty-u.y)/d*m;
    if(u.x<=WX-16&&nx>WX-16&&!open(L))nx=WX-16;
    u.x=nx;u.y=ny;
   }
  }else if(u.k==='lad'){
   if(!u.at){u.x+=28*dt;if(u.x>=WX-18){u.x=WX-18;u.at=true;}}
   else{const a=nearest(b.DF.filter(e=>e.k==='arc'),u,90);if(a)a.hp-=12*dt;}
  }else if(u.k==='ram'){
   if(b.WL[1].hp>0){if(u.x<WX-22)u.x+=20*dt;else b.WL[1].hp-=32*dt;}
   else if(u.x<WX+20)u.x+=20*dt;
  }else{
   u.t-=dt;
   if(u.t<=0){const R=u.k==='can'?520:400;
    if(dst(u,b.aim)<=R){b.PR.push({x:u.x,y:u.y,tx:b.aim.x,ty:b.aim.y,sp:300,dm:u.k==='can'?90:40,st:1});u.t=u.k==='can'?3:4;}
    else u.t=1;}
  }
 }
 for(const d of b.DF){if(d.hp<=0)continue;
  if(d.k==='arc'){d.t-=dt;if(d.t<=0){const a=nearest(b.AT,d,250);if(a)shoot(d,a,(b.gy?5:3)*(1+.05*tierOf(b.s.d)));d.t=b.gy?1.8:1.2;}}
  else{
   const a=al?nearest(b.AT,d,500):null;
   if(a){const dd=dst(a,d)||1;if(dd<24)a.hp-=6*dt;else{d.x+=(a.x-d.x)/dd*36*dt;d.y+=(a.y-d.y)/dd*36*dt;}}
  }
 }
 for(const t of b.TW){if(t.hp<=0)continue;t.t-=dt;if(t.t<=0){const a=nearest(b.AT,t,300);if(a)shoot(t,a,6*(1+.05*tierOf(b.s.d)));t.t=.9;}}
 for(const p of b.PR){
  const d=Math.hypot(p.tx-p.x,p.ty-p.y)||1,m=p.sp*dt;
  if(d<=m){p.dead=1;if(p.st)impact(p.tx,p.ty,p.dm);else if(p.tar&&p.tar.hp>0)p.tar.hp-=p.dm*(p.tar.k==='ram'?.15:1);}
  else{p.x+=(p.tx-p.x)/d*m;p.y+=(p.ty-p.y)/d*m;}
 }
 b.PR=b.PR.filter(p=>!p.dead);
 for(const u of b.AT)if(u.hp<=0&&!u.cnt){u.cnt=1;b.lost+=u.c;}
 b.AT=b.AT.filter(u=>u.hp>0);b.DF=b.DF.filter(d=>d.hp>0);
 const live=b.AT.length>0,def=b.DF.length>0;
 if(b.AT.some(u=>u.k==='inf'&&u.x>=KX-30)||(!def&&live))end(true);
 else if(b.tm>=LIM||(!live&&b.P<12))end(false);
}
function ui(close){
 if(close){if(OV){cancelAnimationFrame(OV.raf);OV.el.remove();OV=null;}return;}
 const el=document.createElement('div');
 el.style.cssText='position:fixed;inset:0;z-index:99999;background:#1c2b18;touch-action:none;user-select:none;font-family:sans-serif';
 const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';
 const top=document.createElement('div');top.style.cssText='position:absolute;left:0;right:0;top:0;height:44px;display:flex;align-items:center;gap:6px;padding:0 8px;background:#000a;color:#fff;font-size:13px';
 const bot=document.createElement('div');bot.style.cssText='position:absolute;left:0;right:0;bottom:0;height:56px;display:flex;align-items:center;justify-content:center;gap:6px;background:#000a';
 const info=document.createElement('span');info.style.cssText='flex:1;line-height:1.2';top.appendChild(info);
 const mk=(t,f,p)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='min-width:44px;height:38px;border:0;border-radius:8px;background:#fff3;color:#fff;font-size:15px;padding:0 8px';b.onclick=f;(p||top).appendChild(b);return b;};
 const bp=mk('▶',()=>{BT.run=!BT.run;bp.textContent=BT.run?'⏸':'▶';});
 mk('⏩',function(){BT.spd=BT.spd===1?2:1;this.textContent=BT.spd===1?'⏩':'⏩2x';});
 mk('🏳',()=>{if(!BT.done)end(false);});
 const sb={};
 const sync=()=>{for(const k in sb)sb[k].style.background=BT.sel===k?'#2a8':'#fff3';};
 for(const k in CS){if(k==='can'&&E.y<1450)continue;sb[k]=mk(CS[k][1]+CS[k][0],()=>{BT.sel=k;sync();},bot);}
 sync();
 el.append(cv,top,bot);document.body.appendChild(el);
 OV={el,cv,c:cv.getContext('2d'),info,raf:0,last:performance.now(),sc:1,ox:0,oy:0};
 cv.onpointerdown=e=>{
  if(!BT||BT.done)return;
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-OV.ox)/OV.sc,y=(e.clientY-r.top-OV.oy)/OV.sc;
  if(x<0||y<0||x>WW||y>WH)return;
  if(x<=ZN)put(x,y);else BT.aim={x,y};
 };
 OV.raf=requestAnimationFrame(loop);
}
function loop(t){
 if(!OV||!BT)return;
 const dt=Math.min(.05,(t-OV.last)/1000||0);OV.last=t;
 if(!BT.done&&BT.run)for(let i=0;i<BT.spd;i++)step(dt);
 if(!BT)return;
 dr();OV.raf=requestAnimationFrame(loop);
}
function dr(){
 const b=BT,o=OV,c=o.c,dpr=devicePixelRatio||1,cw=innerWidth,ch=innerHeight;
 const pw=Math.round(cw*dpr),ph=Math.round(ch*dpr);
 if(o.cv.width!==pw||o.cv.height!==ph){o.cv.width=pw;o.cv.height=ph;}
 c.setTransform(dpr,0,0,dpr,0,0);
 const sc=Math.min(cw/WW,(ch-104)/WH);o.sc=sc;o.ox=(cw-WW*sc)/2;o.oy=44+((ch-104)-WH*sc)/2;
 c.fillStyle='#1c2b18';c.fillRect(0,0,cw,ch);
 c.save();c.translate(o.ox,o.oy);c.scale(sc,sc);
 c.textAlign='center';c.textBaseline='middle';
 const bar=(x,y,w,r)=>{c.fillStyle='#000a';c.fillRect(x-w/2,y,w,3);c.fillStyle=r>.5?'#4f4':'#fa4';c.fillRect(x-w/2,y,w*Math.max(0,r),3);};
 c.fillStyle='#3d5c2e';c.fillRect(0,0,WW,WH);
 c.fillStyle='#6b6a4c';c.fillRect(WX,0,WW-WX,WH);
 c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,0,ZN,WH);
 b.WL.forEach((w,i)=>{
  const r=w.hp/w.m;
  if(w.hp<=0){c.fillStyle='#3b3328';c.fillRect(WX-12,(Y0[i]+Y1[i])/2-6,24,12);return;}
  c.fillStyle=i===1?(r>.5?'#7a4f27':'#a0743d'):(r>.6?'#9a9a9a':r>.3?'#b09070':'#8a6a55');
  c.fillRect(WX-14,Y0[i],28,Y1[i]-Y0[i]);bar(WX,Y0[i]+3,28,r);
 });
 for(const t of b.TW){if(t.hp<=0)continue;c.fillStyle='#777';c.fillRect(t.x-16,t.y-16,32,32);c.font='22px serif';c.fillText('🗼',t.x,t.y);bar(t.x,t.y-22,32,t.hp/t.m);}
 for(const u of b.AT){
  if(u.k==='inf'){c.fillStyle=b.cA;for(let i=0;i<4;i++){c.beginPath();c.arc(u.x+(i%2)*7-3,u.y+((i/2)|0)*7-3,3.2,0,7);c.fill();}bar(u.x,u.y-12,16,u.hp/u.m);}
  else{c.font='20px serif';c.fillText(CS[u.k][1],u.x,u.y);bar(u.x,u.y-14,18,u.hp/u.m);}
 }
 for(const d of b.DF){c.fillStyle=b.cD;c.beginPath();c.arc(d.x,d.y,d.k==='arc'?3:4,0,7);c.fill();if(d.k==='arc'){c.strokeStyle='#fff';c.lineWidth=1;c.stroke();}}
 for(const p of b.PR){c.fillStyle=p.st?'#ddd':'#ffe';c.beginPath();c.arc(p.x,p.y,p.st?4:1.8,0,7);c.fill();}
 c.font='22px serif';c.fillText('🏴',KX,KY);
 c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(b.aim.x,b.aim.y,16,0,7);
 c.moveTo(b.aim.x-22,b.aim.y);c.lineTo(b.aim.x+22,b.aim.y);c.moveTo(b.aim.x,b.aim.y-22);c.lineTo(b.aim.x,b.aim.y+22);c.stroke();
 c.restore();
 if(!b.run&&b.tm===0&&!b.done){
  c.fillStyle='rgba(0,0,0,.65)';c.fillRect(cw/2-230,ch/2-44,460,88);
  c.fillStyle='#fff';c.font='13px sans-serif';
  c.fillText("1) Pastdan qurol tanlang, chap zonaga bosing",cw/2,ch/2-24);
  c.fillText("2) O'ng tomonga bosing: manjaniq/to'p nishoni 🎯",cw/2,ch/2);
  c.fillText("3) ▶ bosib jangni boshlang",cw/2,ch/2+24);
 }
 if(b.done){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,ch/2-30,cw,60);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.fillText(b.res,cw/2,ch/2);}
 o.info.textContent=b.done?b.res:(b.tp&&Date.now()<b.tt)?b.tp:"Zaxira "+b.P+" | "+Math.max(0,Math.round(LIM-b.tm))+" s | qal'a ★"+b.lv;
}
addEventListener('error',e=>{try{say("⚠ "+(e.filename||'').split('/').pop()+':'+e.lineno+' '+e.message);}catch(_){}});
})();
