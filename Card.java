public class Card {
    private final String suit;
    private final String rank;
    private final int value;
    private final boolean correctInLastRound = false;

    public Card(String suit, String rank, int value) {
        this.suit = suit;
        this.rank = rank;
        this.value = value;
    }

    public String getSuit() { return suit; }
    public int getValue() { return value; }
    
    
    public boolean wasCorrectInLastRound() {
        return correctInLastRound;
    }

    @Override
    public String toString() {
        return suit + ": " + rank;
    }
}