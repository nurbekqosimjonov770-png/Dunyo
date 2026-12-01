const fs=require('fs');
const acorn=require(process.env.HOME+'/tools/node_modules/acorn');
const order=[...fs.readFileSync('www/eras.js','utf8').matchAll(/src="([\w.]+\.js)"/g)].map(m=>m[1]);
const all=['map.js','eras2.js','eras3.js','eras4.js','eras5.js','eras.js',...order,'art.js']
 .filter((f,i,a)=>a.indexOf(f)===i&&fs.existsSync('www/'+f));
const names=p=>{if(!p)return[];
 if(p.type==='Identifier')return[p.name];
 if(p.type==='ObjectPattern')return p.properties.flatMap(q=>names(q.value||q.argument));
 if(p.type==='ArrayPattern')return p.elements.flatMap(names);
 if(p.type==='AssignmentPattern')return names(p.left);
 if(p.type==='RestElement')return names(p.argument);
 return[];};
const seen={};let bad=0;const zero=[];
for(const f of all){
  let ast;
  try{ast=acorn.parse(fs.readFileSync('www/'+f,'utf8'),{ecmaVersion:'latest',sourceType:'script'});}
  catch(e){console.log('PARSE',f,e.message);continue;}
  let n=0;
  for(const s of ast.body){
    const ds=[];
    if(s.type==='VariableDeclaration')s.declarations.forEach(d=>names(d.id).forEach(x=>ds.push([x,s.kind])));
    else if(s.type==='FunctionDeclaration')ds.push([s.id.name,'function']);
    else if(s.type==='ClassDeclaration')ds.push([s.id.name,'class']);
    for(const [x,k] of ds){
      n++;
      const lex=k==='const'||k==='let'||k==='class';
      for(const [pf,pk] of seen[x]||[]){
        const plex=pk==='const'||pk==='let'||pk==='class';
        if(lex||plex){bad++;console.log('XATO',x,pf+':'+pk,'->',f+':'+k);}
      }
      (seen[x]=seen[x]||[]).push([f,k]);
    }
  }
  if(!n)zero.push(f);
}
console.log('Tepa ko\'lamda e\'lonsiz (IIFE?):',zero.join(' '));
console.log(bad+' ta haqiqiy to\'qnashuv');
