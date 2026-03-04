const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.web2008Headline(siteName);
  const tagline = rewrite.generateTagline(description);
  const nav = rewrite.web2008Nav();
  const cta = rewrite.web2008CTA();

  return `
<div style="font-family:Arial;background:var(--site-bg,#e6f0ff);padding:20px;box-sizing:border-box">

<div style="max-width:900px;width:100%;margin:auto;background:var(--site-bg,#ffffff);border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.2)">

<div style="background:linear-gradient(var(--site-primary,#4da3ff),#1e70d1);color:white;padding:20px;border-radius:8px 8px 0 0">

<h1>${siteName}</h1>

</div>

<div style="display:flex">

<div style="width:200px;background:#f4f7ff;padding:20px">

${nav.map((n) => `<p>${n}</p>`).join("")}

</div>

<div style="flex:1;padding:20px">

<h2>${headline}</h2>

<p>${tagline}</p>

<div style="background:#f0f6ff;border-radius:6px;padding:15px;margin-top:20px">

<b>Featured</b>

<p>Explore our latest offerings and updates.</p>

</div>

<button style="margin-top:20px;background:linear-gradient(var(--site-primary,#6cc0ff),#1a73e8);border:none;color:white;padding:12px 20px;border-radius:6px;font-size:16px">

${cta}

</button>

</div>

</div>

</div>

</div>
`;
};
