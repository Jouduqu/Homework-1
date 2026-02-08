import { Card } from './Card';

export class RecentMistakesFirstSorter {
    public organize(cards: Card[]): Card[] {
        const mistakes: Card[] = [];
        const correct: Card[] = [];
        for (const card of cards) {
            if (!card.wasCorrectInLastRound()) {
                mistakes.push(card);
            } else {
                correct.push(card);
            }
        }
        return mistakes.concat(correct);
    }
}