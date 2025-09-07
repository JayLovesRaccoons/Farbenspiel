Hier eine Liste von allgemeinen Punkten

- lerne wie man Code "schön" schreibt, jede Programmsprache hat gewisse Regeln
    - in PHP gibt es zbs [https://www.php-fig.org/psr/](PSR)
    - Neuere und complexere Programmiersprachen haben sowas nicht weil die davon ausgehen das leute smart genug sind eigene Regeln zu erstellen
        - Warum hat php das? UR Alt und alle sind dumm deswegen dachten sich damals leute "yo kb mehr den hässlichen code von anderen zu sehen"

Deine Namingconvencion ist richtig schlecht
Für dich mag sowas wie r1,r2,r3 logisch sein aber wenn ich mir dein Code annschaue will ich im JS erkennen worom es geht
Row1 ist auch keine gute Idee
Ideal wäre Sowas wie guessingRow1 <-- das liest man und hat den ah ja safe moment


Indention macht es unlesserlich
Auch wenn es kein Python ist sollte man kein ICH SCHEISS AUF INDENTION move machen (auch wenns verständlich ist)


Gönne es dir an kommentare zu schreiben
Beispiel aus PHP
/*
* HIer steht meine Beschreibung dieser super einfachen funktion
* @param zahl1 int, zahl2 int Als input nimmt die Funktion 2 interger entgegen welche dann summiert werden
* @return int Returnt die Summe 2 INterger
/*
public function summe(int zahl1, int zahl2):int
 {
    return zahl1 + zahl2
 }

Das sieht schrecklich aus aber sorgt dafür das ich über die funktion hover und ich bekomme ein schönes info feld (hover beispielweise mal über getElementByID, sowas komt von kommentaren)


CSS habe ich mir nicht angeschaut und ich habe dein code auch nicht auf fehler geprüft

Bonus: schick dein html hier rein https://validator.w3.org/
Ist selbst erklärend
Wir mussten im Betrieb die ersten 4 Monate HTML immer damit prüfen