import { CardOrganizer } from './CardOrganizer';

function main() {
    const organizer = new CardOrganizer();
    console.log("--- Unsorted Cards (Shuffled) ---");
    organizer.displayCards();

    organizer.sortCards();

    console.log("\n--- Sorted Cards (By Suit and Rank) ---");
    organizer.displayCards();
}

main();