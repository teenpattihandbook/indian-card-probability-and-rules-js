# Indian Card-Game Probability & Deal Models (Pure JS)

Zero-dependency JavaScript functions and exact combinatorial assertions for classic non-monetary South Asian family card games:

1. **Andar Bahar (`calcAndarBaharFirstDrawEdge`)** — Enumerates all `C(51, 3) = 20,825` positions for the 3 remaining matching cards after the middle card is drawn, proving the exact first-dealt parity split (`10,725 / 20,825` vs `10,100 / 20,825`, i.e., `51.5006%` vs `48.4994%`).
2. **Seep / Sweep (`verifySeep100Points`)** — Confirms the exact 17 scoring cards across a 52-card pack: all 13 Spades (`A♠–K♠` = `91`), three other Aces (`3`), and `10♦` (`6`), totaling `100` points.
3. **Bluff Multi-Player Deal Split (`splitBluffDeck`)** — Calculates deck count (`1` pack for 2–6 players, `2` packs for 7–10) and exact card distribution (for example, 3 players = `[18, 17, 17]` or `17` each + `1` center starter card).

## Run Self-Tests

```bash
node probability-models.js
```

## Reference Rulebooks & Guides

All math checks mirror the documented social-play rules on [Teen Patti Pedia](https://teenpattipedia.com/):

- [Andar Bahar Rules & 51.5% Math (Hindi)](https://teenpattipedia.com/hi/games/andar-bahar/)
- [Indian Bluff Card Game Rules (3–10 Players & UNO Option)](https://teenpattipedia.com/blog/bluff-card-game-rules-india/)
- [Teen Patti Hand Rankings & Power Chart](https://teenpattipedia.com/games/teen-patti/)
- [Teen Patti Sequence List (All 12 Valid Runs)](https://teenpattipedia.com/blog/teen-patti-sequence-list-order-guide/)
- [Seep (Sweep) 100-Point Rules & Baazi Guide](https://teenpattipedia.com/blog/seep-card-game-rules-100-points-baazi/)
- [Bhabhi (Thulla) Card Game Rules](https://teenpattipedia.com/blog/bhabhi-card-game-rules-thulla-guide/)
- [India Online Gaming Act 2025 & Rules 2026 Explained](https://teenpattipedia.com/guides/online-gaming-act-2026-india/)

Strictly educational software math for non-cash family card games.
