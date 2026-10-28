import fs from 'node:fs';
let s=fs.readFileSync('p1.html','utf8');
const rep=(a,b)=>{ if(!s.includes(a)) throw new Error('missing '+a); s=s.replace(a,b); };
rep('  .hero-copy>*{animation:rise','  html.js .hero-copy>*{animation:rise');
rep('.brand{display:block;background:#e8f1f7;padding:6px 10px;border-radius:2px}','.brand{display:block;background:#e8f1f7;padding:8px 10px;border-radius:2px}');
rep('.contact dl div{display:grid;grid-template-columns:120px 1fr;','.contact dl div{display:grid;grid-template-columns:100px minmax(0,1fr);');
rep('.contact dd a{display:inline-flex;align-items:center;min-height:44px}','.contact dd a{display:inline-flex;align-items:center;min-height:44px;overflow-wrap:anywhere}');
fs.writeFileSync('p1.html',s);
