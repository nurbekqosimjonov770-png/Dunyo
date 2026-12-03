const fs=require('fs');
let a=fs.readFileSync('www/aiarmy.js','utf8');
if(a.includes('dy=-16;dy<=16'))console.log('aiarmy.js allaqachon tuzatilgan');
else{
 const R=[["a.cool=months+3","a.cool=months+1"],["dy=-12;dy<=12","dy=-16;dy<=16"],["dx=-12;dx<=12","dx=-16;dx<=16"],["rt.length>24","rt.length>40"]];
 for(const [x,y] of R){const n=a.split(x).length-1;if(n!==1){console.log('MOS KELMADI',n,x);process.exit(1);}a=a.replace(x,()=>y);}
 fs.writeFileSync('www/aiarmy.js',a);console.log('aiarmy.js TUZATILDI');
}
