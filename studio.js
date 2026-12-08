const colours = {
  White: "#f4f2eb", "Light blue": "#b2c6dd", Olive: "#535943", Navy: "#293444",
  Oatmeal: "#cfc4aa", Green: "#344c3e", Stone: "#c8b99b", Indigo: "#344358",
  Grey: "#a6a69f", Brown: "#62422f", Black: "#363632", Tan: "#b49265",
  Blue: "#5879a0", Red: "#ad5350", Pink: "#d59aab", Yellow: "#d5b453",
  Orange: "#c47a47", Purple: "#826591", Other: "#908d88"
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
const levels = [
  {label:"Good match", symbol:"✓", css:"good"},
  {label:"Possible match", symbol:"~", css:"possible"},
  {label:"Weak match", symbol:"!", css:"weak"}
];
const icons = {
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
  book:'<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v14"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  prev:'<path d="m14.5 5.5-6 6.5 6 6.5"/>', next:'<path d="m9.5 5.5 6 6.5-6 6.5"/>',
  swipe:'<path d="M3 12h18M7 8l-4 4 4 4m10-8 4 4-4 4"/>'
};
function icon(key) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
}
const types = Object.keys(categories);
const current = Object.fromEntries(types.map(type => [type, collection[type][0]]));
const locked = new Set();
const rows = document.querySelector("#rows");
const escapeHtml = text => String(text).replace(/[&<>"']/g, value => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[value]);

function pairScore(a,b) {
  if (a.skipped || b.skipped) return 0;
  if (Math.abs(a.style-b.style) === 2) return 2;
  if (Math.abs(a.style-b.style) === 1 && Math.min(a.style,b.style) === 0) return 1;
  if ([a.colour,b.colour].includes("Black") && [a.colour,b.colour].includes("Brown")) return 1;
  return 0;
}
function scoreAgainstLocks(type, piece) {
  return Math.max(0,...[...locked].filter(key => key !== type).map(key => pairScore(piece,current[key])));
}
function available(type) {
  return collection[type].filter(piece => piece === current[type] || scoreAgainstLocks(type,piece) < 2);
}
function neighbour(options, piece, offset) {
  return options[(options.indexOf(piece) + offset + options.length) % options.length];
}
function badge(score) {
  const {label,symbol,css} = levels[score];
  return '<span class="match '+css+'"><b aria-hidden="true">'+symbol+'</b> '+label+'</span>';
}
function imageOf(piece) {
  if (piece.skipped) return '<span class="no-piece" aria-hidden="true">—</span>';
  if (piece.image) return '<img draggable="false" src="assets/garments/'+piece.image+'.webp" alt="">';
  return '<span class="personal-tile" style="--piece-color:'+colours[piece.colour]+'"></span>';
}
function pieceCard(type, piece) {
  const selected = current[type] === piece;
  const details = [piece.fit && piece.fit+" fit", piece.material, piece.pattern !== "Plain" && piece.pattern].filter(Boolean);
  const meta = piece.skipped ? "Omit this category" : '<span class="detail"><i class="colour-dot" style="--piece-color:'+colours[piece.colour]+'"></i>'+escapeHtml(piece.colour)+'</span>'+
    details.map(detail => '<span class="detail">'+escapeHtml(detail)+'</span>').join("");
  return '<button class="piece-card" data-action="pick" data-index="'+collection[type].indexOf(piece)+'" aria-pressed="'+selected+'"'+(locked.has(type)?' disabled':'')+'>'+
    '<span class="thumb">'+imageOf(piece)+'</span><span class="card-copy"><span class="name">'+escapeHtml(piece.name)+'</span>'+
    '<span class="piece-details">'+meta+'</span></span>'+(selected?'<span class="selected-mark" aria-hidden="true">✓</span>':'')+'</button>';
}
function renderRow(type) {
  const piece = current[type];
  const options = available(type);
  const isLocked = locked.has(type);
  const disabled = isLocked || options.length === 1 ? " disabled" : "";
  // Both arrows reach the same neighbour when only two pieces qualify.
  const visible = isLocked || options.length === 1
    ? [piece]
    : [neighbour(options,piece,-1), piece, neighbour(options,piece,1)];
  const feedback = !piece.skipped && [...locked].some(key => key !== type && !current[key].skipped);
  const noOthers = !isLocked && options.every(item => item === piece || item.skipped);
  const noun = categories[type].toLowerCase();
  const arrow = (action,label) => '<button class="arrow" data-action="'+action+'" aria-label="'+label+' '+noun+'"'+disabled+'>'+icon(action)+'</button>';
  const lockButton = '<button class="lock-toggle" data-action="lock" aria-label="Lock '+noun+'" aria-pressed="'+isLocked+'">'+icon(isLocked?"lock":"unlock")+(isLocked?"Locked":"Lock")+'</button>';
  return '<article class="piece-row" data-type="'+type+'" aria-labelledby="category-'+type+'">'+
    '<div class="row-label"><h3 id="category-'+type+'">'+categories[type]+'</h3>'+lockButton+
    '<button class="omit" data-action="omit" aria-label="Choose None for '+noun+'"'+(isLocked || piece.skipped?' disabled':'')+'>None</button>'+
    (feedback ? badge(scoreAgainstLocks(type,piece)) : '')+
    '<button class="row-add" data-action="add" aria-label="Add my piece to '+noun+'">'+icon("plus")+'Add my piece</button></div>'+
    '<div class="carousel">'+arrow("prev","Previous")+'<div class="track">'+visible.map(item=>pieceCard(type,item)).join("")+'</div>'+arrow("next","Next")+'</div>'+
    (noOthers ? '<p class="empty">Unlock a piece to see more options.</p>' : '')+'</article>';
}
function render(message = "") {
  const items = types.map(type => current[type]).filter(piece => !piece.skipped);
  const score = Math.max(0,...items.flatMap((piece,i)=>items.slice(i+1).map(other=>pairScore(piece,other))));
  const prompt = items.length === 0 ? "Choose two pieces to compare" : "Choose one more piece to compare";
  document.querySelector("#verdict").innerHTML = items.length >= 2 ? badge(score) : '<span class="match neutral">'+prompt+'</span>';
  document.querySelector("#lock-count").textContent = locked.size+" of 5 locked";
  rows.innerHTML = types.map(renderRow).join("");
  if (message) document.querySelector("#announcement").textContent = message+". "+(items.length >= 2 ? levels[score].label+" overall." : prompt+".");
}
function change(type, action, focus, index) {
  const options = available(type);
  if (action === "lock") {
    if (locked.has(type)) locked.delete(type);
    else locked.add(type);
  } else {
    if (locked.has(type)) return;
    if (action === "pick") {
      const choice = collection[type][index];
      if (!options.includes(choice)) return;
      current[type] = choice;
    } else if (action === "omit") current[type] = none;
    else current[type] = neighbour(options,current[type],action === "next" ? 1 : -1);
  }
  const selection = current[type].skipped ? categories[type]+": None" : current[type].name;
  render(selection + (action === "lock" ? (locked.has(type)?" locked":" unlocked") : " selected"));
  if (focus) {
    const row = rows.querySelector('[data-type="'+type+'"]');
    const selector = action === "pick" || action === "omit" ? '.piece-card[aria-pressed=true]' : '[data-action="'+action+'"]:enabled';
    (row.querySelector(selector) || row.querySelector('[data-action="lock"]')).focus();
  }
}
let swipe;
let consumedSwipe = false;
rows.addEventListener("click", event => {
  if (consumedSwipe && event.detail) return;
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const type = button.closest("article").dataset.type;
  if (button.dataset.action === "add") openPersonal(type);
  else change(type,button.dataset.action,true,Number(button.dataset.index));
});
rows.addEventListener("pointerdown",event => {
  consumedSwipe = false;
  const track = event.target.closest(".track");
  if (!track || !event.isPrimary) return;
  swipe = {x:event.clientX,y:event.clientY,type:track.closest("article").dataset.type,id:event.pointerId};
  event.target.setPointerCapture(event.pointerId);
});
rows.addEventListener("pointercancel",()=>{swipe=null});
rows.addEventListener("pointerup",event => {
  if (!swipe || swipe.id !== event.pointerId) return;
  const dx = event.clientX-swipe.x;
  if (Math.abs(dx)>36 && Math.abs(dx)>Math.abs(event.clientY-swipe.y)*1.4) {
    consumedSwipe = true;
    change(swipe.type,dx<0?"next":"prev",false);
  }
  swipe=null;
});

document.querySelectorAll("[data-icon]").forEach(el => {el.outerHTML = icon(el.dataset.icon)});
document.querySelector('[data-open="guide"]').addEventListener("click",()=>document.querySelector("#guide").showModal());
document.querySelector('[data-open="personal"]').addEventListener("click",()=>openPersonal());
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click",()=>button.closest("dialog").close()));
const form = document.querySelector("#personal-form");
const fields = form.elements;
for (const type of types) fields.type.add(new Option(categories[type],type));
for (const colour of Object.keys(colours)) fields.colour.add(new Option(colour));
const fits = ["Skinny", "Slim", "Regular", "Straight", "Tapered", "Relaxed", "Baggy"];
const materials = ["Corduroy", "Denim", "Cotton twill", "Cotton jersey", "Oxford cotton", "Cotton", "Linen", "Wool knit", "Wool", "Fleece", "Leather", "Suede", "Canvas", "Woven fabric", "Cloth"];
for (const fit of fits) fields.fit.add(new Option(fit+" fit",fit));
for (const material of materials) fields.material.add(new Option(material));
function updateFitField() {
  fields.fit.disabled = ["belt","shoes"].includes(fields.type.value);
  if (fields.fit.disabled) fields.fit.value = "";
}
let inferCategory = true;
const examples = {shirt:"My light blue striped shirt",layer:"My grey wool sweater",belt:"My brown woven belt",trousers:"My baggy corduroy trousers",shoes:"My white leather sneakers"};
function openPersonal(type) {
  form.reset();
  fields.description.setCustomValidity("");
  inferCategory = !type;
  fields.type.value = type || "shirt";
  fields.description.placeholder = examples[fields.type.value];
  updateFitField();
  form.closest("dialog").showModal();
  fields.description.focus();
}
fields.type.addEventListener("change",()=>{
  inferCategory = false;
  fields.description.placeholder = examples[fields.type.value];
  updateFitField();
});
const typeWords = {layer:/sweatshirt|sweater|knit|cardigan|hoodie|jumper|crewneck/i, trousers:/trousers|jeans|chinos|joggers|pants/i, belt:/belt/i, shoes:/shoes|loafers|sneakers|boots|trainers/i, shirt:/shirt/i};
fields.description.addEventListener("input",()=>{
  fields.description.setCustomValidity("");
  const words = fields.description.value.toLowerCase();
  const type = Object.keys(typeWords).find(key => typeWords[key].test(words));
  const colour = Object.keys(colours).find(key => words.includes(key.toLowerCase()));
  const pattern = [...fields.pattern.options].find(option => words.includes(option.value.toLowerCase()));
  if (type && inferCategory) fields.type.value = type;
  updateFitField();
  const fitWords = words.replace(/\bnormal\b/g,"regular");
  const tokens = fitWords.split(/[^a-z]+/);
  const fit = fits.find(value => tokens.includes(value.toLowerCase()));
  if (!fields.fit.disabled) fields.fit.value = fit || "";
  fields.material.value = materials.find(value => words.includes(value.toLowerCase())) || "";
  fields.colour.value = colour || "Other";
  fields.pattern.value = pattern?.value || "Plain";
  fields.style.value = /joggers|trainers|sneakers|hoodie/.test(words) ? "0" : /loafers|dress shoes|dress belt/.test(words) ? "2" : "1";
});
form.addEventListener("submit",event=>{
  event.preventDefault();
  const name = fields.description.value.trim();
  if (!name) {fields.description.setCustomValidity("Enter a description.");fields.description.reportValidity();return}
  const type = fields.type.value;
  const piece = {...garment(null,name,fields.colour.value,Number(fields.style.value),fields.material.value,fields.fit.value),pattern:fields.pattern.value};
  collection[type].push(piece);
  current[type] = piece;
  locked.add(type);
  render(name+" added and locked");
  form.closest("dialog").close();
  rows.querySelector('[data-type="'+type+'"] .row-add').focus();
});
render();
