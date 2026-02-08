import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class CardOrganizer {
    private List<Card> deck;

    public CardOrganizer() {
        deck = new ArrayList<>();
        String[] suits = {"Clubs", "Diamonds", "Hearts", "Spades"};
        String[] ranks = {"2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King", "Ace"};

        for (String s : suits) {
            for (int i = 0; i < ranks.length; i++) {
                deck.add(new Card(s, ranks[i], i));
            }
        }
        Collections.shuffle(deck);
    }

    public void displayCards() {
        for (Card c : deck) {
            System.out.println(c);
        }
    }

    public void sortCards() {
        Sorter sorter = new Sorter();
        sorter.sort(deck);
    }
}