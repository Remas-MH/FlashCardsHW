package src;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
    // لست من نوع كارد
        List<Card> cards = new ArrayList<>();
    
        cards.add(new Card("Q1", true));
        cards.add(new Card("Q2", false));
        cards.add(new Card("Q3", true));
        cards.add(new Card("Q4", false));

        CardOrganizer organizer = new RecentMistakesFirstSorter();
    // يرتب الكروت
        List<Card> organized = organizer.organize(cards);
    // يطبعها بعد الترتيب
        for (int i = 0; i < organized.size(); i++) {
            System.out.println(organized.get(i).getQuestion());
        }
    }
}
