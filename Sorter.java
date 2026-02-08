import java.util.Comparator;
import java.util.List;

public class Sorter {
    public void sort(List<Card> deck) {
       
        deck.sort(Comparator.comparing(Card::getSuit)
                            .thenComparingInt(Card::getValue));
    }
}