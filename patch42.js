const fs=require('fs');
let a=fs.readFileSync('www/army.js','utf8');
if(a.includes('armSum:(typeof'))console.log('army.js allaqachon tuzatilgan');
else{
 const k='menu:armyMenu}';
 if(a.split(k).length!==2){console.log('MOS KELMADI: army.js');process.exit(1);}
 a=a.replace(k,()=>"menu:armyMenu,reserve:(typeof reserve==='function'?reserve:null),armSum:(typeof armSum==='function'?armSum:null)}");
 fs.writeFileSync('www/army.js',a);console.log('army.js TUZATILDI');
}
let f=fs.readFileSync('www/fbat.js','utf8');
if(f.includes('get on()'))console.log('fbat.js allaqachon tuzatilgan');
else{
 const k='window.FBAT={get arm(){return FB&&FB.o.arm;}};';
 if(f.split(k).length!==2){console.log('MOS KELMADI: fbat.js');process.exit(1);}
 f=f.replace(k,()=>"window.FBAT={get arm(){return FB&&FB.o.arm;},get on(){return !!FB;}};");
 fs.writeFileSync('www/fbat.js',f);console.log('fbat.js TUZATILDI');
}
let e=fs.readFileSync('www/eras.js','utf8');
const p='<script src="perf.js"></script>';
if(e.includes('aiarmy.js'))console.log('aiarmy.js allaqachon ulangan');
else{if(!e.includes(p)){console.log('perf.js TOPILMADI');process.exit(1);}
 fs.writeFileSync('www/eras.js',e.replace(p,'<script src="aiarmy.js"></script>'+p));console.log('aiarmy.js ULANDI');}
