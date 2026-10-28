"""One-off: extends the gallery template copied from round one with font and colour lines.
Usage: python docs/concepts-v2/tools/patch-template.py
"""
import re

P = "docs/concepts-v2/index.template.html"
s = open(P, encoding="utf-8").read()
s = s.replace("<title>Шисейкан: 20 концепции</title>", "<title>Шисейкан: 20 концепции v2</title>")
s = s.replace(
    '<span class="name"></span><span class="tag"></span></span>',
    '<span class="name"></span><span class="tag"></span><span class="spec"></span></span>',
)
s = s.replace(
    'b.querySelector(".tag").textContent = c.tagline;',
    'b.querySelector(".tag").textContent = c.tagline;\n  b.querySelector(".spec").textContent = [c.fonts, c.colors].filter(Boolean).join(" · ");',
)
s = s.replace(
    'document.getElementById("vtag").textContent = c.tagline;',
    'document.getElementById("vtag").textContent = c.tagline + (c.fonts ? " Шрифтове: " + c.fonts + "." : "") + (c.colors ? " Цветове: " + c.colors + "." : "");',
)
m = re.search(r"\.tag\s*\{[^}]*\}", s)
if m and ".spec {" not in s:
    s = s.replace(m.group(0), m.group(0) + "\n.spec { display: block; font-size: 0.75rem; color: var(--soft); margin-top: 2px; }")
open(P, "w", encoding="utf-8").write(s)
print("patched", bool(m))
