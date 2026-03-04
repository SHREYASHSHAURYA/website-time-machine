const rewrite = require("../engine/rewrite");

module.exports = function (siteName, description) {
  const headline = rewrite.web1996Headline(siteName);
  const tagline = rewrite.generateTagline(description);
  const nav = rewrite.web1996Nav().join(" | ");
  const cta = rewrite.generateCTA();

  return `
<div style="display:flex;align-items:center;justify-content:center;height:100%;min-height:400px">

<table border="1" width="700">
<tr>
<td align="center">

<h1>${headline}</h1>

<marquee>${tagline}</marquee>

<p>${nav}</p>

<p><b>${cta}</b></p>

<p>Best viewed in Netscape Navigator</p>

<p>Visitor Counter: 000123</p>

</td>
</tr>
</table>

</div>
`;
};
