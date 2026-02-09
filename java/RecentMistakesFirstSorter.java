package src;
import java.util.ArrayList;
import java.util.List;

public class RecentMistakesFirstSorter implements CardOrganizer {

    
    // تنفيذ اللي داخل الانترفيس
    @Override
    public List<Card> organize(List<Card> cards) {
        List<Card> wrong = new ArrayList<>();
        List<Card> correct = new ArrayList<>();
    // يفصل الصح و الغلط
        for (int i = 0; i < cards.size(); i++) {
            Card c = cards.get(i);

            if (!c.wasCorrectInLastRound()) {
                wrong.add(c);
            } else {
                correct.add(c);
            }
        }
    // ليست جديده للنتيجه
        List<Card> result = new ArrayList<>();
        result.addAll(wrong);
        result.addAll(correct);

        return result;
    }
}

