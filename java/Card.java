package src;

public class Card {
    private String question;
    private boolean correctInLastRound;
    // كونستركتر 
    public Card(String question, boolean correctInLastRound) {
        this.question = question;
        this.correctInLastRound = correctInLastRound;
    }
    //ترجع لي اذا الكرت كان صح ولا غلط في الجوله اللي قبل
    public boolean wasCorrectInLastRound() {
        return correctInLastRound;
    }
   //تعطيني السؤال عشان اقدر اطبعه او استخدمه في المين
    public String getQuestion() {
        return question;
    }
}
