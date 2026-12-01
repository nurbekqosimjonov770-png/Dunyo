(()=>{
const say=t=>{msg=t;mt=Date.now()+7000;hud();};
const R={rim:["Rim dini","🏛","pg"],zor:["Zardushtiylik","🔥","zr"],xr:["Xristianlik","✝","xr"],kat:["Katoliklik","✝","xr"],pra:["Pravoslavlik","☦","xr"],pro:["Protestantlik","✝","xr"],isl:["Islom (sunniy)","☪","is"],shi:["Islom (shia)","☪","is"],bud:["Buddizm","☸","bd"],hin:["Hinduizm","🕉","hn"],ten:["Tengrichilik","🌌","pg"],tra:["An'anaviy e'tiqod","🌿","pg"]};
const LV=[0,100,300,700,1500,3000];
let CU=0,UN=0,TEM=0,UNI=0,lm=typeof months==='number'?months:0;
function rid(i){
 const k=N[K[i]],lo=k[2],la=k[3],y=E.y,n=String(k[0]).toLowerCase();
 if(/vizant|moskva|rossiya|(^|\s)rus|gruz|serb|bolgar|yunon/.test(n))return y>=1054?"pra":"xr";
 if(/habash/.test(n))return "pra";
 if(/arman/.test(n))return "xr";
 if(y>=632&&/usmon|mamluk|abbos|umaviy|saljuq|seljuq|temur|boburiy|safaviy|xorazm|ayyub|g'aznav|somoniy/.test(n))return(y>=1501&&/safaviy/.test(n))?"shi":"isl";
 if(lo<-30)return y<1500?"tra":(la<30?"kat":"pro");
 if(lo>=110&&la<-8)return "tra";
 if(lo>=95)return(la>=43&&lo<125&&y<1300)?"ten":"bud";
 if(lo>=60&&lo<95&&la<30)return(lo<72&&y>=1000)?"isl":"hin";
 if(lo>=75&&lo<95&&la>=30)return(y>=1200&&lo<85)?"isl":"bud";
 if(lo>=33&&lo<44&&la>=3&&la<=14)return y>=330?"pra":"tra";
 if(lo>=25&&lo<75&&la>=10&&la<=(lo<50?42:50)){
  if(y<632){if(lo>=44)return "zor";if(la<28&&lo>=34)return "tra";return y>=313?"xr":"rim";}
  return(lo>=44&&lo<64&&la>=25&&la<=40&&y>=1501)?"shi":"isl";}
 if(la<35&&lo>-20&&lo<55){if(la>=15&&lo<25)return y>=700?"isl":(y>=313?"xr":"rim");return "tra";}
 if(lo>=50&&la>45){if(la<=52)return y>=1000?"isl":"ten";return(lo<60&&y>=1000)?"pra":"ten";}
 if(lo<5&&la<44&&y>=711&&y<1300)return "isl";
 if(y<313)return "rim";
 if(y<1000&&(la>=54||(lo>=20&&la>=48)))return "tra";
 if(y<1054)return "xr";
 if(y>=1517&&la>=50&&lo>-10&&lo<20)return "pro";
 return lo>=22?"pra":"kat";
}
const fam=i=>R[rid(i)][2];
const hostile=(a,b)=>(a==="xr"&&b==="is")||(a==="is"&&b==="xr");
const lvl=()=>LV.filter(x=>CU>=x).length-1;
const tn=()=>{const r=rid(me);return(r==="isl"||r==="shi")?["🕌","Masjid"]:(R[r][2]==="xr")?["⛪","Cherkov"]:r==="bud"?["🛕","Monastir"]:r==="hin"?["🛕","Ma'bad"]:r==="zor"?["🔥","Olovxona"]:r==="ten"?["🌌","Qurbongoh"]:["🏛","Ma'bad"];};
const un=()=>{const r=rid(me);return(r==="isl"||r==="shi")?"Madrasa":(E.y>=1088?"Universitet":"Kutubxona");};
const tc=()=>100+50*TEM,uc=()=>150+75*UNI;
function buildT(){
 if(TEM>=5){note("Ibodatxonalar chegaraga yetdi");return;}
 const c=tc();if(gold<c){note("Oltin yetmaydi ("+c+")");return;}
 gold-=c;TEM++;CU+=15;UN=Math.max(0,UN-5);say(tn()[0]+" "+tn()[1]+" qurildi");
}
function buildU(){
 if(UNI>=3){note("Bu bino chegaraga yetdi");return;}
 const c=uc();if(gold<c){note("Oltin yetmaydi ("+c+")");return;}
 gold-=c;UNI++;CU+=40;say("🎓 "+un()+" qurildi");
}
function menu(){
 if(me<0)return;
 const r=R[rid(me)],l=lvl(),nx=LV[l+1];
 dpCard(r[1]+" "+r[0],"Madaniyat: "+Math.floor(CU)+(nx?"/"+nx:"")+" (daraja "+l+"/5) | Norozilik: "+Math.floor(UN)+"/100 | "+tn()[1]+": "+TEM+"/5, "+un()+": "+UNI+"/3 | Daromad: +"+(l*2+TEM)+"💰 oyiga",
  [[tn()[0]+" "+tn()[1]+" qurish ("+tc()+"💰)",buildT],["🎓 "+un()+" qurish ("+uc()+"💰)",buildU],["Yopish",null]]);
}
function revolt(){
 dpCard("🔥 Diniy qo'zg'olon","Norozilik chegaradan oshdi: xalq qo'zg'olon qilmoqda.",
  [["Pul bilan tinchitish (100💰, yetmasa askar ketadi)",()=>{if(gold>=100)gold-=100;else T[me]=Math.max(1,T[me]*.9);UN=40;}],["Kuch bilan bostirish (-10% askar)",()=>{T[me]=Math.max(1,T[me]*.9);UN=45;}]]);
}
function event(){
 const f=R[rid(me)][2],y=E.y,P=[];
 P.push(["🎉 Diniy bayram","Xalq katta bayram o'tkazishni xohlamoqda.",[["Ajratish (60💰)",()=>{if(gold<60){note("Oltin yetmaydi");return;}gold-=60;CU+=25;UN=Math.max(0,UN-8);}],["Rad etish",()=>{UN=Math.min(100,UN+3);}]]]);
 P.push(["📖 Ruhoniylar bahsi","Olimlar va ruhoniylar o'rtasida bahs chiqdi.",[["Ruhoniylarni qo'llash (50💰)",()=>{if(gold<50){note("Oltin yetmaydi");return;}gold-=50;CU+=15;UN=Math.max(0,UN-4);}],["Erkin fikr",()=>{CU+=8;UN=Math.min(100,UN+2);}]]]);
 P.push(["⚡ Diniy ixtilof","Mamlakatda mazhablar o'rtasida ixtilof boshlandi.",[["Bostirish (40💰)",()=>{if(gold<40){note("Oltin yetmaydi");return;}gold-=40;UN=Math.max(0,UN-10);CU=Math.max(0,CU-10);}],["Bag'rikenglik",()=>{CU+=10;UN=Math.min(100,UN+4);}]]]);
 if((f==="xr"||f==="is")&&y>=1095&&y<=1300)P.push([f==="xr"?"✝ Salib yurishi chaqirig'i":"☪ Jihod chaqirig'i","Muqaddas urushga qo'shin yuborish so'ralmoqda.",[["Yuborish (-10% askar)",()=>{T[me]=Math.max(1,T[me]*.9);gold+=120;CU+=30;}],["Rad etish",()=>{UN=Math.min(100,UN+5);}]]]);
 const e=P[Math.floor(Math.random()*P.length)];dpCard(e[0],e[1],e[2]);
}
function mon(){
 const l=lvl();
 gold+=l*2+TEM;CU+=1+TEM*2+UNI*3;
 UN=Math.max(0,UN-(1+TEM*.5+l*.3));
 if(l>=3)T[me]*=1.002;
 if(UN>30)gold=Math.max(0,gold-Math.floor((UN-30)/5));
 if(UN>60)T[me]=Math.max(1,T[me]*.995);
 if(UN>80&&Math.random()<.2)revolt();
 else if(Math.random()<.012)event();
 const l2=lvl();if(l2>l)say("🎓 Madaniyat "+l2+"-darajaga ko'tarildi!");
}
const _tkD=tick;
tick=function(){_tkD();
 if(typeof months!=='number')return;
 if(months<lm){CU=0;UN=0;TEM=0;UNI=0;lm=months;}
 if(months-lm>24)lm=months;
 while(lm<months){lm++;if(me>=0)mon();}
};
const _cpD=capture;
capture=function(a,d,t,D){
 const n=_cpD.apply(this,arguments);
 try{if(a===me&&me>=0&&n&&d>=0&&d<NEU&&d!==me){const x=fam(d),y=fam(me);if(x!==y)UN=Math.min(100,UN+Math.min(8,n*.4)*(hostile(x,y)?1.5:1));}}catch(e){}
 return n;
};
const _poD=panelOwn;
panelOwn=function(c){_poD.apply(this,arguments);
 try{pbtn("📿 Din va madaniyat",()=>{if(typeof pn!=='undefined')pn.style.display="none";menu();});}catch(e){console.log("din",e);}
};
const _peD=panelEnemy;
panelEnemy=function(){_peD();
 try{if(!tgt||me<0)return;const d=tgt.d;if(d<0||d>=NEU||d===me)return;
  const r=R[rid(d)],a=R[rid(me)][2];
  pbtn(r[1]+" "+r[0],()=>note(a===r[2]?"Bir xil e'tiqod":hostile(a,r[2])?"Dushman dinlar: nizo xavfi yuqori":"Boshqa e'tiqod"));
 }catch(e){console.log("din",e);}
};
const _svD=save,_ldD=load;
save=function(){const r=_svD.apply(this,arguments);try{localStorage["dinD"+E.y]=JSON.stringify({m:me,CU,UN,TEM,UNI});}catch(e){}return r;};
load=function(){const r=_ldD.apply(this,arguments);
 try{const s=JSON.parse(localStorage["dinD"+E.y]||"null");if(s&&s.m===me){CU=s.CU||0;UN=s.UN||0;TEM=s.TEM||0;UNI=s.UNI||0;lm=months;}}catch(e){}
 return r;};
})();
