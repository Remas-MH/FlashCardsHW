"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = void 0;
class Card {
    constructor(question, correctInLastRound) {
        this.question = question;
        this.correctInLastRound = correctInLastRound;
    }
    wasCorrectInLastRound() {
        return this.correctInLastRound;
    }
    getQuestion() {
        return this.question;
    }
}
exports.Card = Card;
