import { Card } from './Card'; 

export class Sorter {
    public sort(deck: Card[]): void {
        deck.sort((a, b) => {
            const suitCompare = a.getSuit().localeCompare(b.getSuit());
            if (suitCompare !== 0) return suitCompare;
            return a.getValue() - b.getValue();
        });
    }
}