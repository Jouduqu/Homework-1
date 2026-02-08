public class Main {
    public static void main(String[] args) {
        CardOrganizer organizer = new CardOrganizer();

        System.out.println("--- Unsorted Cards (Shuffled) ---");
        organizer.displayCards();

        organizer.sortCards();

        System.out.println("\n--- Sorted Cards (By Suit and Rank) ---");
        organizer.displayCards();
    }
}