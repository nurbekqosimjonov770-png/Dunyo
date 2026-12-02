const fs=require('fs');
let g=fs.readFileSync('www/game.js','utf8');
if(g.includes('imageSmoothingEnabled=!(c>=6)'))console.log('game.js allaqachon tuzatilgan');
else{
 const R=[["cx.imageSmoothingEnabled=true;","cx.imageSmoothingEnabled=!(c>=6);"],["Math.min(16,Math.max(1,sc*k))","Math.min(40,Math.max(1,sc*k))"]];
 for(const [a,b] of R){const n=g.split(a).length-1;if(n!==1){console.log('MOS KELMADI',n,a);process.exit(1);}g=g.replace(a,()=>b);}
 fs.writeFileSync('www/game.js',g);console.log('game.js TUZATILDI');
}
let e=fs.readFileSync('www/eras.js','utf8');
const a='<script src="perf.js"></script>';
if(e.includes('zoom.js'))console.log('eras.js allaqachon ulangan');
else if(!e.includes(a)){console.log('perf.js TOPILMADI');process.exit(1);}
else{fs.writeFileSync('www/eras.js',e.replace(a,'<script src="zoom.js"></script>'+a));console.log('eras.js ULANDI');}
