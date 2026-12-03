const fs=require('fs');
let e=fs.readFileSync('www/eras.js','utf8');
const p='<script src="perf.js"></script>';
if(e.includes('fbat.js'))console.log('fbat.js allaqachon ulangan');
else{if(!e.includes(p)){console.log('perf.js TOPILMADI');process.exit(1);}
 fs.writeFileSync('www/eras.js',e.replace(p,'<script src="fbat.js"></script>'+p));console.log('fbat.js ULANDI');}
let f=fs.readFileSync('www/field.js','utf8');
if(f.includes('FBAT'))console.log('field.js allaqachon tuzatilgan');
else{
 const re=/(for\(const a of ARM\)\{\n\s*const p=X\.apos\(a\);if\(!p\)continue;)/;
 if(!re.test(f)){console.log('MOS KELMADI: field.js');process.exit(1);}
 f=f.replace(re,m=>m+"if(window.FBAT&&FBAT.arm===a)continue;");
 fs.writeFileSync('www/field.js',f);console.log('field.js TUZATILDI');
}
