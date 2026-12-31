'use strict';
const assert = require('assert');
function binomial(n, k) { if (k < 0 || k > n) return 0n; let r = 1n; for (let i = 1; i <= k; i++) r = (r * BigInt(n - k + i)) / BigInt(i); return r; }
function calcAndarBaharFirstDrawEdge() {
  const N = 51, M = 3, totalWays = binomial(N, M);
  let firstSideWays = 0n, secondSideWays = 0n;
  for (let k = 1; k <= N - M + 1; k++) { const ways = binomial(N - k, M - 1); if (k % 2 === 1) firstSideWays += ways; else secondSideWays += ways; }
  assert.strictEqual(firstSideWays + secondSideWays, totalWays);
  const firstPct = Number(((Number(firstSideWays) / Number(totalWays)) * 100).toFixed(4));
  const secondPct = Number(((Number(secondSideWays) / Number(totalWays)) * 100).toFixed(4));
  return { totalWays: totalWays.toString(), firstSideWays: firstSideWays.toString(), secondSideWays: secondSideWays.toString(), firstSidePct: firstPct, secondSidePct: secondPct, edgePct: Number((firstPct - secondPct).toFixed(4)) };
}
function verifySeep100Points() {
  const suits = ['S', 'H', 'D', 'C'], ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let totalPoints = 0, scoringCardCount = 0;
  for (const s of suits) for (let i = 0; i < ranks.length; i++) {
    const v = i + 1, pts = s === 'S' ? v : (ranks[i] === 'A' ? 1 : (s === 'D' && ranks[i] === '10' ? 6 : 0));
    if (pts > 0) scoringCardCount++;
    totalPoints += pts;
  }
  return { deckSize: 52, scoringCardCount, totalPoints };
}
function splitBluffDeck(players) {
  const decks = players >= 7 ? 2 : 1, totalCards = decks * 52, base = Math.floor(totalCards / players), remainder = totalCards % players;
  return { players, decks, totalCards, distribution: Array.from({ length: players }, (_, idx) => (idx < remainder ? base + 1 : base)), remainder };
}
if (require.main === module) {
  const ab = calcAndarBaharFirstDrawEdge(), seep = verifySeep100Points(), s3 = splitBluffDeck(3);
  assert.strictEqual(ab.totalWays, '20825');
  assert.strictEqual(seep.totalPoints, 100);
  assert.deepStrictEqual(s3.distribution, [18, 17, 17]);
  console.log('ALL TESTS PASSED', { ab, seep, s3 });
}
module.exports = { calcAndarBaharFirstDrawEdge, verifySeep100Points, splitBluffDeck };
