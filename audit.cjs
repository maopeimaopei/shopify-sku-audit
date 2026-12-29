'use strict';
// All rows keep their original position. No numeric coercion of identifiers.
function lines(text) {
  if(text.length>100000) throw Error('Use a smaller sample (100,000 characters per list).');
  const rows=text.split(/\r\n?|\n/);
  if(rows.at(-1)==='') rows.pop();
  if(rows.length>100) throw Error('Limit exceeded. Paste up to 100 lines per list. No partial results shown.');
  return rows.map((value,i)=>({line:i+1,value})).filter(r=>r.value!=='');
}
function group(rows,key) {
  const map=new Map();
  for(const r of rows) {
    const k=key(r.value);
    if(!map.has(k)) map.set(k,[]);
    map.get(k).push(r);
  }
  return map;
}
function flags(v) {
  const s=v.trim(),a=[];
  if(!s) return ['Whitespace only'];
  if(s!==v) a.push('Leading or trailing whitespace');
  if(/^0\d+$/.test(s)) a.push('Preserve leading zeros');
  if(/^[+-]?(?:\d+\.?\d*|\.\d+)e[+-]?\d+$/i.test(s)) a.push('Possible scientific notation');
  if(/^\d{16,}$/.test(s)) a.push('Long numeric ID — compare with the source');
  if(/[\u200b-\u200d\ufeff]/.test(v)) a.push('Invisible character');
  return a;
}
function check(mode,a,b='',internal=false) {
  const input=lines(a),ref=mode==='single'?[]:lines(b);
  if(!input.length||(!ref.length&&mode!=='single')) return [];
  if([...input,...ref].some(r=>r.value.includes('\t'))) throw Error('Paste one column at a time. A tab may separate two spreadsheet columns.');
  const key=v=>internal?v.toLowerCase().replace(/\s+/gu,''):v.trim().toLowerCase();
  const digit=v=>/^\d+$/.test(v)?v.replace(/^0+(?=\d)/,''):v;
  const index=group(mode==='single'?input:ref,mode==='zero'?digit:key);
  const duplicates=group(input,v=>v);
  return input.map(r=>{
    const v=r.value, notes=flags(v);
    const same=duplicates.get(v);
    if(same.length>1) notes.push('Repeated on lines '+same.map(x=>x.line).join(', '));
    let matches=index.get(mode==='zero'?digit(v):key(v))||[];
    let kind;
    if(!v.trim()){kind='Invalid';matches=[]}
    else if(mode==='single'){
      matches=matches.filter(x=>x.line!==r.line);
      kind=same.length>1?'Duplicate':matches.length?'Near duplicate':notes.length?'Warning':'Clear';
    }else if(matches.length>1) kind='Multiple';
    else if(!matches.length)kind='No match';
    else if(matches[0].value===v)kind='Exact';
    else if(mode==='zero')kind='Check zeros';
    else {
      kind='Near match';
      const other=matches[0].value;
      notes.push(v.toLowerCase()===other.toLowerCase()?'Case only':v.replace(/\s/g,'')===other.replace(/\s/g,'')?'Whitespace only':'Case + whitespace');
    }
    if(kind==='Multiple')notes.push('Ambiguous — check each candidate');
    if(kind==='Check zeros') notes.push('Verify the original ID before editing');
    return {...r,kind,notes,matches,review:!['Exact','Clear'].includes(kind)||notes.length>0};
  });
}
module.exports={check};
