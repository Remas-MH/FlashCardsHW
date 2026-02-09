"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Card_1 = require("./Card");
const newRecentMistakesFirstSorter_1 = require("./newRecentMistakesFirstSorter");
const cards = [];
cards.push(new Card_1.Card("Q1", true));
cards.push(new Card_1.Card("Q2", false));
cards.push(new Card_1.Card("Q3", true));
cards.push(new Card_1.Card("Q4", false));
const organizer = new newRecentMistakesFirstSorter_1.newRecentMistakesFirstSorter();
const organized = organizer.organize(cards);
for (let i = 0; i < organized.length; i++) {
    console.log(organized[i].getQuestion());
}
