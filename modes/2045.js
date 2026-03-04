const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.aiHeadline(siteName);
  const tagline = rewrite.aiTagline(description);
  const nav = rewrite.aiNav();
  const cta = rewrite.aiCTA();

  return `
<div style="background:var(--site-bg,#020617);color:#e2e8f0;padding:50px;font-family:Orbitron,Arial">

<div style="max-width:1100px;margin:auto">

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:40px">

<h2 style="color:var(--site-primary,#38bdf8)">${siteName}</h2>

<div>
${nav.map((n) => `<span style="margin-left:25px;color:#94a3b8">${n}</span>`).join("")}
</div>

</div>


<div style="background:linear-gradient(135deg,var(--site-primary,#38bdf8),#020617);padding:35px;border-radius:14px;border:1px solid #1e293b;box-shadow:0 0 25px rgba(56,189,248,0.25)">

<h1 style="font-size:40px;color:#38bdf8">${headline}</h1>

<p style="color:#94a3b8;font-size:18px">${tagline}</p>

</div>


<div style="margin-top:25px;background:#020617;border:1px solid #1e293b;padding:20px;border-radius:10px;display:flex;justify-content:space-between">

<div>

<b style="color:#38bdf8">AI ASSISTANT ONLINE</b>

<p style="color:#64748b">Neural optimization systems active</p>

</div>

<div style="color:#22c55e">
SYSTEM STATUS: STABLE
</div>

</div>


<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px">

${nav
  .map(
    (n) => `
<div style="background:var(--site-bg,#0f172a);border:1px solid #1e293b;padding:30px;border-radius:12px;box-shadow:0 0 15px rgba(56,189,248,0.15)">

<h3 style="color:#38bdf8">${n}</h3>

<p style="color:#94a3b8">Autonomous module access</p>

<div style="margin-top:15px;height:6px;background:#1e293b;border-radius:6px">

<div style="width:80%;height:6px;background:#38bdf8;border-radius:6px"></div>

</div>

</div>
`,
  )
  .join("")}

</div>


<div style="margin-top:40px;text-align:center">

<button style="background:linear-gradient(135deg,var(--site-primary,#38bdf8),#6366f1);border:none;color:white;padding:16px 40px;font-size:18px;border-radius:10px;box-shadow:0 0 20px rgba(56,189,248,0.4)">

${cta}

</button>

</div>

</div>

</div>
`;
};
