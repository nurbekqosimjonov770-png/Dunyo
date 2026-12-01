(function(){
if(window.__diff)return;
if(typeof effA!=='function'||typeof effD!=='function'||typeof aiTurn!=='function'||typeof allied!=='function'||typeof autoWar!=='function'||typeof capture!=='function'){console.log('diff.js: kerakli fayllar yoq');return;}
window.__diff=1;
let DIFF=1;try{const v=+localStorage.getItem('diffLv');if(v>=0&&v<=3)DIFF=v;}catch(e){}
const DN=["Oson","O'rtacha","Qiyin","O'ta qiyin"],DI=['😊','🙂','😠','💀'];
const DEC=["Dushman passiv va xato qiladi (−12% kuch). Sizga +20% boshlang'ich qo'shin, +25% daromad, jangda +10%.","Muvozanatli o'yin (oldingi holat).","Aqlli dushman: eng zaif nuqtani tanlaydi, kerakli kuch bilan hujum qiladi, qasos oladi, qal'a quradi, jangda to'g'ri tuzilish tanlaydi, sarkardalarga nishon oladi va sizga qarshi koalitsiya tuzadi. +7% hujum, +10% himoya, +12% askar o'sishi.","Eng aqlli va shafqatsiz dushman: hammasi kuchaytirilgan (+16% hujum, +22% himoya, +30% o'sish, +25% boshlang'ich qo'shin), koalitsiya erta va katta, yadro zarbasiga tayyor. Daromadingiz −10%."];
const PA=[.10,.20,.34,.50],DA=[.9,1,1.07,1.16],DD=[.88,1,1.1,1.22],DB=[.88,1,1.1,1.22],GM=[.8,1,1.12,1.3],IM=[.85,1,1.1,1.25],PM=[1.25,1,1,.9],HB=[-.3,0,.25,.5];
const GRV=[];for(let i=0;i<NEU;i++)GRV.push({});
const BRD=new Array(NEU).fill(false),BFC=new Array(NEU).fill(-1),COAL={b:-1,t:0,s:0};
let updBtn=()=>{};
const _eA=effA;effA=function(a,c,cell){let v=_eA(a,c,cell);if(a<NEU&&a!==me)v*=DA[DIFF];else if(a===me&&DIFF===0)v*=1.1;return v;};
const _eD=effD;effD=function(d,Td,cell){let v=_eD(d,Td,cell);if(d<NEU&&d!==me){v*=DD[DIFF];if(DIFF>=2&&me>=0){const l=cnt[me]/land;if(l>.3)v*=1+(l-.3)*(DIFF===3?1.2:.6);}}else if(d===me&&DIFF===0)v*=1.1;return v;};
const _cap=capture;capture=function(a,d,t,D){const n=_cap(a,d,t,D);if(n>0&&a<NEU&&d<NEU&&a!==d)GRV[d][a]=months;return n;};
if(typeof capturePiece==='function'){const _cpp=capturePiece;capturePiece=function(a,d,p,t,f){const n=_cpp(a,d,p,t,f);if(n>0&&a<NEU&&d<NEU&&a!==d)GRV[d][a]=months;return n;};}
if(typeof growX==='function'){const _gx=growX;growX=function(i){const b=T[i];_gx(i);if(i!==me&&i<NEU&&GM[DIFF]!==1){const d=T[i]-b;if(d>0)T[i]=b+d*GM[DIFF];}};}
if(typeof startBattle==='function'){const _sb=startBattle;startBattle=function(o){_sb(o);try{if(!BT||!BT.U)return;
 for(const u of BT.U){if(u.t>=4)continue;if(u.s===1)u.hp*=DB[DIFF];else if(DIFF===0)u.hp*=1.1;}
 if(DIFF!==1&&typeof TSd!=='undefined'&&TSd&&TSd[1]){TSd[1]=Object.assign({},TSd[1],{dm:TSd[1].dm.map(x=>x*DB[DIFF])});if(DIFF===0)TSd[0]=Object.assign({},TSd[0],{dm:TSd[0].dm.map(x=>x*1.08)});}}catch(e){}};}
if(typeof aiDeploy==='function'&&typeof formAll==='function'&&typeof selUnits==='function'){const _ad=aiDeploy;aiDeploy=function(){if(DIFF<2){_ad();return;}
 const us=selUnits(0,-1),n=us.length||1,c=us.filter(u=>u.t===2).length/n,r=us.filter(u=>u.t===1||u.t===3).length/n,i0=us.filter(u=>u.t===0).length/n;
 let f;if(c>.28)f='square';else if(r>.4)f='wedge';else if(i0>.55)f='moon';else f=Math.random()<.5?'double':'line';
 BT.aiForm=f;formAll(1,f,{x:BW/2,y:BH/2-140});};}
if(typeof nearEnemy==='function'){const _ne=nearEnemy;nearEnemy=function(u,U){
 if(u.s===1&&DIFF===0&&Math.random()<.35){const L=U.filter(e=>e.alive&&e.s!==1);if(L.length)return L[Math.floor(Math.random()*L.length)];}
 if(u.s!==1||DIFF<2)return _ne(u,U);let b=null,bd=1e12;const kS=DIFF===3?.5:.7,kR=DIFF===3?.7:.85;
 for(const e of U){if(!e.alive||e.s===u.s)continue;let d=(e.x-u.x)**2+(e.y-u.y)**2;if(e.hero)d*=.6;else if(e.t===4)d*=kS*kS;else if(e.t===1||e.t===3)d*=kR*kR;if(d<bd){bd=d;b=e;}}return b;};}
function aiCommit(o,q,n,Td){const f=[.4,.5,.6,.65][DIFF];if(DIFF<2)return T[o]*f;
 const D=effD(q,Math.max(Td,q<NEU?T[q]*.55:35),n),mult=1.3+(DIFF===3?.15:0),u=qOf(o)*ov(o)*sup(o,n)*DA[DIFF];
 const need=Math.pow(Math.max(.1,mult*D/Math.max(.1,u)),4/3);
 return Math.max(T[o]*.3,Math.min(T[o]*(DIFF===3?.85:.75),need));}
function aiAct(o,L,mb,pm){const byQ=new Map();
 for(let k=0;k<L.length;k+=2){const c=L[k],n=L[k+1];if(co[c]!==o)continue;const q=co[n];if(q===o||q===SEA)continue;
  if(q<NEU&&(pm||allied(o,q)))continue;if(q===me&&peace[o]>months)continue;
  let a=byQ.get(q);if(!a){a=[];byQ.set(q,a);}a.push(n);}
 if(!byQ.size)return;let best=null,bs=-1;
 for(const [q,ns] of byQ){const smp=[],m=Math.min(ns.length,5);for(let i=0;i<m;i++)smp.push(ns[Math.floor(Math.random()*ns.length)]);
  if(DIFF>=2&&q<NEU&&CAPC[q]>=0){let nb=ns[0],nd=1e9;const cx=CAPC[q]%W,cy=(CAPC[q]/W)|0,st=Math.max(1,(ns.length/40)|0);for(let i=0;i<ns.length;i+=st){const d=(ns[i]%W-cx)**2+(((ns[i]/W)|0)-cy)**2;if(d<nd){nd=d;nb=ns[i];}}smp.push(nb);}
  for(const n of smp){const Td=q===NEU?35:T[q]*.4,commit=aiCommit(o,q,n,Td);
   const ok=typeof aiOK==='function'?aiOK(o,q,n,commit,Td):commit>=Td*.9;if(!ok&&!(DIFF===0&&Math.random()<.3))continue;
   const ratio=effA(o,commit,n)/Math.max(.1,effD(q,Math.max(Td,q<NEU?T[q]*.55:35),n));
   let s=Math.pow(Math.max(.1,ratio),DIFF>=2?1.5:1);
   if(q===NEU)s*=DIFF>=3?.85:DIFF===2?.7:.6;
   if(q===me){s*=1+HB[DIFF];if(DIFF>=2&&ALY[o]>=0&&ALY[o]===COAL.b)s*=2;if(DIFF>=2&&cnt[me]/land>.3)s*=1.25;}
   if(q<NEU&&q!==me&&me>=0&&ALY[o]>=0&&ALY[o]===mb&&typeof HOST!=='undefined'&&HOST[q]>months)s*=1.6;
   if(q<NEU&&GRV[o][q]>months-36)s*=DIFF>=2?1.6:1.25;
   if(DIFF>=2&&q<NEU&&CAPC[q]>=0&&Math.hypot(n%W-CAPC[q]%W,((n/W)|0)-((CAPC[q]/W)|0))<12)s*=1.3;
   if(q<NEU&&T[q]<T[o]*.6)s*=1.15;
   s*=[.3+Math.random()*1.4,.6+Math.random()*.8,.9+Math.random()*.2,.97+Math.random()*.06][DIFF];
   if(s>bs){bs=s;best={q,n,commit,Td};}}}
 if(!best)return;const got=autoWar(o,best.q,best.n,best.commit,best.Td);
 if(best.q===me&&got>0){msg="⚠️ "+N[K[o]][0]+" hujum qildi: "+got+" hudud yo'qotildi";mt=Date.now()+5000;}}
aiTurn=function(){const fr=[];for(let i=0;i<NEU;i++)fr.push([]);BRD.fill(false);BFC.fill(-1);
 for(let c=0;c<co.length;c++){const o=co[c];if(o===SEA)continue;
  if(c%W<W-1){const q=co[c+1];if(q!==SEA&&q!==o){if(o<NEU)fr[o].push(c,c+1);if(q<NEU)fr[q].push(c+1,c);}}
  if(c+W<co.length){const q=co[c+W];if(q!==SEA&&q!==o){if(o<NEU)fr[o].push(c,c+W);if(q<NEU)fr[q].push(c+W,c);}}}
 if(me>=0)for(let o=0;o<NEU;o++){const L=fr[o];for(let k=0;k<L.length;k+=2)if(co[L[k+1]]===me){BRD[o]=true;BFC[o]=L[k];break;}}
 const mb=me>=0&&ALY[me]>=0?ALY[me]:-9,pm=typeof peaceMode!=='undefined'&&peaceMode;
 for(let o=0;o<NEU;o++){if(o===me||cnt[o]<=0||!fr[o].length||T[o]<60)continue;
  let acts=Math.random()<PA[DIFF]?1:0;if(acts&&DIFF>=2&&cnt[o]>150&&Math.random()<(DIFF===3?.5:.25))acts=2;
  for(let a=0;a<acts;a++)aiAct(o,fr[o],mb,pm);}};
const _tk=tick;tick=function(){const g0=gold,s0=silv,o0=oil;_tk();if(me<0||over)return;
 if(PM[DIFF]!==1){const f=(a,b)=>b>a?a+(b-a)*PM[DIFF]:b;gold=f(g0,gold);silv=f(s0,silv);oil=f(o0,oil);}
 const share=cnt[me]/land;
 if(DIFF>=2){
  if(months%6===0&&COAL.b<0&&months>=COAL.t&&share>(DIFF===3?.15:.2)){const L=[];for(let i=0;i<NEU;i++)if(i!==me&&cnt[i]>0&&BRD[i]&&ALY[i]<0&&!allied(me,i))L.push(i);
   L.sort((a,b)=>cnt[b]-cnt[a]);const m=L.slice(0,DIFF===3?4:3);
   if(m.length>=2){const b=nextBloc++;BN[b]='Koalitsiya (sizga qarshi)';m.forEach(i=>ALY[i]=b);COAL.b=b;COAL.s=months;COAL.t=months+60;
    const txt='🛡 Davlatlar sizning kuchayishingizdan xavotirda va sizga qarshi koalitsiya tuzdi: '+m.map(i=>N[K[i]][0]).join(', ');
    if(typeof dpCard==='function')dpCard('🛡 Koalitsiya!',txt,[['OK']]);else{msg=txt;mt=Date.now()+9000;}}}
  else if(COAL.b>=0&&(share<.1||(months-COAL.s>=36&&months%12===0&&Math.random()<.25))){for(let i=0;i<NEU;i++)if(ALY[i]===COAL.b)ALY[i]=-1;COAL.b=-1;COAL.t=months+24;msg='🕊 Sizga qarshi koalitsiya tarqaldi';mt=Date.now()+7000;}
  if(Math.random()<(DIFF===3?.4:.2)){const L=[];for(let i=0;i<NEU;i++)if(i!==me&&BRD[i]&&BFC[i]>=0&&cnt[i]>40)L.push(i);
   if(L.length){const i=L[Math.floor(Math.random()*L.length)],c=BFC[i];if(co[c]===i&&B.length<500&&!B.some(b=>Math.abs(b[0]%W-c%W)<=3&&Math.abs(((b[0]/W)|0)-((c/W)|0))<=3))B.push([c,0]);}}
 }
 if(DIFF===3&&typeof nkStrike==='function'&&typeof NUK!=='undefined'&&typeof REL!=='undefined'&&!(typeof peaceMode!=='undefined'&&peaceMode)&&Math.random()<.01){
  for(let i=0;i<NEU;i++){if(i===me||NUK[i]<=0||cnt[i]<=0||allied(i,me))continue;if(REL[i]<=-40&&tierOf(i)>=7){nkStrike(i,CAPC[me],false);break;}}}
 hud();};
const _in=intro;intro=function(i){COAL.b=-1;COAL.t=0;COAL.s=0;for(let j=0;j<NEU;j++)GRV[j]={};_in(i);
 for(let j=0;j<NEU;j++)T[j]=Math.round(T[j]*(j===i?[1.2,1,1,1][DIFF]:IM[DIFF]));
 msg+=" | 🎚 "+DN[DIFF];mt=Date.now()+9000;hud();};
const _huD=hud;hud=function(){_huD();if(me>=0&&Date.now()>=mt)info.textContent+=' | 🎚'+DI[DIFF];};
function setD(v,c){DIFF=v;try{localStorage.setItem('diffLv',v);}catch(e){}updBtn();note('🎚 Qiyinlik: '+DN[v]+' '+DI[v]);if(c!=null)panelOwn(c);hud();}
const _po=panelOwn;panelOwn=function(c){_po(c);const ex=pn.lastChild;pbtn('🎚 Qiyinlik: '+DN[DIFF]+' '+DI[DIFF],()=>setD((DIFF+1)%4,c));pn.insertBefore(pn.lastChild,ex);};
const _sv=save;save=function(){_sv();try{const k='d1775y'+E.y,sv=JSON.parse(localStorage.getItem(k));if(!sv)return;sv.diff=DIFF;sv.gr=GRV;sv.coal=COAL;localStorage.setItem(k,JSON.stringify(sv));}catch(e){}};
const _ld=load;load=function(sv){_ld(sv);if(sv.diff!=null){DIFF=+sv.diff;updBtn();}if(sv.gr)sv.gr.forEach((o,i)=>{GRV[i]=o||{};});if(sv.coal){COAL.b=sv.coal.b;COAL.t=sv.coal.t;COAL.s=sv.coal.s||0;}};
{const b=document.createElement('button');b.className='nb';b.style.background='#5a3a7a';
 const d=document.createElement('div');d.style.cssText='font-size:12px;opacity:.85;width:84%;margin:-2px auto 8px;text-align:left';
 updBtn=()=>{b.textContent='🎚 Qiyinlik: '+DN[DIFF]+' '+DI[DIFF];d.textContent=DEC[DIFF];};updBtn();
 b.onclick=()=>{DIFF=(DIFF+1)%4;try{localStorage.setItem('diffLv',DIFF);}catch(e){}updBtn();};
 menu.insertBefore(d,menu.children[2]);menu.insertBefore(b,menu.children[2]);}
})();
