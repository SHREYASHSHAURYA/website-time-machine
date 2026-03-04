let selectedMode = null;

const modes = document.querySelectorAll(".mode");

modes.forEach((btn) => {
  btn.onclick = () => {
    modes.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMode = btn.dataset.mode;
  };
});

document.getElementById("generate").onclick = async () => {
  const siteURL = document.getElementById("siteURL").value;
  const siteName = document.getElementById("siteName").value;
  const description = document.getElementById("description").value;
  const preview = document.getElementById("preview");

  if (!selectedMode) {
    preview.innerHTML =
      "<p style='padding:20px;color:red'>Select an era first.</p>";
    return;
  }

  if (
    (!siteURL || siteURL.trim() === "") &&
    (!siteName || siteName.trim() === "") &&
    (!description || description.trim() === "")
  ) {
    preview.innerHTML =
      "<p style='padding:20px;color:red'>Enter a URL or site information.</p>";
    return;
  }

  preview.innerHTML = "<p style='padding:20px'>Generating...</p>";

  document.getElementById("generate").disabled = true;
  document.getElementById("randomMode").disabled = true;
  document.getElementById("compareMode").disabled = true;

  try {
    const res = await fetch("/transform-site", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteURL,
        siteName,
        description,
        mode: selectedMode,
      }),
    });

    const data = await res.json();
    preview.innerHTML = data.html;

    preview.style.removeProperty("--site-primary");
    preview.style.removeProperty("--site-bg");

    if (typeof siteURL === "string" && siteURL.trim().length > 0) {
      if (data.primaryColor) {
        preview.style.setProperty("--site-primary", data.primaryColor);
      }

      if (data.backgroundColor) {
        preview.style.setProperty("--site-bg", data.backgroundColor);
      }
    }
  } catch (err) {
    preview.innerHTML =
      "<p style='padding:20px;color:red'>Generation failed.</p>";
  } finally {
    document.getElementById("generate").disabled = false;
    document.getElementById("randomMode").disabled = false;
    document.getElementById("compareMode").disabled = false;
  }
};

document.getElementById("copyHTML").onclick = () => {
  const preview = document.getElementById("preview");
  const button = document.getElementById("copyHTML");

  if (!preview.innerHTML || preview.innerHTML.trim() === "") {
    preview.innerHTML =
      "<p style='padding:20px;color:red'>Nothing to copy. Generate a site first.</p>";
    return;
  }

  const content = preview.innerHTML;

  const fullHTML = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Generated Site</title>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600&display=swap" rel="stylesheet">
</head>

<body>

${content}

</body>
</html>
`;

  navigator.clipboard.writeText(fullHTML);

  const originalText = button.innerText;

  button.innerText = "Copied!";
  button.disabled = true;

  setTimeout(() => {
    button.innerText = originalText;
    button.disabled = false;
  }, 1000);
};

document.getElementById("randomMode").onclick = () => {
  const modes = ["1996", "2008", "2015", "medieval", "cyberpunk", "2045"];

  const random = modes[Math.floor(Math.random() * modes.length)];

  selectedMode = random;

  document.getElementById("generate").click();
};
document.getElementById("compareMode").onclick = async () => {
  const siteURL = document.getElementById("siteURL").value;
  const siteName = document.getElementById("siteName").value;
  const description = document.getElementById("description").value;
  const preview = document.getElementById("preview");
  preview.innerHTML = "<p style='padding:20px'>Generating comparisons...</p>";

  if (
    (!siteURL || siteURL.trim() === "") &&
    (!siteName || siteName.trim() === "") &&
    (!description || description.trim() === "")
  ) {
    document.getElementById("preview").innerHTML =
      "<p style='padding:20px;color:red'>Enter a URL or site information.</p>";
    return;
  }

  document.getElementById("generate").disabled = true;
  document.getElementById("randomMode").disabled = true;
  document.getElementById("compareMode").disabled = true;

  const res = await fetch("/compare-sites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ siteURL, siteName, description }),
  });

  const data = await res.json();

  let html = '<div class="compareGrid">';

  for (const mode in data) {
    html += `
<div class="compareCard">
<div class="compareTitle">${mode}</div>
<div class="compareWrapper">
<iframe class="compareFrame"></iframe>
</div>
</div>
`;
  }

  html += "</div>";

  document.getElementById("preview").innerHTML = html;
  document.getElementById("generate").disabled = false;
  document.getElementById("randomMode").disabled = false;
  document.getElementById("compareMode").disabled = false;

  const frames = document.querySelectorAll(".compareFrame");

  let i = 0;
  for (const mode in data) {
    const frame = frames[i];

    frame.srcdoc = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600&display=swap" rel="stylesheet">
<style>
* { box-sizing: border-box; }
body { margin: 0; width: 1600px; overflow: hidden; }
</style>
</head>
<body>${data[mode]}</body>
</html>`;

    frame.onload = () => {
      const wrapper = frame.parentElement;
      const wrapperWidth = wrapper.offsetWidth;
      const contentHeight = frame.contentDocument.body.scrollHeight;
      const scale = wrapperWidth / 1600;
      const scaledHeight = Math.round(contentHeight * scale);

      frame.style.width = "1600px";
      frame.style.height = contentHeight + "px";
      frame.style.transformOrigin = "top left";
      frame.style.transform = `scale(${scale})`;
      frame.style.marginRight = `-${1600 - wrapperWidth}px`;
      frame.style.marginBottom = `-${contentHeight - scaledHeight}px`;
      wrapper.style.height = scaledHeight + "px";
    };

    i++;
  }
};
