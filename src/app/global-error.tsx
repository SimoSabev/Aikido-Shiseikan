"use client";

import { t } from "@/lib/i18n";
import { dojo } from "@/lib/site";

/** The v25 tokens and the few rules this page needs, inline: no site CSS reaches it. */
const CSS = `
:root{--blue:#00589a;--blue-d:#004a84;--wave:#0088c0;--ink:#0e1c2b;--ink2:#3b4958;--tint2:#e3edf4;--line:#d4e1eb;--rb:14px}
*{box-sizing:border-box;margin:0}
body{min-height:100vh;display:grid;justify-items:center;align-content:start;padding:clamp(64px,12vh,128px) clamp(20px,5vw,64px) 48px;background:#fff;color:var(--ink);font:400 18px/1.6 "Fira Sans","Segoe UI",system-ui,sans-serif}
main{width:100%;max-width:40em}
.logo{display:block;width:auto;height:96px;margin-bottom:32px}
section:first-of-type{border-top:1px solid var(--ink)}
section{padding-top:32px}
section+section{margin-top:48px;padding-top:32px;border-top:1px solid var(--line)}
h1,h2{font:700 clamp(28px,2vw + 18px,40px)/1.15 Montserrat,"Segoe UI",system-ui,sans-serif}
p{margin-top:12px;color:var(--ink2)}
.a{display:flex;flex-wrap:wrap;gap:12px 16px;margin-top:24px}
.b{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 27px;border:1px solid transparent;border-radius:var(--rb);font-family:inherit;font-size:17px;font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}
.b1{background:var(--blue);color:#fff}
.b1:hover{background:var(--blue-d)}
.b2{background:var(--tint2);color:var(--blue)}
.b2:hover{background:var(--line);color:var(--blue-d)}
:focus-visible{outline:2px solid var(--wave);outline-offset:2px}
@media (max-width:760px){.b{width:100%}.logo{height:80px;margin-bottom:24px}}
`;

/**
 * The last resort, when a root layout itself fails: it replaces the whole document, so it carries
 * its own <html>, the v25 tokens inline (no site CSS, no web fonts) and both languages, since the
 * layout that knew the language is the part that failed. The logo, then the retry button and the phone.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const bg = t("bg").error;
  const en = t("en").error;
  return (
    <html lang="bg">
      <head>
        <title>{bg.documentTitle}</title>
        <meta name="robots" content="noindex" />
        <style>{CSS}</style>
      </head>
      <body>
        <main>
          {/* the original logo artwork as a plain image: the image optimizer may be part of what failed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/media/v25/brand/logo-full-240.webp" width={240} height={269} alt={dojo.name} />
          <section>
            <h1>{bg.title}</h1>
            <p>{bg.body}</p>
            <div className="a">
              <button className="b b1" type="button" onClick={retry}>
                {bg.retry}
              </button>
              <a className="b b2" href={dojo.phoneHref}>{`${bg.call} ${dojo.phone}`}</a>
            </div>
          </section>
          <section lang="en">
            <h2>{en.title}</h2>
            <p>{en.body}</p>
            <div className="a">
              <button className="b b1" type="button" onClick={retry}>
                {en.retry}
              </button>
              <a className="b b2" href={dojo.phoneHref}>{`${en.call} ${dojo.phone}`}</a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
