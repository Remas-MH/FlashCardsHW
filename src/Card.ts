export class Card {
  private question: string;
  private correctInLastRound: boolean;

  constructor(question: string, correctInLastRound: boolean) {
    this.question = question;
    this.correctInLastRound = correctInLastRound;
  }

  wasCorrectInLastRound(): boolean {
    return this.correctInLastRound;
  }

  getQuestion(): string {
    return this.question;
  }
}
