const express = require("express");
const path = require("path");
const cheerio = require("cheerio");
const { Agent } = require("undici");

const dispatcher = new Agent({
  connect: {
    rejectUnauthorized: false,
  },
});

const mode1996 = require("./modes/1996");
const mode2008 = require("./modes/2008");
const medieval = require("./modes/medieval");
const cyberpunk = require("./modes/cyberpunk");
const ai2045 = require("./modes/2045");
const startup2015 = require("./modes/2015");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/transform-site", async (req, res) => {
  let { siteURL, siteName, description, mode } = req.body;
  let content = "";
  let primaryColor = "#4da3ff";
  let backgroundColor = "#ffffff";

  if (description && description.trim() !== "") {
    content = description;
  }

  if (!content && siteName) {
    content = siteName;
  }

  if (siteURL && siteURL.trim() !== "") {
    if (!siteURL.startsWith("http")) siteURL = "https://" + siteURL;

    try {
      new URL(siteURL);
    } catch {
      return res.json({
        html: "<p>Invalid URL provided.</p>",
      });
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(siteURL, {
        dispatcher,
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        },
      });

      clearTimeout(timeout);

      if (!response.ok) {
        return res.json({
          html: "<p>Website could not be fetched.</p>",
        });
      }

      const html = await response.text();

      const $ = cheerio.load(html);
      const htmlColors = html.match(/#([0-9a-fA-F]{6})/g);
      if (htmlColors && htmlColors.length > 0) primaryColor = htmlColors[0];

      const styleColors = $("style")
        .text()
        .match(/#([0-9a-fA-F]{6})/g);
      if (styleColors && styleColors.length > 0) {
        primaryColor = styleColors[0];
      }

      const metaTheme = $('meta[name="theme-color"]').attr("content");
      if (metaTheme) {
        primaryColor = metaTheme;
      }

      const bodyStyle = $("body").attr("style");
      if (bodyStyle && bodyStyle.includes("background")) {
        const match = bodyStyle.match(/background[^:]*:\s*([^;]+)/i);
        if (match) backgroundColor = match[1];
      }

      let extracted = "";

      const title = $("title").text();
      const meta = $('meta[name="description"]').attr("content") || "";

      $("h1, h2").each((i, el) => {
        extracted += $(el).text() + " ";
      });

      $("main p")
        .slice(0, 5)
        .each((i, el) => {
          const text = $(el).text().trim();

          if (text.length > 40) {
            extracted += text + " ";
          }
        });
      const combined = `${meta} ${extracted}`.trim();
      if (!siteName && title) {
        siteName = title;
      }

      if (!combined) {
        return res.json({
          html: "<p>No readable content found on this page.</p>",
        });
      }

      const clean = combined.replace(/\s+/g, " ").trim();

      const LIMIT = 500;

      if (clean.length <= LIMIT) {
        content = clean;
      } else {
        let cut = clean.slice(0, LIMIT);

        const lastPeriod = cut.lastIndexOf(".");

        if (lastPeriod > 0) {
          content = cut.slice(0, lastPeriod + 1) + " Read more...";
        } else {
          content = cut + "...";
        }
      }
    } catch (err) {
      console.log("URL fetch failed:", err);
    }
  }
  let html = "";

  if (mode === "1996") html = mode1996(siteName, content);

  if (mode === "2008") html = mode2008(siteName, content);

  if (mode === "medieval") html = medieval(siteName, content);

  if (mode === "cyberpunk") html = cyberpunk(siteName, content);

  if (mode === "2045") html = ai2045(siteName, content);

  if (mode === "2015") html = startup2015(siteName, content);

  res.json({ html, primaryColor, backgroundColor });
});

app.post("/compare-sites", async (req, res) => {
  let { siteURL, siteName, description } = req.body;
  let content = "";

  if (description && description.trim() !== "") {
    content = description;
  }

  if (!content && siteName) {
    content = siteName;
  }

  if (siteURL && siteURL.trim() !== "") {
    if (!siteURL.startsWith("http")) siteURL = "https://" + siteURL;

    try {
      new URL(siteURL);
    } catch {
      return res.json({
        error: "Invalid URL",
      });
    }

    try {
      const response = await fetch(siteURL, {
        dispatcher,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        },
      });

      if (!response.ok) {
        return res.json({
          error: "Website could not be fetched",
        });
      }

      const html = await response.text();

      const $ = cheerio.load(html);

      let extracted = "";

      const title = $("title").text();
      const meta = $('meta[name="description"]').attr("content") || "";

      $("h1, h2").each((i, el) => {
        extracted += $(el).text() + " ";
      });

      $("main p")
        .slice(0, 5)
        .each((i, el) => {
          const text = $(el).text().trim();
          if (text.length > 40) {
            extracted += text + " ";
          }
        });

      const combined = `${meta} ${extracted}`.trim();

      if (!siteName && title) {
        siteName = title;
      }

      if (combined) {
        const clean = combined.replace(/\s+/g, " ").trim();
        const LIMIT = 500;

        if (clean.length <= LIMIT) {
          content = clean;
        } else {
          let cut = clean.slice(0, LIMIT);
          const lastPeriod = cut.lastIndexOf(".");
          if (lastPeriod > 0) {
            content = cut.slice(0, lastPeriod + 1) + " Read more...";
          } else {
            content = cut + "...";
          }
        }
      }
    } catch (err) {
      console.log("Compare URL fetch failed:", err);
    }
  }

  const results = {
    1996: mode1996(siteName, content),
    2008: mode2008(siteName, content),
    2015: startup2015(siteName, content),
    medieval: medieval(siteName, content),
    cyberpunk: cyberpunk(siteName, content),
    2045: ai2045(siteName, content),
  };

  res.json(results);
});

app.listen(3000, () => console.log("Server running"));
