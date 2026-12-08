// Match feedback describes the displayed outfit, independently of filtering by locks.
function describeOutfit(current, pairMatch) {
  const types = Object.keys(current).filter(type => !current[type].skipped);
  const rows = Object.fromEntries(types.map(type => [type, {score:0, conflicts:[]}]));
  const conflicts = [];
  for (let i = 0; i < types.length; i++) {
    for (const other of types.slice(i + 1)) {
      const type = types[i];
      const match = pairMatch(current[type], current[other]);
      if (!match.score) continue;
      const conflict = {type, other, ...match};
      conflicts.push(conflict);
      rows[type].conflicts.push({other, ...match});
      rows[other].conflicts.push({other:type, ...match});
      rows[type].score = Math.max(rows[type].score, match.score);
      rows[other].score = Math.max(rows[other].score, match.score);
    }
  }
  conflicts.sort((a,b) => b.score - a.score);
  for (const row of Object.values(rows)) row.conflicts.sort((a,b) => b.score - a.score);
  return {score: conflicts[0]?.score ?? 0, conflicts, rows, count:types.length};
}
if (typeof module !== "undefined" && module.exports) module.exports = {describeOutfit};
