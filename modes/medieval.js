const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.medievalHeadline(siteName);
  const tagline = rewrite.medievalTagline(description);
  const nav = rewrite.medievalNav();
  const cta = rewrite.medievalCTA();

  return `
<div style="background:var(--site-bg,#f4ecd8);padding:40px;font-family:serif;box-sizing:border-box">

<div style="max-width:900px;width:100%;margin:auto;background:var(--site-bg,#fff7e0);border:3px solid var(--site-primary,#8b6f47);padding:30px;box-sizing:border-box">

<h1 style="text-align:center">${headline}</h1>

<p style="text-align:center;font-style:italic">${tagline}</p>

<hr>

<div style="text-align:center;margin:20px 0">

${nav.map((n) => `<span style="margin:0 15px">${n}</span>`).join("")}

</div>

<hr>

<div style="text-align:center;margin-top:30px">

<button style="background:var(--site-primary,#8b6f47);color:white;border:none;padding:12px 25px;font-size:16px">

${cta}

</button>

</div>

</div>

</div>
`;
};
