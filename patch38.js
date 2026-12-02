const fs=require('fs');
let s=fs.readFileSync('www/siege.js','utf8');
if(s.includes('S3D.attach')){console.log('siege.js allaqachon ulangan');}
else{
 const R=[
  ["function dr(){","function dr(){if(OV&&OV.d3&&OV.d3.on){OV.d3.draw();return;}"],
  ["if(close){if(OV){","if(close){if(OV){try{if(OV.d3&&OV.d3.dispose)OV.d3.dispose();}catch(e){}"],
  ["cv.onpointerdown=e=>{","if(window.S3D)try{S3D.attach(OV,{get b(){return BT},put,aim:(x,y)=>{BT.aim={x,y}},say,C:{WW,WH,WX,ZN,KX,KY,LYS,Y0,Y1,LIM}});}catch(e){console.log('3d',e);}\n cv.onpointerdown=e=>{"]
 ];
 for(const [a,b] of R){const n=s.split(a).length-1;if(n!==1){console.log('MOS KELMADI',n,a);process.exit(1);}s=s.replace(a,()=>b);}
 fs.writeFileSync('www/siege.js',s);console.log('siege.js ULANDI');
}
let e=fs.readFileSync('www/eras.js','utf8');
const a='<script src="perf.js"></script>';
if(e.includes('siege3d.js'))console.log('eras.js allaqachon ulangan');
else if(!e.includes(a)){console.log('eras.js: perf.js TOPILMADI');process.exit(1);}
else{fs.writeFileSync('www/eras.js',e.replace(a,'<script src="siege3d.js"></script>'+a));console.log('eras.js ULANDI');}
