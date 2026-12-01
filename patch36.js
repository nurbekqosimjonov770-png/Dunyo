const fs=require('fs');
let s=fs.readFileSync('www/eras.js','utf8');
const a='<script src="perf.js"></script>';
if(!s.includes(a)){console.log('TOPILMADI');process.exit(1);}
if(s.includes('siege.js')){console.log('Allaqachon ulangan');process.exit(0);}
fs.writeFileSync('www/eras.js',s.replace(a,'<script src="siege.js"></script>'+a));
console.log('ULANDI');
