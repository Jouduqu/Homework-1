import java.util.ArrayList;
import java.util.List;


public class RecentMistakesFirstSorter {
    
    public List<Card> organize(List<Card> cards) {
        List<Card> mistakes = new ArrayList<>();
        List<Card> correct = new ArrayList<>();

        for (Card card : cards) {
           
            if (!card.wasCorrectInLastRound()) {
                mistakes.add(card);
            } else {
                correct.add(card);
            }
        }
        
        mistakes.addAll(correct); 
        return mistakes;
    }
}