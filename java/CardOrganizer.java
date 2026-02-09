package src;
import java.util.List;

import src.Card;
//للترتيب
public interface CardOrganizer {
    List<Card> organize(List<Card> cards);
}
