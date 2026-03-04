const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.startup2015Headline(siteName);
  const tagline = rewrite.generateTagline(description);
  const nav = rewrite.startup2015Nav();
  const cta = "Get Started";

  return `
<div style="background:var(--site-bg,#f5f7fa);padding:60px;font-family:Arial">

<div style="max-width:900px;margin:auto">

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:50px">

<h2>${siteName}</h2>

<div>
${nav.map((n) => `<span style="margin-left:20px;color:#555">${n}</span>`).join("")}
</div>

</div>

<div style="text-align:center">

<h1 style="font-size:42px">${headline}</h1>

<p style="color:#666;font-size:18px;margin-top:10px">${tagline}</p>

<button style="margin-top:30px;background:var(--site-primary,#4CAF50);color:white;border:none;padding:15px 35px;font-size:18px;border-radius:6px">

${cta}

</button>

</div>

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:60px">

<div style="background:var(--site-bg,#ffffff);padding:25px;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,0.08)">
<h3>Fast</h3>
<p>Lightning fast platform access</p>
</div>

<div style="background:white;padding:25px;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,0.08)">
<h3>Reliable</h3>
<p>Trusted by thousands of users</p>
</div>

<div style="background:white;padding:25px;border-radius:8px;box-shadow:0 4px 15px rgba(0,0,0,0.08)">
<h3>Scalable</h3>
<p>Infrastructure built for growth</p>
</div>

</div>

</div>

</div>
`;
};
