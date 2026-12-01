(()=>{
const say=t=>{msg=t;mt=Date.now()+7000;hud();};
const SG=[];let lm=typeof months==='number'?months:0;
const sgBy=d=>SG.find(s=>s.d===d);
function ok(d){return me>=0&&d>=0&&d<NEU&&d!==me&&co[CAPC[d]]===d&&!allied(me,d)&&!(peace[d]>months);}
const nm=d=>N[K[d]][0];
function start(d){
 if(!ok(d)){say("Qamal qilib bo'lmaydi");return;}
 if(sgBy(d)){say("Qamal davom etmoqda");return;}
 const f=Math.floor(T[me]*.4);
 if(f<30){say("Qamal uchun qo'shin yetmaydi");return;}
 SG.push({d,f,food:10,F0:10,m:0});
 say("🏰 "+nm(d)+" poytaxti qamal qilindi: "+f+" askar");dirty=true;
}
function lift(s,t){const i=SG.indexOf(s);if(i>=0)SG.splice(i,1);say("🏳 "+nm(s.d)+": "+t);}
function win(s,h){
 const d=s.d;capture(me,d,CAPC[d],3);
 T[me]=Math.max(1,T[me]-s.f*(h?.05:.25));
 const i=SG.indexOf(s);if(i>=0)SG.splice(i,1);
 say("🏰 "+nm(d)+" poytaxti "+(h?"ochlikdan taslim bo'ldi":"shturm bilan olindi")+"!");dirty=true;
}
const pA=s=>s.f*(.6+.08*tierOf(me));
const pD=s=>T[s.d]*.3*2.2*(.5+.5*s.food/s.F0);
function assault(s){
 if(SG.indexOf(s)<0)return;
 const A=pA(s)*(.8+Math.random()*.4),D=pD(s)*(.8+Math.random()*.4);
 if(A>D){win(s,false);return;}
 const l=s.f*.6;T[me]=Math.max(1,T[me]-l);s.f-=l;T[s.d]=Math.max(1,T[s.d]*.9);
 say("💥 Shturm qaytarildi: "+Math.round(l)+" askar yo'qoldi");
 if(s.f<20)lift(s,"qo'shin tugadi");
}
function ask(s){
 const r=pA(s)/Math.max(1,pD(s)),ch=r>1.3?"yuqori":r>.9?"o'rta":"past";
 dpCard("🏰 "+nm(s.d)+" qamali","Qamal "+s.m+" oy. Oziq: "+s.food+" oy. Sizning kuchingiz: "+Math.round(s.f)+". Shturm imkoni: "+ch+".",
  [["⚔ Shturm",()=>assault(s)],["⏳ Kutish",null],["🏳 Qamalni olib tashlash",()=>lift(s,"qamal olib tashlandi")]]);
}
function mon(s){
 if(!ok(s.d)){lift(s,"qamal o'z-o'zidan tugadi");return;}
 s.m++;s.f=Math.min(s.f,Math.floor(T[me]));
 const w=[11,0,1].includes(((months%12)+12)%12)?2:1,l=s.f*.02*w;
 T[me]=Math.max(1,T[me]-l);s.f=Math.max(0,s.f-l);
 T[s.d]=Math.max(1,T[s.d]*.988);s.food--;
 if(s.f<20){lift(s,"qo'shin tugab qoldi");return;}
 if(s.food<=0){win(s,true);return;}
 if(s.m%3===0)ask(s);else say("🏰 "+nm(s.d)+" qamali: oziq "+s.food+" oy, kuch "+Math.round(s.f));
}
const _tkS=tick;
tick=function(){_tkS();
 if(typeof months!=='number')return;
 if(months<lm){SG.length=0;lm=months;}
 while(lm<months){lm++;for(const s of SG.slice())mon(s);}
};
const _peS=panelEnemy;
panelEnemy=function(){
 _peS();
 try{
  if(!tgt||me<0)return;
  const d=tgt.d;if(!ok(d))return;
  const tc=tgt.c,cp=CAPC[d];
  if(typeof tc==='number'&&Math.hypot(tc%W-cp%W,((tc/W)|0)-((cp/W)|0))>8)return;
  const s=sgBy(d);
  pbtn(s?"🏰 Qamal menyusi":"🏰 Poytaxtni qamal qilish",()=>{
   if(typeof pn!=='undefined')pn.style.display='none';tgt=null;s?ask(s):start(d);});
 }catch(e){console.log('siege',e);}
};
addEventListener('error',e=>{try{say("⚠ "+(e.filename||'').split('/').pop()+':'+e.lineno+' '+e.message);}catch(_){}});
})();
