const fs=require('fs');let e=fs.readFileSync('www/eras.js','utf8');
const m=/document\.write\('([^']*)'\)/.exec(e);if(!m){console.log('TOPILMADI: eras.js');process.exit(1);}
let s=m[1];const pt='<script src="perf.js"></script>',had=s.includes(pt);
if(had)s=s.split(pt).join('');
if(!s.includes('diff.js'))s+='<script src="diff.js"></script>';
if(had)s+=pt;
e=e.replace(m[0],()=>"document.write('"+s+"')");fs.writeFileSync('www/eras.js',e);console.log('TAYYOR');
