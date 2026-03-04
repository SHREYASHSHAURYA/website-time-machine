const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.cyberpunkHeadline(siteName);
  const tagline = rewrite.cyberpunkTagline(description);
  const nav = rewrite.cyberpunkNav();
  const cta = rewrite.cyberpunkCTA();

  return `
<div style="background:#050505;color:var(--site-primary,#00ffcc);padding:40px;font-family:monospace;box-sizing:border-box">

<div style="max-width:900px;width:100%;margin:auto;border:1px solid var(--site-primary,#00ffcc);padding:30px;box-shadow:0 0 20px var(--site-primary,#00ffcc);box-sizing:border-box">

<h1 style="color:var(--site-primary,#00ffcc)">${headline}</h1>

<p style="color:#66ffe0">${tagline}</p>

<hr style="border-color:var(--site-primary,#00ffcc)">

<div style="margin:20px 0">

${nav.map((n) => `<span style="margin-right:20px;color:var(--site-primary,#00ffcc)">[${n}]</span>`).join("")}

</div>

<hr style="border-color:#00ffcc">

<p>connection status: unstable</p>

<button style="margin-top:20px;background:var(--site-primary,#00ffcc);color:black;border:none;padding:12px 20px;font-weight:bold">

${cta}

</button>

</div>

</div>
`;
};
