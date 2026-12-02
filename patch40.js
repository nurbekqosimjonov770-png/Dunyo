const fs=require('fs');
let a=fs.readFileSync('www/army.js','utf8');
if(a.includes('ARX.draw'))console.log('army.js allaqachon tuzatilgan');
else{
 const A1="function drawArmy(c){if(me<0||!ARM.length)return;";
 if(a.split(A1).length!==2){console.log('MOS KELMADI: drawArmy');process.exit(1);}
 a=a.replace(A1,()=>"function drawArmy(c){if(window.ARX&&ARX.draw&&ARX.draw(c))return;if(me<0||!ARM.length)return;");
 const i=a.lastIndexOf('})();');
 if(i<0||a.slice(i+5).trim()!==''){console.log('MOS KELMADI: fayl oxiri');process.exit(1);}
 a=a.slice(0,i)+"try{window.ARX=Object.assign(window.ARX||{},{ARM:ARM,dispatch:dispatchArmy,route:armRoute,apos:apos,place:place,menu:armyMenu});}catch(e){console.log('ARX',e);}\n"+a.slice(i);
 fs.writeFileSync('www/army.js',a);console.log('army.js TUZATILDI');
}
let e=fs.readFileSync('www/eras.js','utf8');
for(const f of ['siege3d.js','siege.js']){const t='<script src="'+f+'"></script>';if(e.includes(t)){e=e.replace(t,'');console.log(f,'ajratildi');}}
const p='<script src="perf.js"></script>';
if(e.includes('field.js'))console.log('field.js allaqachon ulangan');
else{if(!e.includes(p)){console.log('perf.js TOPILMADI');process.exit(1);}e=e.replace(p,'<script src="field.js"></script>'+p);console.log('field.js ULANDI');}
fs.writeFileSync('www/eras.js',e);
