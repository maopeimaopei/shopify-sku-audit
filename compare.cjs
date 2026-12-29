'use strict';
const fs=require('node:fs'), {check}=require('./audit.cjs');
const [supplier,store]=process.argv.slice(2);
if(!supplier||!store){console.error('Usage: node compare.cjs supplier.txt store.txt');process.exitCode=1}
else try{
 const read=f=>fs.readFileSync(f,'utf8').replace(/^\ufeff/,'');
 const results=check('match',read(supplier),read(store));
 if(!results.length)throw Error('Both lists need data.');
 const issues=results.filter(row=>row.review).map(r=>({line:r.line,reason:r.kind,notes:r.notes,candidateLines:r.matches.map(m=>m.line)}));
 console.log(JSON.stringify({rows:results.length,needsReview:issues.length,issues},null,2));
}catch(e){console.error(e.message);process.exitCode=1}
