// State transitions are independent of the DOM.
function createCarouselState(collection, pairScore) {
  const types = Object.keys(collection);
  const current = Object.fromEntries(types.map(type => [type, collection[type][0]]));
  const locked = new Set();
  const isOptional = type => type === "belt";
  function scoreAgainstLocks(type, piece) {
    return Math.max(0, ...[...locked].filter(key => key !== type).map(key => pairScore(piece, current[key])));
  }
  function available(type) {
    if (locked.has(type)) return [current[type]];
    return collection[type].filter(piece => (!piece.skipped || isOptional(type)) &&
      (piece === current[type] || scoreAgainstLocks(type, piece) < 2));
  }
  function navigation(type) {
    const options = available(type);
    const i = options.indexOf(current[type]);
    return {
      prev: options.length > 2 ? options[(i + options.length - 1) % options.length] : null,
      next: options.length > 1 ? options[(i + 1) % options.length] : null
    };
  }
  function change(type, action, index) {
    if (!types.includes(type)) return false;
    if (action === "lock") {
      if (current[type].skipped) return false;
      if (locked.has(type)) locked.delete(type);
      else locked.add(type);
      return true;
    }
    if (locked.has(type)) return false;
    let choice;
    if (action === "pick") choice = collection[type][index];
    else if (action === "omit" && isOptional(type)) choice = collection[type].find(piece => piece.skipped);
    else if (action === "prev" || action === "next") choice = navigation(type)[action];
    if (!choice || choice === current[type] || !available(type).includes(choice)) return false;
    current[type] = choice;
    return true;
  }
  return {types, current, locked, isOptional, scoreAgainstLocks, available, navigation, change};
}
if (typeof module !== "undefined" && module.exports) module.exports = {createCarouselState};
