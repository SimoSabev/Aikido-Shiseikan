import fs from 'node:fs';
let s=fs.readFileSync('p1.html','utf8');
let a=s.indexOf('.nav{flex:1 0 100%}');
let b=s.indexOf('.rail-foot .meta{');
s=s.slice(0,a)+`.sheet{flex:1 0 100%}
.js .sheet{display:none}
.js .rail.open .sheet{display:block;position:absolute;left:0;right:0;top:100%;background:var(--night);border-bottom:1px solid var(--line);padding:6px 16px 20px;max-height:calc(100dvh - 64px);overflow:auto}
.nav a{display:flex;align-items:center;min-height:52px;font:500 28px/1.2 var(--serif);color:var(--text);text-decoration:none;border-bottom:1px solid var(--line)}
.nav a[aria-current]{color:var(--sky)}
.rail-foot{display:flex;flex-direction:column;gap:10px;padding-top:18px}
`+s.slice(b);
let l1=s.indexOf('  .nav,.js .nav{display:block;flex:0 0 auto;margin-top:26px}\n');
s=s.replace('  .nav,.js .nav{display:block;flex:0 0 auto;margin-top:26px}\n','  .sheet,.js .sheet,.js .rail.open .sheet{display:contents}\n  .nav{margin-top:26px}\n');
let x=s.indexOf('  .rail-foot,.js .rail-foot');
let y=s.indexOf('\n',x);
s=s.slice(0,x)+'  .rail-foot{margin-top:auto;padding-top:16px}'+s.slice(y);
fs.writeFileSync('p1.html',s);
