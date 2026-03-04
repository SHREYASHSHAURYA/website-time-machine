function generateHeadline(name) {
  return `Welcome to ${name}!`;
}

function generateTagline(description) {
  return `Your #1 destination on the World Wide Web for ${description}.`;
}

function generateNav() {
  return ["Home", "Products", "Deals", "Contact", "About"];
}

function generateCTA() {
  return "Click Here to Start Exploring!";
}

const medievalWords = {
  electronics: "arcane devices",
  books: "knowledge tomes",
  shop: "acquire",
  store: "market hall",
  products: "wares",
  support: "guild aid",
};

const cyberpunkWords = {
  electronics: "hardware",
  books: "data archives",
  shop: "access",
  store: "network market",
  products: "modules",
  support: "node support",
};

const aiWords = {
  electronics: "devices",
  books: "knowledge modules",
  shop: "access",
  store: "system marketplace",
  products: "systems",
  support: "assistance systems",
};

function applyVocabulary(text, map) {
  let result = text;

  for (const key in map) {
    const regex = new RegExp(key, "gi");

    result = result.replace(regex, map[key]);
  }

  return result;
}

function medievalHeadline(name) {
  return `Welcome, traveler, to the ${name} Guild Market`;
}

function medievalTagline(description) {
  const text = applyVocabulary(description, medievalWords);

  return `Within these halls thou shalt discover ${text}.`;
}

function medievalNav() {
  return ["Market", "Wares", "Bargains", "Messengers", "Chronicle"];
}

function medievalCTA() {
  return "Enter the Market Hall";
}

function cyberpunkHeadline(name) {
  return `${name} :: underground network node`;
}

function cyberpunkTagline(description) {
  const text = applyVocabulary(description, cyberpunkWords);

  return `black market data exchange for ${text}`;
}

function cyberpunkNav() {
  return ["node", "market", "data", "access", "contact"];
}

function cyberpunkCTA() {
  return "establish connection";
}

function aiHeadline(name) {
  return `${name} Network Portal`;
}

function aiTagline(description) {
  const text = applyVocabulary(description, aiWords);

  return `AI systems optimizing access to ${text}`;
}

function aiNav() {
  return ["Marketplace", "Knowledge", "Deals", "Support"];
}

function aiCTA() {
  return "Initiate Session";
}

function web1996Headline(name) {
  return `Welcome to the premier online destination for ${name}`;
}

function web2008Headline(name) {
  return `Discover ${name}`;
}

function startup2015Headline(name) {
  return `${name} — built for the modern web`;
}

function web2008CTA() {
  return "Start Exploring";
}

function web1996Nav() {
  return ["Home", "Products", "Special Deals", "Guestbook", "Contact"];
}

function web2008Nav() {
  return ["Home", "Marketplace", "Top Deals", "Support", "About"];
}

function startup2015Nav() {
  return ["Product", "Features", "Pricing", "Docs", "Login"];
}

module.exports = {
  generateHeadline,
  generateTagline,
  generateNav,
  generateCTA,
  medievalHeadline,
  medievalTagline,
  medievalNav,
  medievalCTA,
  cyberpunkHeadline,
  cyberpunkTagline,
  cyberpunkNav,
  cyberpunkCTA,
  aiHeadline,
  aiTagline,
  aiNav,
  aiCTA,
  web1996Headline,
  web2008Headline,
  startup2015Headline,
  web2008CTA,
  web1996Nav,
  web2008Nav,
  startup2015Nav,
};
