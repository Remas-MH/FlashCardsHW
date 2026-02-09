import { Card } from "./Card";
import { newRecentMistakesFirstSorter } from "./newRecentMistakesFirstSorter";

const cards: Card[] = [];

cards.push(new Card("Q1", true));
cards.push(new Card("Q2", false));
cards.push(new Card("Q3", true));
cards.push(new Card("Q4", false));

const organizer = new newRecentMistakesFirstSorter();
const organized = organizer.organize(cards);

for (let i = 0; i < organized.length; i++) {
  console.log(organized[i].getQuestion());
}
