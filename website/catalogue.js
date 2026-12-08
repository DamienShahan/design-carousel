const colours = {
  White: "#f4f2eb", "Light blue": "#b2c6dd", Olive: "#535943", Navy: "#293444",
  Oatmeal: "#cfc4aa", Green: "#344c3e", Stone: "#c8b99b", Indigo: "#344358",
  Grey: "#a6a69f", Brown: "#62422f", Black: "#363632", Tan: "#b49265"
};
const categories = {shirt:"Shirt", layer:"Midlayer", belt:"Belt", trousers:"Trousers", shoes:"Shoes"};
function garment(image, name, colour, style, material, fit) {
  return {image, name, colour, style, material, fit};
}
const none = {name:"None", skipped:true};
const collection = {
  shirt: [garment("oxford","Oxford shirt","White",1,"Oxford cotton","Regular"), garment("striped-shirt","Striped Oxford shirt","Light blue",1,"Oxford cotton","Slim"), none, garment("overshirt","Cotton overshirt","Olive",1,"Cotton twill","Relaxed")],
  layer: [garment("navy-crew","Crewneck sweatshirt","Navy",1,"Cotton jersey","Regular"), garment("oat-knit","Knitted crewneck","Oatmeal",1,"Wool knit","Regular"), none, garment("green-crew","Fleece sweatshirt","Green",0,"Fleece","Relaxed")],
  trousers: [garment("chinos","Stone chinos","Stone",1,"Cotton twill","Regular"), garment("jeans","Straight-leg jeans","Indigo",1,"Denim","Straight"), none, garment("joggers","Grey joggers","Grey",0,"Fleece","Tapered")],
  belt: [garment("brown-belt","Leather belt","Brown",1,"Leather"), garment("black-belt","Dress belt","Black",2,"Leather"), garment("woven-belt","Woven belt","Tan",1,"Woven fabric"), none],
  shoes: [garment("loafers","Penny loafers","Brown",2,"Leather"), garment("sneakers","Leather sneakers","White",0,"Leather"), none, garment("boots","Suede desert boots","Tan",1,"Suede")]
};

// Scores: 0 = good, 1 = possible, 2 = weak. Rules use unordered pairs.
function hasPair(a, b, first, second) {
  return (a === first && b === second) || (a === second && b === first);
}
function garmentCategory(piece) {
  return Object.keys(collection).find(type => collection[type].includes(piece));
}
function pairMatch(a, b) {
  if (a.skipped || b.skipped) return {score: 0, reason: "Omitted category"};
  const gap = Math.abs(a.style - b.style);
  const categories = [garmentCategory(a), garmentCategory(b)];
  const colours = [a.colour, b.colour];
  const colourPair = (first, second) => hasPair(...colours, first, second);
  const rules = [];
  if (gap === 2) rules.push({score: 2, reason: "Sporty and dressy pieces compete"});
  else if (gap === 1 && Math.min(a.style, b.style) === 0)
    rules.push({score: 1, reason: "Different levels of casualness"});
  if (categories.includes("belt") && categories.includes("shoes")) {
    if (colourPair("Black", "Tan")) rules.push({score: 2, reason: "Black and tan accessories contrast strongly"});
    else if (colourPair("Black", "Brown")) rules.push({score: 1, reason: "Black and brown accessories are harder to coordinate"});
  }
  if (colourPair("Navy", "Black")) rules.push({score: 1, reason: "Navy and black have little tonal contrast"});
  if (colourPair("Olive", "Green")) rules.push({score: 1, reason: "Different muted greens can compete"});
  return rules.sort((a,b) => b.score - a.score)[0] || {score: 0, reason: "Compatible colour and style"};
}
function pairScore(a,b) {
  return pairMatch(a,b).score;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {collection, colours, categories, none, pairMatch, pairScore};
}
