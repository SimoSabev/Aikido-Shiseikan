import fs from 'node:fs';
let p1=fs.readFileSync('p1.html','utf8');
let p2=fs.readFileSync('p2.html','utf8');
let p3=fs.readFileSync('p3.html','utf8');
const rep=(s,a,b)=>{ if(!s.includes(a)) throw new Error('missing: '+a.slice(0,60)); return s.replace(a,b); };
// css patches
p1=rep(p1,'.nx:last-child{border-bottom:1px solid var(--line)}','.next-list li:last-child .nx{border-bottom:1px solid var(--line)}');
p1=rep(p1,'.news summary{list-style:none;cursor:pointer;display:block;min-height:44px}','.news summary{list-style:none;cursor:pointer;min-height:44px}');
p1=rep(p1,'.main{min-width:0;outline:0}','.col,.main{min-width:0;outline:0}\nhtml:not(.js) .filters{display:none}');
p1=rep(p1,'  .news-head{grid-column:1/8}\n  .news-main{grid-column:1/9}\n  .news-ap{grid-column:9/13;grid-row:1/3}','  .news-head{grid-column:1/8;grid-row:1}\n  .news-main{grid-column:1/9;grid-row:2}\n  .news-ap{grid-column:9/13;grid-row:1/3}');
// content patches
p2=rep(p2,'      <p class="sub">Фирми, които подкрепят доджото.</p>\n','');
p2=rep(p2,'<p class="hint">Три полета. Отнема минута.</p>','<p class="hint">Име, телефон и възраст. Останалото по желание.</p>');
p2=rep(p2,'<p>Айкидо (<span lang="ja">合氣道</span>) се учи с уважение към партньора, към учителя и към залата. Няколко думи, които ще чуете.</p>','<p>Няколко думи от залата, които ще чуете. Айкидо на японски се пише <span lang="ja">合氣道</span>.</p>');
// script into head
const script=p3.slice(0,p3.indexOf('</body>')).trim();
p1=p1.replace(/<\/head>\s*$/,'');
const out=p1+script+'\n</head>\n'+p2+'</body>\n</html>\n';
fs.writeFileSync('../concepts/16-fener.html',out);
console.log(out.length);
