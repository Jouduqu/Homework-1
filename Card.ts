export class Card {
    private readonly suit: string;
    private readonly rank: string;
    private readonly value: number;
    private readonly correctInLastRound: boolean = false;

    constructor(suit: string, rank: string, value: number) {
        this.suit = suit;
        this.rank = rank;
        this.value = value;
    }

    public getSuit(): string { return this.suit; }
    public getValue(): number { return this.value; }
    public wasCorrectInLastRound(): boolean { return this.correctInLastRound; }
    public toString(): string { return this.suit + ": " + this.rank; }
}