const assert = require("node:assert/strict");
const {collection, colours, none, pairMatch, pairScore} = require("../website/catalogue.js");
const pieces = Object.values(collection).flat();
let count = 0;
for (const a of pieces) {
  if (!a.skipped) {
    assert.ok(colours[a.colour], a.name + " has a known colour");
    assert.ok([0,1,2].includes(a.style));
  }
  for (const b of pieces) {
    assert.deepEqual(pairMatch(a,b), pairMatch(b,a));
    assert.ok([0,1,2].includes(pairScore(a,b)));
    assert.equal(pairScore(a,none),0);
    count++;
  }
}
const {shirt, layer, trousers, belt, shoes} = collection;
const verdict = items => Math.max(0,...items.flatMap((a,i)=>items.slice(i+1).map(b=>pairScore(a,b))));
assert.equal(verdict([shirt[0],layer[0],trousers[0],belt[0],shoes[0]]),0);
assert.equal(verdict([shirt[0],shoes[0],trousers[3]]),2);
assert.equal(verdict([shirt[0],shoes[0],trousers[0]]),0);
assert.equal(pairScore(belt[1], shoes[3]),2);
assert.equal(pairScore(belt[2], shoes[3]),0);
assert.equal(pairScore(layer[0],belt[1]),1);
assert.equal(pairScore(layer[0],belt[0]),0);
assert.equal(pairScore(shirt[3],layer[3]),1);
assert.equal(pairScore(shirt[0],layer[0]),0);
assert.equal(pairScore(belt[1],shoes[0]),1);
console.log("Passed " + count + " ordered pair checks and outfit examples.");
