const levels = [
  {label:"Good match", symbol:"✓", css:"good"},
  {label:"Possible match", symbol:"~", css:"possible"},
  {label:"Weak match", symbol:"!", css:"weak"}
];
const icons = {
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
  book:'<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 6v14"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  prev:'<path d="m14.5 5.5-6 6.5 6 6.5"/>', next:'<path d="m9.5 5.5 6 6.5-6 6.5"/>'
};
function icon(key) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
}
const state = createCarouselState(collection, pairScore);
const {types, current, locked, isOptional, available, navigation} = state;
const rows = document.querySelector("#rows");

function badge(score) {
  const {label,symbol,css} = levels[score];
  return '<span class="match '+css+'"><b aria-hidden="true">'+symbol+'</b> '+label+'</span>';
}
function imageOf(piece) {
  if (piece.skipped) return '<span class="no-piece" aria-hidden="true">—</span>';
  return '<img draggable="false" src="assets/garments/'+piece.image+'.webp" alt="">';
}
function pieceCard(type, piece, position) {
  const selected = current[type] === piece;
  const details = [piece.fit && piece.fit+" fit", piece.material].filter(Boolean);
  const meta = piece.skipped ? "Omit this category" : '<span class="detail"><i class="colour-dot" style="--piece-color:'+colours[piece.colour]+'"></i>'+piece.colour+'</span>'+
    details.map(detail => '<span class="detail">'+detail+'</span>').join("");
  return '<button class="piece-card" data-position="'+position+'" data-action="pick" data-index="'+collection[type].indexOf(piece)+'" aria-pressed="'+selected+'"'+(locked.has(type)?' disabled':'')+'>'+
    '<span class="thumb">'+imageOf(piece)+'</span><span class="card-copy"><span class="name">'+piece.name+'</span>'+
    '<span class="piece-details">'+meta+'</span></span>'+(selected?'<span class="selected-mark" aria-hidden="true">✓</span>':'')+'</button>';
}
function renderRow(type, outfit) {
  const piece = current[type];
  const options = available(type);
  const isLocked = locked.has(type);
  const {prev, next} = navigation(type);
  const visible = [[prev,"prev"], [piece,"current"], [next,"next"]].filter(([item]) => item);
  const feedback = outfit.rows[type];
  const noOthers = !isLocked && options.every(item => item === piece || item.skipped);
  const noun = categories[type].toLowerCase();
  const arrow = (action,label) => '<button class="arrow" data-action="'+action+'" aria-label="'+label+' '+noun+'"'+(!(action === "prev" ? prev : next)?' disabled':'')+'>'+icon(action)+'</button>';
  const lockButton = '<button class="lock-toggle" data-action="lock" aria-label="Lock '+noun+'" aria-pressed="'+isLocked+'"'+(piece.skipped?' disabled':'')+'>'+icon(isLocked?"lock":"unlock")+(isLocked?"Locked":"Lock")+'</button>';
  return '<article class="piece-row" data-type="'+type+'" aria-labelledby="category-'+type+'">'+
    '<div class="row-label"><h3 tabindex="-1" id="category-'+type+'">'+categories[type]+'</h3>'+lockButton+
    (isOptional(type) ? '<button class="omit" data-action="omit" aria-label="Choose None for '+noun+'"'+(isLocked || piece.skipped?' disabled':'')+'>None</button>' : '')+
    (feedback ? badge(feedback.score) : '')+'</div>'+
    (feedback && feedback.conflicts.length ? '<ul class="match-reasons">'+feedback.conflicts.map(({other,score,reason})=>'<li><b>'+levels[score].label+':</b> '+current[other].name+' · '+reason+'.</li>').join("")+'</ul>' : '')+
    '<div class="carousel">'+arrow("prev","Previous")+'<div class="track">'+visible.map(([item,position])=>pieceCard(type,item,position)).join("")+'</div>'+arrow("next","Next")+'</div>'+
    (noOthers ? '<p class="empty">No other '+noun+' options match the locked pieces. '+(isOptional(type) && !piece.skipped?'Choose None, or unlock a piece to see more.':'Unlock a piece to see more options.')+'</p>' : '')+'</article>';
}
function render(message = "") {
  const outfit = describeOutfit(current, pairMatch);
  const {score, count, conflicts} = outfit;
  const prompt = count === 0 ? "Choose two pieces to compare" : "Choose one more piece to compare";
  document.querySelector("#verdict").innerHTML = count >= 2 ? badge(score) : '<span class="match neutral">'+prompt+'</span>';
  const strongest = conflicts[0];
  document.querySelector("#match-summary").textContent = strongest
    ? current[strongest.type].name+" + "+current[strongest.other].name+": "+strongest.reason+"."+(conflicts.length > 1 ? " "+(conflicts.length-1)+" other pair"+(conflicts.length===2?"":"s")+" to consider (see marked rows)." : "")
    : count >= 2 ? "All selected pieces coordinate well." : prompt+".";
  document.querySelector("#lock-count").textContent = locked.size+" of "+types.length+" locked";
  rows.innerHTML = types.map(type => renderRow(type,outfit)).join("");
  document.querySelector("#look-preview").innerHTML = types.map(type => {
    const piece = current[type];
    const label = categories[type] + ": " + piece.name;
    return '<a href="#category-'+type+'" title="'+label+'" aria-label="'+label+'">'+imageOf(piece)+'</a>';
  }).join("");
  if (message) document.querySelector("#announcement").textContent = message+". "+(count >= 2 ? levels[score].label+" overall." : prompt+".");
}
function change(type, action, focus, index) {
  if (!state.change(type, action, index)) return;
  const selection = current[type].skipped ? categories[type]+": None" : current[type].name;
  render(selection + (action === "lock" ? (locked.has(type)?" locked":" unlocked") : " selected"));
  if (focus) {
    const row = rows.querySelector('[data-type="'+type+'"]');
    const selector = action === "pick" || action === "omit" ? '.piece-card[aria-pressed=true]' : '[data-action="'+action+'"]:enabled';
    (row.querySelector(selector) || row.querySelector('[data-action="next"]:enabled') || row.querySelector('[data-action="lock"]:enabled') || row.querySelector('.piece-card[aria-pressed=true]:enabled') || row.querySelector('h3')).focus();
  }
}
rows.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const row = event.target.closest(".piece-row");
  if (!row || locked.has(row.dataset.type)) return;
  event.preventDefault();
  change(row.dataset.type, event.key === "ArrowRight" ? "next" : "prev", true);
});

let swipe;
let consumedSwipe = false;
rows.addEventListener("click", event => {
  if (consumedSwipe && event.detail) return;
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const type = button.closest("article").dataset.type;
  change(type,button.dataset.action,true,Number(button.dataset.index));
});
rows.addEventListener("pointerdown",event => {
  consumedSwipe = false;
  const track = event.target.closest(".track");
  if (!track || !event.isPrimary || event.button !== 0) return;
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
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click",()=>button.closest("dialog").close()));

render();
