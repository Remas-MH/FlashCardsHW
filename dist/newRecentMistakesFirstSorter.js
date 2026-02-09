"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.newRecentMistakesFirstSorter = void 0;
class newRecentMistakesFirstSorter {
    organize(cards) {
        const wrong = [];
        const correct = [];
        for (let i = 0; i < cards.length; i++) {
            const c = cards[i];
            if (!c.wasCorrectInLastRound()) {
                wrong.push(c);
            }
            else {
                correct.push(c);
            }
        }
        return [...wrong, ...correct];
    }
}
exports.newRecentMistakesFirstSorter = newRecentMistakesFirstSorter;
