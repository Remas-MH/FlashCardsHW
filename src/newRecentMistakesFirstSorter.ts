import { Card } from "./Card";
import { CardOrganizer } from "./CardOrganizer";

export class newRecentMistakesFirstSorter implements CardOrganizer {

  organize(cards: Card[]): Card[] {
    const wrong: Card[] = [];
    const correct: Card[] = [];

    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];

      if (!c.wasCorrectInLastRound()) {
        wrong.push(c);
      } else {
        correct.push(c);
      }
    }

    return [...wrong, ...correct];
  }
}
