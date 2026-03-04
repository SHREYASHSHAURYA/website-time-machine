# Website Time Machine

Website Time Machine is a web application that reimagines modern websites in different eras of the internet and speculative futures. By providing a website URL or a short description, the system extracts key information and generates alternate versions of the site styled as different time periods.

The goal of the project is to demonstrate how interface design, layout patterns, and web aesthetics evolved across decades.

---

## Features

### Era Transformations

Generate a themed version of a site in different web eras:

- **1996** – Early web design with tables, marquees, and basic HTML styling
- **2008** – Web 2.0 layouts with sidebars and gradient UI
- **2015** – Startup landing page style with modern minimal design
- **Medieval** – A parchment-inspired themed interface
- **Cyberpunk** – Neon terminal-style futuristic UI
- **2045** – AI-optimized futuristic interface

---

### URL Content Extraction

If a website URL is provided, the server:

- Fetches the page HTML
- Extracts key information such as:
  - Page title
  - Meta description
  - Headings (`h1`, `h2`)
  - Main paragraph content
- Cleans and truncates the extracted text to a safe length

This content is then used to generate era-based versions of the site.

---

### Visual Style Adaptation

For URL inputs, the server also attempts to detect visual styling from the page:

- Primary color extraction from page styles
- Theme color detection from metadata
- Background color detection from inline styles

These colors are used to slightly align generated layouts with the original site's visual identity.

---

### Compare Mode

Compare Mode generates **all era designs at once** in a grid layout using embedded preview frames.  
This allows users to visually compare how the same content appears across different web eras.

---

### Random Mode

Random Mode automatically selects a random era and generates the page.

---

### Copy HTML

Users can copy the generated layout as a standalone HTML file containing:

- Basic HTML structure
- Required fonts
- The generated layout content

This allows the result to be saved or shared easily.

---

## Tech Stack

### Backend

- Node.js
- Express
- Cheerio (HTML parsing)
- Undici Fetch (Node native fetch)

### Frontend

- Vanilla JavaScript
- HTML
- CSS

No frontend frameworks are used.

---

## Project Structure

```
website-time-machine
│
├── server.js
│
├── modes
│   ├── 1996.js
│   ├── 2008.js
│   ├── 2015.js
│   ├── medieval.js
│   ├── cyberpunk.js
│   └── 2045.js
│
├── engine
│   └── rewrite.js
│
├── public
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```
git clone https://github.com/yourusername/website-time-machine.git
cd website-time-machine
```

Install dependencies:

```
npm install
```

---

## Running the Project

Start the server:

```
node server.js
```

The server will start on:

```
http://localhost:3000
```

Open this URL in a browser to use the application.

---

## How It Works

### Step 1 — Input

The user provides one or more of the following:

- Website URL
- Site name
- Description

At least one field must be provided.

---

### Step 2 — Content Extraction

If a URL is provided:

1. The server fetches the webpage.
2. HTML is parsed using Cheerio.
3. Text content is extracted.
4. Content is cleaned and limited to 500 characters.

---

### Step 3 — Layout Generation

Based on the selected era, the server passes the content to one of the layout generators:

```
mode1996()
mode2008()
startup2015()
medieval()
cyberpunk()
ai2045()
```

Each mode returns a styled HTML layout.

---

### Step 4 — Rendering

The generated layout is returned to the frontend and rendered in the preview container.

---

## Supported Sites

Sites that return normal HTML work best.

Examples:

- https://example.com
- https://wikipedia.org
- https://developer.mozilla.org
- https://nodejs.org
- https://python.org
- https://github.com

Sites with strong bot protection may block server requests.

Examples:

- Google
- Instagram
- LinkedIn
- LeetCode

These require browser execution or authentication.

---

## Limitations

- Some modern websites rely heavily on JavaScript rendering, which cannot be parsed using simple server fetch requests.
- Cloudflare-protected websites may block scraping attempts.
- Content extraction is heuristic-based and may miss some page content.

---

## Possible Improvements

Potential future improvements include:

- Headless browser scraping using Puppeteer
- Additional era themes
- Improved content extraction
- Layout customization options
- Image extraction and transformation
- Downloadable HTML export
