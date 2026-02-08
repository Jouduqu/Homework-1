import { Card } from './Card';
import { Sorter } from './Sorter';

export class CardOrganizer {
    private deck: Card[];

    constructor() {
        this.deck = [];
        const suits: string[] = ["Clubs", "Diamonds", "Hearts", "Spades"];
        const ranks: string[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King", "Ace"];

        for (const s of suits) {
            for (let i = 0; i < ranks.length; i++) {
                this.deck.push(new Card(s, ranks[i], i));
            }
        }
        this.shuffle(this.deck);
    }

    private shuffle(array: Card[]): void {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    public displayCards(): void {
        for (const c of this.deck) {
            console.log(c.toString());
        }
    }

    public sortCards(): void {
        const sorter = new Sorter();
        sorter.sort(this.deck);
    }
}