const {check}=require('./audit.cjs'),assert=require('node:assert/strict');
const rows=check('match','HAT-1\n mug-1\n0012\nBAG','HAT-1\nMUG-1\n12\nBag\nBAG');
assert.deepEqual(rows.map(x=>x.kind),['Exact','Near match','No match','Multiple']);
assert.deepEqual(rows.map(x=>x.review),[false,true,true,true]);
assert.equal(check('match','A B','AB')[0].kind,'No match');
assert.equal(check('match','A B','AB',true)[0].kind,'Near match');
assert.equal(check('match','A\n\nA','A')[1].line,3);
assert.throws(()=>check('single','x\n'.repeat(101)),/100/);
console.log('SKU tests passed');
