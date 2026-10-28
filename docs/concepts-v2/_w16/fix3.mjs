import fs from 'node:fs';
let s=fs.readFileSync('p3.html','utf8');
const rep=(a,b)=>{ if(!s.includes(a)) throw new Error('missing '+a); s=s.replace(a,b); };
rep("if (en.isIntersecting) { en.target.classList.add('in'); apIO.unobserve(en.target); }","if (en.isIntersecting) { var ap = $('.ap', en.target); if (ap) ap.classList.add('in'); apIO.unobserve(en.target); }");
rep("}, { rootMargin: '0px 0px 15% 0px', threshold: 0.05 });\n      $$('.ap').forEach(function (ap) { if (!reduce) apIO.observe(ap); else ap.classList.add('in'); });","}, { rootMargin: '0px 0px 12% 0px', threshold: 0.1 });\n      $$('.apf').forEach(function (f) { if (!reduce) apIO.observe(f); else $('.ap', f).classList.add('in'); });");
fs.writeFileSync('p3.html',s);
