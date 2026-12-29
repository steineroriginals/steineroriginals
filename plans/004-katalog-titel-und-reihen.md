# Plan 004 — Katalog: Titel und Reihen

**Status:** offen  
**Datei:** `rudolf-steiner-ga-lecture-catalog.yaml`  
**Stand der Prüfung:** 2026-12-17, 5303 Vorträge, 234 Reihennamen

Alternativen aus `reference/FMC Steiner lectures - DL 2025-12-01.xlsx`, Blätter DATASET A–D, stehen unter der Zeile als FMC. A und B sind deutsch (Reihe = Title 1, Vortrag = Title 2), C und D englisch. Zugeordnet über die GA-Nummer desselben Tages.

Arbeitsliste zum Abhaken. Eine Zeile ist ein Vortrag. Steht unter der Zeile ein **Soll**, ist die Ersetzung eindeutig. Steht **Prüfen**, erst die GA ansehen, dann das Kästchen setzen.

Nicht in dieser Liste: Reihen, die durchgehend «Vortrag 1, 2, 3 …» heißen und lückenlos zählen. Der Einzeltitel fehlt dort bei allen gleich, die Reihe selbst ist vollständig. Dazu gehört der Nationalökonomische Kursus, 24.07.–06.08.1922, Vortrag 1–14.

Nicht anfassen, weil es zwei verschiedene Zyklen sind:

- «Theosophie an der Hand der Apokalypse» (Kristiania, Mai 1909, 12 Vorträge) und «Die Theosophie an der Hand der Apokalypse» (Nürnberg, Juni 1908, 13 Vorträge)
- «Das Johannes-Evangelium und die drei andern Evangelien» (Stockholm 1910) und «Das Johannes-Evangelium im Verhältnis zu den drei anderen Evangelien …» (Kassel 1909)

---

## 1. Reihe umschreiben

Soll für die ganze Gruppe steht in der Überschrift. Kästchen setzen, wenn die Zeile im Katalog so lautet.

### 1.1 «Revolustionszeit» → «Revolutionszeit»

Die übrigen sechs der Reihe schreiben schon «Revolutionszeit».

- [ ] `18971209` — Die Hauptströmungen der deutschen Literatur von der Revolustionszeit (1848) bis zur Gegenwart

### 1.2 «…Rosenkreuzers Vortrag» → «Die Theosophie des Rosenkreuzers»

- [ ] `19070604a` — Zyklus 2, Titel «Die Menschheitsentwicklung auf der Erde I»
  FMC B: GA 99: Reihe «Die Theosophie des Rosenkreuzers». Titel «Vortrag 11: Die Menschheitsentwicklung auf der Erde 1»
  FMC D: GA 99: Reihe «Theosophy of the Rosicrucian». Titel «Evolution of Mankind on the Earth I»

### 1.3 «Ich-Bewusstseins» → «Ich-Bewußtseins»

Sechs Vorträge derselben Reihe schreiben ß. Die Zyklenliste in `reference/lecture-catalog-cycles.yaml` schreibt ss. Soll hier ist die Schreibweise der Reihe. Wer ss will, dreht die sechs anderen um und lässt diese Zeile.

- [ ] `19091025c` — Der Christus-Impuls und die Entwicklung des Ich-Bewusstseins
  FMC B: GA 116: Reihe «Der Christus-Impuls und die Entwicklung des Ich-Bewußtseins.». Titel «Vortrag 1: Die Sphäre der Bodhisattvas»
  FMC D: GA 116: Reihe «The Christ Impulse and the Development of the Ego-Consciousness». Titel «The Sphere of the Bodhisattvas»

### 1.4 «Grundbegriffe der Theosophie» → «Die Grundbegriffe der Theosophie»

Dieselbe Berliner Folge. Die ersten drei (`19041013a`, `19041020`, `19041110b`) haben das «Die» schon.

- [ ] `19041117`
  FMC B: GA 53: Titel «Die Grundbegriffe der Theosophie (Fortsetzung) Das Geisterland»
  FMC D: GA 53: Reihe «The Origin and Goal of the Human Being». Titel «The Spirit World»
- [ ] `19041215`
  FMC B: GA 53: Titel «Die Grundbegriffe der Theosophie (Fortsetzung): Vom inneren Leben»
  FMC D: GA 53: Reihe «The Origin and Goal of the Human Being». Titel «On the Inner Life»; GA 53: Reihe «The Inner Development of Man». Titel «The Inner Development of Man»
- [ ] `19050209`
  FMC B: GA 53: Titel «Grundbegriffe der Theosophie: Der Ursprung des Menschen»
  FMC D: GA 53: Reihe «The Origin and Goal of the Human Being». Titel «The Origin and Goal of Humanity»
- [ ] `19050309`
  FMC B: GA 53: Titel «Grundbegriffe der Theosophie: Der Ursprung der Erde»
  FMC D: GA 53: Reihe «The Origin and Goal of the Human Being». Titel «The Origin of the Earth»
- [ ] `19050330`
  FMC B: GA 53: Titel «Grundbegriffe der Theosophie: Die Zukunft der Menschheit»
  FMC D: GA 53: Reihe «The Origin and Goal of the Human Being». Titel «The Future of Humanity»
- [ ] `19060215`
  FMC B: GA 54: Titel «Grundbegriffe der Theosophie: Wiederverkörperung und Karma als Schlüssel zum Menschenrätsel»
  FMC D: GA 54: Reihe «World Mysteries and Theosophy». Titel «Reincarnation and Karma as Key to the Mystery of Man»
- [ ] `19060405`
  FMC A: Titel «Grundbegriffe der Theosophie: Die Planetenentwicklung»
  FMC D: GA 68b: Reihe «The Circular Flow of Man's Life within the World Of Sense, Soul And Spirit». Titel «The Evolution of the Planets»

### 1.5 «Miglieder-Vortrag» → «Mitglieder-Vortrag»

- [ ] `19050820` — Subjektiv-objektiv; Dharma in Karma. Datum im Katalog: `20.08.1905 (?)`
  FMC D: GA 90b: Reihe «Self-Knowledge and God-Knowledge II». Titel «Subjective-Objective Dharma In Karma»

### 1.6 Kurzname → voller Zyklusname

- [ ] `19080914b` — Soll: «Ägyptische Mythen und Mysterien und ihre Beziehung zu den wirkenden Geisteskräften der Gegenwart». Titel bleibt «Vorführung von Lichtbildern im Anschluß an die Vorträge des Zyklus».

### 1.7 Abgeschnittenen Bandtitel streichen

Soll für beide: «Die Kunst des Erziehens aus dem Erfassen der Menschenwesenheit»

- [ ] `19240813b`
  FMC B: GA 311: Reihe «Pädagogischer Kursus für die Lehrer der in London neu zu begründenden Schule mit Waldorfschul-Pädagogik». Titel «Vortrag 2»
  FMC D: GA 311: Reihe «The Kingdom of Childhood»
- [ ] `19240814b`
  FMC B: GA 311: Reihe «Pädagogischer Kursus für die Lehrer der in London neu zu begründenden Schule mit Waldorfschul-Pädagogik». Titel «Vortrag 3»
  FMC D: GA 311: Reihe «The Kingdom of Childhood»

### 1.8 Doppeltes «Menschen» im Reihennamen

Soll: «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen (physischen Leib, Ätherleib, Astralleib) und sein Selbst?»

Dieselbe Verdoppelung steht in `reference/lecture-catalog-cycles.yaml` (Zyklus 27). Beide Stellen zusammen ändern.

- [ ] `19130320a` — Feld `vortragstitel` fehlt. Anlass: «Einleitung zum Zyklus». Die API nennt den GA-250-Eintrag dieses Tages «51. Zu den jüngsten Entwicklungen» (siehe 7.1), nicht den Titel des Haager Zyklus.
  FMC A: Titel «Einleitung zum Zyklus»
  FMC D: GA 250: Reihe «The History of the German Section of the Theosophical Society 1902-1913». Titel «The Latest Developments I»
- [ ] `19130320b`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 1»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130321b`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 2»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130322`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 3»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130323b`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 4»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130324a`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 5»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130325a`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 6»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130326`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 7»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130327`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 8»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130328`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 9»
  FMC D: GA 145: Reihe «The Effect of Occult Development»
- [ ] `19130329a`
  FMC B: GA 145: Reihe «Welche Bedeutung hat die okkulte Entwicklung des Menschen für seine Hüllen und sein Selbst?». Titel «Vortrag 10»
  FMC D: GA 145: Reihe «The Effect of Occult Development»

---

## 2. Reihe fehlt oder liegt auf dem falschen Vortrag

### 2.1 Stockholm, vierter Vortrag liegt außerhalb der Reihe

- [ ] `19100107` — Titel ist «Vierter Vortrag/ Das Johannes-Evangelium und die drei andern Evangelien», Reihe ist «Mitglieder-Vortrag». Soll: Reihe «Das Johannes-Evangelium und die drei andern Evangelien», Titel «Vierter Vortrag». In der Reihe fehlen dadurch heute 1–3 und 5–11, der vierte liegt woanders.
  FMC A: Reihe «Das Johannes-Evangelium und die drei anderen Evangelien». Titel «Vortrag 4»
  FMC D: GA 117a: Reihe «The Gospel of John and the Three Other Gospels». Titel «Fourth Lecture»

### 2.2 Zyklus 36, ein Vortrag in der Nachbarreihe

- [ ] `19111023` — `zyklus: 36`, Reihe ist «Die Evolution vom Gesichtspunkte des Wahrhaftigen». Die anderen acht von Zyklus 36 heißen «Der irdische und der kosmische Mensch». Titel «Orientierung für den Winter 1911/12», Anlass «Einführungsvortrag». Prüfen, ob die Reihe mitzieht.
  FMC B: GA 133: Titel «Vortrag 1: Einführungsvortrag. Zur Orientierung für den Winter 1911/12»
  FMC D: GA 133: Reihe «Earthly and Cosmic Man». Titel «Introductory Lecture. Winter Session»; GA 133: Reihe «Evolution in the Aspect of Realities». Titel «Introductory Lecture»

### 2.3 Zyklus gesetzt, Reihe leer

Soll ist der Reihenname des Zyklus.

- [ ] `19060902b` — Zyklus 1, Fragenbeantwortung. Soll: «Vor dem Tore der Theosophie»
  FMC B: GA 95: Reihe «Vor dem Tore der Theosophie»; GA 324a: Reihe «Vor dem Tore der Theosophie»
  FMC D: GA 95: Reihe «At the Gates of Spiritual Science». Titel «Occult Development»
- [ ] `19060904b` — Zyklus 1, Fragenbeantwortung. Soll: «Vor dem Tore der Theosophie»
  FMC B: GA 95: Reihe «Vor dem Tore der Theosophie»
  FMC D: GA 95: Reihe «At the Gates of Spiritual Science». Titel «Rosicrucian Training. The Interior of the Earth. Earthquakes and Volcanoes»
- [ ] `19090421` — Zyklus 7, Fragenbeantwortung. Soll: «Geistige Hierarchien und ihre Widerspiegelung in der physischen Welt (Tierkreis, Planeten, Kosmos)»
  FMC D: GA 110: Reihe «Spiritual Hierarchies Q & A». Titel «Questions And Answers I»
- [ ] `19090422` — Zyklus 7, Fragenbeantwortung. Gleicher Soll.
  FMC D: GA 110: Reihe «Spiritual Hierarchies Q & A». Titel «Questions And Answers II»
- [ ] `19150316` — Zyklus 39. Soll: «Zeitbetrachtungen»
  FMC D: GA 157: Reihe «The Destinies of Individuals and of Nations»
- [ ] `19150420` — Zyklus 39. Soll: «Zeitbetrachtungen»
  FMC B: GA 157: Titel «Die Viergliederung des Menscheninnern: Erinnern, Denken, Fühlen, Wollen. Das Hineinwachsen in die geistige Welt in der höheren Erkenntnis und nach dem Tode»
  FMC D: GA 157: Reihe «The Destinies of Individuals and of Nations»; GA 157: Reihe «The Etheric Being in the Physical Human Being». Titel «The Etheric Being in the Physical Human Being»
- [ ] `19151219` — Zyklus 40. Soll: «Über Schicksalbildung und Leben nach dem Tode»
  FMC B: GA 157a: Titel «Die goldene Legende und ein deutsches Weihnachtsspiel»; GA 165: Titel «Die goldene Legende und ein deutsches Weihnachtsspiel»
  FMC D: GA 157a: Reihe «The Golden Legend and a German Christmas Play». Titel «The Golden Legend and a German Christmas Play»; GA 157a: Reihe «A Christmas Thought and the Secret of the Ego». Titel «A Christmas Thought and the Secret of the Ego»
- [ ] `19170501` — Zyklus 44. Soll: «Bausteine zu einer Erkenntnis des Mysteriums von Golgatha»
  FMC B: GA 175: Titel «Die Ausrottung der alten Mysterienkulte und -symbole durch das römische Christentum. Die Mithras-Mysterien. Das Buch «Der Staat als Lebensform» von Kjellen»
  FMC D: GA 175: Reihe «Building Stones for an Understanding of the Mystery of Golgotha»

### 2.4 Zyklus und Reihe widersprechen sich

- [ ] `19170508a` — `zyklus: 44` (Bausteine), Reihe ist «Menschliche und menschheitliche Entwicklungswahrheiten». Titel «Das seelische Auge». Prüfen, welches Feld gilt.
  FMC B: GA 175: Titel «Vortrag 1: Das seelische Auge»
  FMC D: GA 175: Reihe «Building Stones for an Understanding of the Mystery of Golgotha»

### 2.5 «Keine Reihe / …» ist ein Anlass, kein Reihenname

Feld `reihe` leeren, den Text nach `anlass` schieben, wenn dort noch nichts steht. Oder den wirklichen Reihennamen einsetzen.

- [ ] `19040521` — Keine Reihe /Mitglieder-Vortrag. Titel: Zur Apokalypse I
  FMC D: GA 90a: Reihe «Self-Knowledge and God-Knowledge I». Titel «On the Apocalypse I»
- [ ] `19040703` — Keine Reihe /Private Lehrstunde. Titel: Evolution und Involution
  FMC D: GA 89: Reihe «Awareness—Life—Form». Titel «Evolution and involution»
- [ ] `19040710` — Keine Reihe /Mitglieder-Vortrag. Titel: Weitere Entwicklung unseres Planeten
  FMC A: Titel «Die weitere Entwicklung unseres Planeten»
  FMC D: GA 90a: Reihe «Self-Knowledge and God-Knowledge I». Titel «Further Development of our Planet»
- [ ] `19060221` — Keine Reihe /. Titel: Die Weisheitslehren des Christentums
  FMC D: GA 68a: Reihe «The Essence of Christianity». Titel «The Wisdom Teachings of Christianity»
- [ ] `19081124` — Keine Reihe /. Titel: Das Wesen des Menschen als Schlüssel zu den Geheimnissen der Welt
  FMC D: GA 68b: Reihe «The Circular Flow of Man's Life within the World Of Sense, Soul And Spirit». Titel «The Essence of Man as the Key to the Secrets of the World»
- [ ] `19150410` — Keine Reihe/ Öffentlicher Vortrag
  FMC D: GA 288: Reihe «Architecture, Sculpture and Painting of the First Goetheanum». Titel «The Dornach Building as a Home for Spiritual Science»
- [ ] `19160114` — Keine Reihe/ Öffentlicher Vortrag
  FMC A: Titel «Die Harmonie zwischen Geistesforschung und Naturforschung und die Mißverständnisse über die erstere und den ihr gewidmeten Bau in Dornach»
  FMC D: GA 288: Reihe «Architecture, Sculpture and Painting of the First Goetheanum». Titel «Misunderstandings in Spiritual Research and the Dedication of the Building in Dornach»; GA 70b: Reihe «Ways to a Knowledge of the Eternal Forces of the Human Soul». Titel «The Harmony Between Spiritual and Natural Science and Misconceptions about the Former. The Building Dedicated to it in Dornach»
- [ ] `19190227` — Keine Reihe /Ansprache Einleitende Worte zur öffentlichen Eurythmie-Aufführung. Titel: Vortrag 1
  FMC A: Titel «Einleitende Worte zur öffentlichen Eurythmie-Aufführung»
- [ ] `19200525` — Keine Reihe /Öffentlicher Vortrag - Diskussion
  FMC D: GA 336: Reihe «The Big Questions of our Time and Anthroposophical Spiritual Knowledge». Titel «The Goetheanum and the Threefold Social Order»
- [ ] `19201118` — Keine Reihe /Öffentlicher Vortrag
  FMC D: GA 336: Reihe «The Big Questions of our Time and Anthroposophical Spiritual Knowledge». Titel «The Great Questions of the Time and the Anthroposophical Knowledge of the Spirit»

### 2.6 «Mitglieder-Vortrag» als Reihenname

Drei Berliner Abende ohne eigenen Reihennamen. Entweder einen Reihennamen finden oder `reihe` leeren und den Anlass setzen.

- [ ] `19040626` — Über die atlantische Kultur
  FMC D: GA 90a: Reihe «Self-Knowledge and God-Knowledge I». Titel «On Atlantean Culture»
- [ ] `19040627` — Über die Atlantis
  FMC A: Titel «Vortrag im Anschluß an einen Vortrag von Herrn Magnus Schwantje gegen die Vivisektion Tierschutz und Vivisektion vom Standpunkte des Okkultismus und der Theosophie»
  FMC D: GA 90a: Reihe «Self-Knowledge and God-Knowledge I». Titel «On Atlantis»
- [ ] `19040628` — Über die Lemurien
  FMC A: Reihe «Vorträge in der Arbeiter-Bildungsschule: Geschichte der Urvölker und des Altertums von den Perserkriegen bis zum Untergang der Römer - herrschaft». Titel «Vortrag 9»
  FMC D: GA 90a: Reihe «Self-Knowledge and God-Knowledge I». Titel «On Lemuria»

---

## 3. Nummerierung prüfen

Vorschläge aus der Datumfolge. Gegen die GA halten, bevor umnummeriert wird.

### 3.1 Bern, Vortrag 4 fehlt

«Anthroposophische Pädagogik und ihre Voraussetzungen»: 1, 2, 3, dann 5–8. Zwischen `19240415a` (Vortrag 3, 15.04.) und `19240416a` (Vortrag 5, 16.04.) ist keine 4. Nicht aus den Nachbarnummern schließen. Am 14., 15. und 16. liegen zusätzlich «Pädagogische Eurythmie» und «Fragenbeantwortung».

- [ ] Lücke klären. Kästchen erst setzen, wenn Vortrag 4 gefunden oder die Nummer 5–8 bewusst so belassen ist.

### 3.2 Astronomie-Kurs, zwei mal «Vortrag 1»

«Das Verhältnis der verschiedenen naturwissenschaftlichen Gebiete zur Astronomie», Stuttgart 01.–18.01.1921, 18 Einträge. Nummern heute: 1, 1, 2 … 17.

Vorschlag, wenn die GA 18 Vorträge in Datumfolge zählt: ab `19210102b` jede Nummer um 1 erhöhen (2 bis 18).

- [ ] `19210102b` — jetzt Vortrag 1, Vorschlag Vortrag 2
  FMC B: GA 323: Titel «Vortrag 2»
  FMC D: GA 323: Reihe «Astronomy as Compared to Other Sciences»
- [ ] `19210103` bis `19210118` — Vorschlag jeweils +1, letzter wird Vortrag 18

### 3.3 Pastoralmedizin, «Vortrag 1» zwischen 5 und 6

«Kursus für Pastoralmedizin», 08.–18.09.1924, 11 Einträge. Nummern heute: 1–5, dann wieder 1, dann 6–10.

Vorschlag: `19240913b` wird Vortrag 6, die folgenden 6–10 werden 7–11.

- [ ] `19240913b` — jetzt Vortrag 1 (13.09.), Vorschlag Vortrag 6
  FMC B: GA 318: Titel «Vortrag 6»
  FMC D: GA 318: Reihe «Pastoral Medicine»
- [ ] `19240914a` bis `19240918b` — Vorschlag jeweils +1

### 3.4 Torquay, zwei Reihennamen, Nummern 1 und 2 doppelt

Nach dem Zusammenschieben aus 1.7. GA 311 hat sieben Vorträge, 12.–19.08.1924 (16. ausgenommen der Sonntag). `19240820b` ist laut Anlass eine Diskussion, nicht der zweite Kursvortrag.

Vorschlag für die sieben Kursvorträge in Datumfolge:

| id | Datum | jetzt | Vorschlag | FMC B |
|---|---|---|---|---|
| `19240812b` | 12.08. | Vortrag 1 | 1 | Vortrag 1 |
| `19240813b` | 13.08. | Vortrag 1 | 2 | Vortrag 2 |
| `19240814b` | 14.08. | Vortrag 2 | 3 | Vortrag 3 |
| `19240815b` | 15.08. | Vortrag 3 | 4 | Vortrag 4 |
| `19240816b` | 16.08. | Vortrag 4 | 5 | Vortrag 5 |
| `19240818b` | 18.08. | Vortrag 5 | 6 | Vortrag 6 |
| `19240819b` | 19.08. | Vortrag 6 | 7 | Vortrag 7 |

FMC B nennt die Reihe «Pädagogischer Kursus für die Lehrer der in London neu zu begründenden Schule mit Waldorfschul-Pädagogik». FMC D, GA 311: «The Kingdom of Childhood». Am 12.08. liegt in GA 260a zusätzlich «Remarks on the Christmas Conference in England».

- [ ] Sieben Nummern gegen GA 311 geprüft und gesetzt
- [ ] `19240820b` — API (GA 311 und GA 260a): «Fragenbeantwortung». «Vortrag 2» streichen, Titel «Fragenbeantwortung» setzen.
  FMC B: GA 311: Reihe «Pädagogischer Kursus für die Lehrer der in London neu zu begründenden Schule mit Waldorfschul-Pädagogik». Titel «Diskussion»
  FMC D: GA 311: Reihe «The Kingdom of Childhood». Titel «Answers to Questions»

### 3.5 Morgenland, zwei mal «Vortrag 4»

- [ ] `19130206e` — Titel ist ein Redaktionshinweis: «Vortrag 4 (vermutlich falsche Datierung in GA 144, Inhalt sagt 7. …)». Kein `zyklus`. Entweder mit `19130207b` zusammenführen oder Datum und Titel aus der GA neu setzen.
- [ ] `19130207b` — Vortrag 4, `zyklus: 26`. Bleibt der eine Vortrag 4, wenn der andere ein Duplikat ist.
  FMC D: GA 144: Reihe «The Mysteries of the East and of Christianity»

---

## 4. Einzeltitel fehlt, die Reihe hat sonst Namen

Nur «Vortrag N» oder leer, während andere Vorträge derselben Reihe einen Titel haben. Was die API dazu hergibt, steht in 7.1. Die meisten dieser Nummern heißen dort ebenfalls nur «Erster Vortrag», «Zweiter Vortrag» und so weiter.

- [ ] `19070929b` — Reihe «Weltenanfang und Weltenende», Titel leer, Anlass leer. Hannover, 29.09.1907. Name fehlt.
  FMC A: unter dieser Nummer nur «E.S.», kein Titel der Reihe Weltenanfang.
- [ ] `19060219` — «Das Johannes-Evangelium», nur «Vortrag 1»
  FMC D: GA 94: Reihe «The Gospel of St. John»
- [ ] `19060305` — dieselbe Reihe, nur «Vortrag 2»
  FMC B: GA 94: Titel «Vortrag 3»
  FMC D: GA 94: Reihe «The Gospel of St. John»
- [ ] `19071116` — «Vortrag 3»
  FMC B: GA 100: Titel «Vortrag 1»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19071117a` — «Vortrag 4»
  FMC B: GA 100: Titel «Vortrag 2»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19071118` — «Vortrag 5»
  FMC B: GA 100: Titel «Vortrag 3»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19071120` — «Vortrag 6». `19071119` dazwischen heißt «Das Johannes-Evangelium», ohne Nummer.
- [ ] `19071121` — «Vortrag 7»
  FMC B: GA 100: Titel «Vortrag 6»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19071122` — «Vortrag 8»
  FMC B: GA 100: Titel «Vortrag 7»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19071125` — «Vortrag 9»
  FMC B: GA 100: Titel «Vortrag 8»
  FMC D: GA 100: Reihe «The Gospel of St. John (Basle)»
- [ ] `19070128` — «Das Vaterunser. Eine esoterische Betrachtung.», nur «Vortrag 1». Der andere Vortrag (`19070218`) hat einen Titel.
- [ ] `19080420` — «Die geistigen Hierarchien», Vortrag 1
  FMC B: GA 102: Titel «Vortrag 2»
  FMC D: GA 102: Reihe «The Influence of Spiritual Beings on Man»
- [ ] `19080601` — Vortrag 2
  FMC B: GA 102: Titel «Vortrag 3»
  FMC D: GA 102: Reihe «The Influence of Spiritual Beings on Man»
- [ ] `19080604` — Vortrag 3. `19080324` hat den Titel «Christus und die Liebe».
- [ ] `19110606` — «Die geistige Führung des Menschen und der Menschheit», Vortrag 1
  FMC D: GA 15: Reihe «The Spiritual Guidance of Mankind»; GA 15: Reihe «The Spiritual Guidance of the Individual and Humanity»
- [ ] `19110607` — Vortrag 2
  FMC D: GA 15: Reihe «The Spiritual Guidance of Mankind»; GA 15: Reihe «The Spiritual Guidance of the Individual and Humanity»
- [ ] `19110608` — Vortrag 3. `19110605` hat den Titel «Die Mission der neuen Geistesoffenbarung».
- [ ] `19130203c` — «Die Mysterien des Morgenlandes und des Christentums», Vortrag 1
  FMC D: GA 144: Reihe «The Mysteries of the East and of Christianity»
- [ ] `19130204b` — Vortrag 2
  FMC D: GA 144: Reihe «The Mysteries of the East and of Christianity»
- [ ] `19130205b` — Vortrag 3
  FMC D: GA 144: Reihe «The Mysteries of the East and of Christianity»
- [ ] `19130207b` — Vortrag 4. Hängt an 3.5.
  FMC D: GA 144: Reihe «The Mysteries of the East and of Christianity»
- [ ] `19150830b` — «Notwendigkeit, Zufall, Vorsehung», nur «Vortrag 1». Die anderen vier haben Titel.
  FMC B: GA 163: Titel «Vortrag 5»
  FMC D: GA 163: Reihe «Chance, Providence and Necessity». Titel «Necessity and Past, Chance and Present»
- [ ] `19170327` — «Bausteine zu einer Erkenntnis des Mysteriums von Golgatha», nur «Vortrag 1». Die anderen sieben haben Titel.
  FMC D: GA 175: Reihe «Building Stones for an Understanding of the Mystery of Golgotha»
- [ ] `19220828b` — «Die geistige und seelische Entwicklung des Kindes - Die soziale Frage», nur «Vortrag 1». Die drei anderen haben Titel.
  FMC B: GA 305: Reihe ««Spiritual Values in Education and Social Life» Die geistige und seelische Entwicklung des Kindes». Titel «Vortrag 11»
  FMC D: GA 305: Reihe «Social Questions». Titel «Social Impulses»
- [ ] `19230516` — «Menschenwesen, Menschenschicksal und Weltentwicklung», Vortrag 1
  FMC D: GA 226: Reihe «Man's Being, His Destiny and World-Evolution». Titel «On the Nature and Destiny of Man and World»
- [ ] `19230517c` — Vortrag 2. Am selben Tag hat `19230517b` den Titel «Das Mysterium».
- [ ] `19230518b` — Vortrag 3
  FMC D: GA 226: Reihe «Man's Being, His Destiny and World-Evolution». Titel «Our Experiences at Night, Life after Death»
- [ ] `19230519` — Vortrag 4
  FMC D: GA 226: Reihe «Man's Being, His Destiny and World-Evolution». Titel «Man's Being, His Destiny and World Evolution, Part I»
- [ ] `19230520b` — Vortrag 5
  FMC D: GA 226: Reihe «Man's Being, His Destiny and World-Evolution». Titel «Man's Being, His Destiny and World Evolution, Part II»
- [ ] `19230521` — Vortrag 6
  FMC D: GA 226: Reihe «Man's Being, His Destiny and World-Evolution». Titel «Man's Being, His Destiny and World Evolution, Part III»
- [ ] `19230820b` — Penmaenmawr, nur «Vortrag 1». Die übrigen der Reihe haben Titel.
  FMC B: GA 227: Titel «Fragenbeantwortung»
  FMC D: GA 227: Reihe «The Evolution of Consciousness». Titel «Inspiration and Intuition»
- [ ] `19230821b` — nur «Vortrag 2»
  FMC B: GA 227: Titel «Fragenbeantwortung»
  FMC D: GA 227: Reihe «The Evolution of Consciousness». Titel «Initiation-Knowledge — New and Old»
- [ ] `19240622` — «Karmabetrachtungen», nur «Vortrag 1». Die anderen 64 haben Titel.
  FMC D: GA 236: Reihe «Karmic Relationships II». Titel «The Study of Problems Connected with Karma»; GA 260a: Reihe «The Constitution of the General Anthroposophical Society». Titel «The Events in Koberwitz and Breslau»
- [ ] `19240612b` — Landwirtschaftlicher Kurs, «Vortrag 1», parallel zum betitelten `19240612a`
- [ ] `19240613b` — «Vortrag 2», parallel zu `19240613a`
- [ ] `19240614b` — «Vortrag 3», parallel zu `19240614a`
- [ ] `19240616b` — «Vortrag 4», parallel zu `19240616a`

### 4.1 Drei Zyklen unter einem Reihennamen

«Das Johannes-Evangelium» enthält Köln 1906 (`19060212a`, `19060213a`), Berlin/Basel 1906–07 (die «Vortrag 1–9» oben) und Hamburg Mai 1908, Zyklus 3 (`19080518`–`19080531a`, zwölf betitelte Vorträge, vollständig).

- [ ] Entscheiden, ob Köln und Berlin/Basel einen eigenen Reihennamen bekommen. Hamburg kann «Das Johannes-Evangelium» behalten.

---

## 5. Titel, die sich nicht lesen

Soll ist der naheliegende Wortlaut. Kästchen nur setzen, wenn der Soll-Text so in den Katalog kommt.

- [ ] `18930827` — «Goethe-Archis» → «Goethe-Archivs»
- [ ] `19040704b` — «Bewusstsein l» → «Bewusstsein I». Der folgende Eintrag ist «Bewusstsein II».
  FMC B: GA 89: Titel «Sein, Leben, Bewußtsein»
  FMC D: GA 89: Reihe «Awareness—Life—Form». Titel «Existence [form], life and conscious awareness I»
- [ ] `19111205` — «Erdenverkörper der Erde» → «Erdenverkörperung der Erde»
  FMC B: GA 132: Titel «Vortrag 5: Der innere Aspekt der Erdenverkörperung der Erde»
  FMC D: GA 132: Reihe «Evolution in the Aspect of Realities». Titel «Inner Aspect of the Earth-Embodiment of the Earth»; GA 132: Reihe «Inner Realities of Evolution». Titel «Inner Aspect of the Earth-Embodiment of the Earth»
- [ ] `19150104` — «Platisch-architektonisches» → «Plastisch-architektonisches»
  FMC B: GA 275: Titel «Die architektonischen Prinzipien des Dornacher Baues. Pythisches, prophetisches und geisteswissenschaftliches Hellsehen»
  FMC D: GA 275: Reihe «Art as Seen in the Light of Mystery Wisdom». Titel «Working with Sculptural Architecture II»
- [ ] `19161126` — «Fort schritt» → «Fortschritt»; «Heraufbeschören» → «Heraufbeschwören»; «der heute Mensch» → «der heutige Mensch»
  FMC B: GA 172: Titel «Die Schuld der Religionsbekenntnisse am Hang der Seelen zum Materialismus. Der wahre Weg zum Christus. Technischer Fortschritt und Berufskarma»
  FMC D: GA 172: Reihe «The Karma of Vocation»; GA 172: Reihe «The Relation of Man to the Hierarchies». Titel «The Relation of Man to the Hierarchies»
- [ ] `19170113` — «Dreitschkes» → «Treitschkes» (beide Vorkommen im Titel)
  FMC D: GA 173c: Reihe «The Karma of Untruthfulness II»
- [ ] `19170419` — «Heidenturn» → «Heidentum»
  FMC B: GA 175: Titel «Vortrag 7: Römische Cäsaren, Heidentum, Christentum»
  FMC D: GA 175: Reihe «Building Stones for an Understanding of the Mystery of Golgotha»
- [ ] `19171005` — «nachatlangischen» → «nachatlantischen»; «materialisch» → «materialistisch»
  FMC B: GA 292: Titel «Vortrag 10: Betrachtung über die neue Entwicklungsgeschichte der Menschheit, anknüpfend an die zwei Bilder Raffaels «Disputa» und «Schule von Athen»»
  FMC D: GA 292: Reihe «The History of Art II». Titel «“Disputa” of Raphael — the School of Athens»
- [ ] `19171022` — «Städtkultur» → «Städtekultur»
  FMC B: GA 292: Titel «Vortrag 12: Griechische und altchristliche Kunst. Symbolische Zeichen. Das Mysterium des Goldes»
  FMC D: GA 292: Reihe «The History of Art II». Titel «Greek and Early Christian Art, Symbolic Signs, the Mystery of Gold»
- [ ] `19211030a` — «dramatischen dramatischen» → «dramatischen»; «Bidl» → «Bild»
  FMC B: GA 277: Titel «Einleitende Worte zur öffentlichen Eurythmie-Aufführung»
  FMC D: GA 277c: Reihe «The Origin and Development of Eurythmy 1920–1922». Titel «Eurythmy Performance»

---

## 6. Bewusst offen gelassen

- **578 Vorträge mit leerem `vortragstitel`**, keiner davon in einer Reihe außer `19070929b` und `19130320a` (oben). Dieselbe Feststellung auf 578 Zeilen wiederholt sich. Wo die API einen Titel hat, steht er in Abschnitt 7.
- **84 Reihen, 623 Vorträge**, deren Titel nur «Vortrag N» ist und deren Nummern lückenlos laufen. In der API heißen diese Vorträge fast durchgehend «Erster Vortrag», «Zweiter Vortrag» und so weiter. Einzeltitel fehlen auch dort.

---

## 7. Namen aus anthroposophy.ai

Abgefragt am 2026-12-17: `GET /v1/steiner/ga/{ga}?lang=de` für die 136 Bände, in denen Vorträge ohne Einzeltitel stehen. Ein Titel wird nur vorgeschlagen, wenn an diesem Tag in diesem Band genau ein Vortrag liegt und der Katalog an diesem Tag nur einen Eintrag dieses Bands hat. Stehen zwei Vorträge auf demselben Tag, gehört der API-Titel leicht dem Nachbarn.

Bände ohne Antwort: GA 85 und GA 244 fehlen (404). GA 252 fehlt (404).

Von den Vorträgen ohne Einzeltitel liefert die API in diesem eindeutigen Fall etwa 400 Titel. Der Großteil davon ist kein neuer Name, sondern eine Gattung: «Aus den Inhalten der esoterischen Stunden — Ort, Datum» (204), «Ansprache zur Eurythmie» oder «Eurythmie-Aufführung» (rund 80), «Fragenbeantwortung», «Sitzung mit dem Dreißigerkreis». Diese Gattungen nicht als Einzeltitel in den Katalog schreiben, solange nicht ausdrücklich gewollt.

### 7.1 Die Lücken aus Abschnitt 4

Die API hat für diese Vorträge keinen eigenen Namen über die Nummer hinaus, außer den hier genannten.

- `19060219`, `19060305` — GA 94: «Erster Vortrag», «Dritter Vortrag». Die Katalognummer 2 liegt auf dem dritten Vortrag der GA.
- `19071116`–`19071125` — GA 100: «Erster» bis «Achter Vortrag», mit einer Lücke (kein vierter an dem Tag von Katalog-«Vortrag 6»).
- `19070128` — GA 96, `1907-01-28_02`: «Das Vaterunser: Eine esoterische Betrachtung». Das ist der Reihenname, kein weiterer Einzeltitel.
  FMC B: GA 96: Titel «Das Vaterunser 1»
  FMC D: GA 96: Reihe «The Lord's Prayer». Titel «The Lord's Prayer: An Esoteric Study»; GA 96: Reihe «Original Impulses fo the Science of the Spirit». Titel «The Lord's Prayer: An Esoteric Study, Prayer and Meditation»
- `19080420`, `19080601`, `19080604` — GA 102: «Achter Vortrag», «Elfter Vortrag», «Zwolfter Vortrag» (so geschrieben).
- `19110606`, `19110607`, `19110608` — GA 15 hat an diesen Tagen keinen Vortrag.
- `19130203c`–`19130207b` — GA 144: «Erster» bis «Vierter Vortrag».
- `19150830b` — GA 163: «Fünfter Vortrag».
  FMC B: GA 163: Titel «Vortrag 5»
  FMC D: GA 163: Reihe «Chance, Providence and Necessity». Titel «Necessity and Past, Chance and Present»
- `19170327` — GA 175: «Achter Vortrag».
  FMC D: GA 175: Reihe «Building Stones for an Understanding of the Mystery of Golgotha»
- `19230516`, `19230518b`–`19230521` — GA 226: «Erster», «Dritter» bis «Sechster Vortrag».
- `19230517c` — GA 226: «Zweiter Vortrag». Der zweite Eintrag desselben Tages (`1923-05-17_02`) heißt «Welten-Pfingsten, die Botschaft der Anthroposophie» und ist nicht Vortrag 2 der Reihe. Prüfen, ob das der Titel von `19230517b` ist (Katalog: «Das Mysterium»).
- `19240612b`–`19240616b` — GA 327: «Vierter», «Fünfter», «Sechster», «Achter Vortrag». Die betitelten Geschwister derselben Tage sind die anderen Einträge.
- `19240622` — GA 236 und GA 260a: «Fünfzehnter Vortrag». «Die Veranstaltungen in Koberwitz und Breslau» ist ein zweiter Eintrag desselben Tages in GA 260a, nicht der Karma-Vortrag.
  FMC D: GA 236: Reihe «Karmic Relationships II». Titel «The Study of Problems Connected with Karma»; GA 260a: Reihe «The Constitution of the General Anthroposophical Society». Titel «The Events in Koberwitz and Breslau»
- `19220828b` — GA 305 an diesem Tag nur «Soziale Impulse in der Gegenwart». Das ist der Titel von `19220828a`. Nicht auf `19220828b` schreiben.
- `19230820b` — GA 227: «Inspiration und Intuition». Das steckt schon im Titel von `19230820a`. Nicht auf den «Vortrag 1» schreiben.
- `19230821b` — GA 227: «Neue und alte Initiationswissenschaft». Das steckt schon im Titel von `19230821a`.
- [ ] `19130320a` — GA 250: «51. Zu den jüngsten Entwicklungen». Soll nur, wenn dieser GA-250-Text gemeint ist, nicht der Haager Zyklus.
  FMC A: Titel «Einleitung zum Zyklus»
  FMC D: GA 250: Reihe «The History of the German Section of the Theosophical Society 1902-1913». Titel «The Latest Developments I»
- [ ] `19240820b` — GA 311: «Fragenbeantwortung». Siehe 3.4.
  FMC B: GA 311: Reihe «Pädagogischer Kursus für die Lehrer der in London neu zu begründenden Schule mit Waldorfschul-Pädagogik». Titel «Diskussion»
  FMC D: GA 311: Reihe «The Kingdom of Childhood». Titel «Answers to Questions»
- `19070929b` — ohne GA, in der API nicht zuordenbar.
  FMC A: Titel «E.S.»

### 7.2 Einzeltitel, die sich einsetzen lassen

Eindeutige Tages-Treffer mit einem eigenen Wortlaut. Führende GA-Nummern («7. », «15. ») beim Einsetzen weglassen oder behalten, je nach dem übrigen Katalog.

- [ ] `19071226` — Die Stellung des Menschen zu seiner Umwelt
  FMC B: GA 101: Reihe «Okkulte Zeichen und Symbole in ihrer Beziehung zur astralen und geistigen Welt»
  FMC D: GA 101: Reihe «Myths and Legends, Occult Signs and Symbols». Titel «The Relationship Between People and Their Environment»
- [ ] `19071227` — Gruppen-Ich und Individual-Ich
  FMC B: GA 101: Reihe «Okkulte Zeichen und Symbole in ihrer Beziehung zur astralen und geistigen Welt»
  FMC D: GA 101: Reihe «Myths and Legends, Occult Signs and Symbols». Titel «Group Ego and Individual Ego»
- [ ] `19071228` — Formen und Zahlen in ihrer geistigen Bedeutung
  FMC B: GA 101: Reihe «Okkulte Zeichen und Symbole in ihrer Beziehung zur astralen und geistigen Welt»
  FMC D: GA 101: Reihe «Myths and Legends, Occult Signs and Symbols». Titel «Forms and Numbers in their Spiritual Significance»
- [ ] `19071229` — Bildhafte Vorstellungen als notwendiges Erziehungsmittel zur Geistesschulung
  FMC B: GA 101: Reihe «Okkulte Zeichen und Symbole in ihrer Beziehung zur astralen und geistigen Welt»
  FMC D: GA 101: Reihe «Myths and Legends, Occult Signs and Symbols». Titel «Pictorial Representations as a Necessary Educational Tool for Mental Training»
- [ ] `19090516` — Alte Offenbarung und neuzeitliches Fragenlernen
  FMC D: GA 104a: Reihe «Reading the Pictures of the Apocalypse». Titel «Lecture II-VII»; GA 109: Reihe «The Principle of Spiritual Economy». Titel «Ancient Revelations and Learning: How to Ask Modern Questions»
- [ ] `19101002` — Das Dreieck mit dem Auge
  FMC A: Titel «E.S.»
- [ ] `19110103` — Die Grundsteinlegung des Stuttgarter Hauses
  FMC B: GA 284: Titel «Grundsteinlegung des Zweighauses»
  FMC D: GA 284: Reihe «Images of Occult Seals and Columns». Titel «The Laying of the Foundation Stone of the Stuttgart Building»
- [ ] `19111231c` — Zirkel und Richtmaß
- [ ] `19120112` — Glaube, Liebe, Hoffnung
  FMC A: Titel «Glaube, Liebe, Hoffnung»
  FMC D: GA 246: Reihe «Supplements to Member Lectures». Titel «Faith, Love and Hope»
- [ ] `19120507b` — Der rechte Winkel
  FMC D: GA 265: Reihe «The History of the Esoteric School 1904–1914, Volume Two». Titel «Preparatory Lesson I»
- [ ] `19130123` — Karmische Folgen von Bequemlichkeit und Lügenhaftigkeit
  FMC A: Titel «Zweigvortrag»
  FMC D: GA 246: Reihe «Supplements to Member Lectures». Titel «The Karmic Consequences of Laziness and Mendacity»
- [ ] `19130210` — Zu den Inhalten des vierten Grades
- [ ] `19130218` — Wahrheiten der Geisteswissenschaft — Einiges über «Rechnende Pferde» (API stellt «XXIV. » davor)
  FMC D: GA 69e: Reihe «About Horses That Can Count and Calculate». Titel «About Horses That Can Count and Calculate»
- [ ] `19040714` — An Mathilde Scholl in Köln (GA 264; GA 266a nennt denselben Tag nur «Esoterische Stunde»)
  FMC B: GA 266a: Titel «E.S.»
  FMC D: GA 264: Reihe «The History of the Esoteric School 1904–1914, Volume One». Titel «To Mathilde Scholl in Cologne»; GA 264: Reihe «The History of the Esoteric School 1904–1914, Volume One». Titel «The Nature and Work of the Masters II»
- [ ] `19051004b` — An Adolf Kolbe in Hamburg (GA 264)
  FMC B: GA 266a: Titel «E.S.»
  FMC D: GA 264: Reihe «The History of the Esoteric School 1904–1914, Volume One». Titel «To Adolf Kolbe in Hamburg»
- [ ] `19060626b` — Zu den vier Grundsätzen
- [ ] `19041030a` — Protokoll der zweiten Generalversammlung der Deutschen Sektion der Theosophischen Gesellschaft
  FMC A: Titel «2. Generalversammlung der Deutschen Sektion der Theosophischen Gesellschaft: Begrüßung und Bericht»
  FMC D: GA 250: Reihe «The History of the German Section of the Theosophical Society 1902-1913». Titel «Report of the General Assembly of the German Section»
- [ ] `19050122` — Protokoll zur ausserordentlichen Generalversammlung der Deutschen Theosophischen Gesellschaft (DTG)
  FMC D: GA 250: Reihe «The History of the German Section of the Theosophical Society 1902-1913». Titel «Protocol of the Extraordinary General Assembly of the German Theosophical Society (DTG)»
- [ ] `19130207a` — Erste Abschiedsrede zur Generalversammlung
  FMC A: Titel «(Erste) Abschiedsrede zur I. Generalversammlung der Anthroposophischen Gesellschaft»
  FMC D: GA 251: Reihe «The History of the Anthroposophical Society 1913–1922». Titel «First Farewell Address to the General Assembly»
- [ ] `19140306` — Inneres Wesen des Menschen und Leben zwischen Tod und neuer Geburt (API: «17. »)
  FMC D: GA 69d: Reihe «Death and Immortality in the Light of Spiritual Science». Titel «The Inner Nature of the Human Being and Life Between Death and Rebirth»
- [ ] `19190423a` — Proletarische Forderungen und deren künftige praktische Verwirklichung
  FMC B: GA 330: Titel «Vortrag für die Arbeiter und Angestellten der Waldorf-Astoria-Zigarettenfabrik A.G.»
  FMC D: GA 330: Reihe «The Reorganization of the Social Organism». Titel «Proletarian Demands and Their Future Practical Realization»
- [ ] `19190425` — Was und wie soll sozialisiert werden?
  FMC B: GA 330: Titel «Vortrag für die Arbeiter der Daimler-Werke»
  FMC D: GA 330: Reihe «The Reorganization of the Social Organism». Titel «What and How Should Socialization Take Place?»
- [ ] `19190508` — Versammlung der Arbeiterausschüsse der grossen Betriebe Stuttgarts
  FMC B: GA 331: Titel «Dritter Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «1st Assembly of the Workers' Committees of the Large Enterprises of Stuttgart»
- [ ] `19190522` — Erster Diskussionsabend
  FMC B: GA 331: Titel «1. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «First Discussion Evening»
- [ ] `19190528` — Zweiter Diskussionsabend
  FMC B: GA 331: Titel «2. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «Second Discussion Evening»
- [ ] `19190605` — Dritter Diskussionsabend
  FMC B: GA 331: Titel «3. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «Third Discussion Evening»
- [ ] `19190614` — Vierter Diskussionsabend
  FMC B: GA 331: Titel «4. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «Fourth Discussion Evening»
- [ ] `19190624` — Fünfter Diskussionsabend
  FMC B: GA 331: Titel «5. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «Fifth Discussion Evening»
- [ ] `19190702` — Sechster Diskussionsabend
  FMC B: GA 331: Titel «6. Diskussionsabend mit den Arbeiter-Ausschüssen der großen Betriebe Stuttgarts» / «Diskussion»
  FMC D: GA 331: Reihe «Work Councils and Socialization». Titel «Sixth Discussion Evening»
- [ ] `19200809` — Die Begründung der Dreigliederung aus den sozialen Gesetzmäßigkeiten
  FMC B: GA 337b: Titel «Fragenbeantwortung»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «The Basis for the Threefold Social Order from the Laws of Social Development»
- [ ] `19200823` — Das Testament Peters des Großen
  FMC B: GA 337b: Titel «Öffentlicher Diskussionsabend über Dreigliederung, eingeleitet durch einen Vortrag von Graf Polzer über die Politik im 19. Jahrhundert und das sogenannte «Testament Peters des Großen»»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «The Testament of Peter the Great»
- [ ] `19200830` — Der Künstler im dreigliedrigen sozialen Organismus
  FMC B: GA 337b: Titel «Öffentlicher Diskussionsabend über Dreigliederung, eingeleitet durch einen Vortrag von Herrn Ernst Uehli «Der Künstler im dreigliedrigen sozialen Organismus»»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «The Artist in the Threefold Social Organism»
- [ ] `19200906` — Soziale Erkrankung und Sozialismus
  FMC B: GA 337b: Titel «Öffentlicher Diskussionsabend über Dreigliederung, eingeleitet durch einen Vortrag von Herrn Paul Baumann «Soziale Erkrankung und soziale Gesundung » (Fragmente)»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Social Illness and Socialism»
- [ ] `19200913` — Wirtschaftliche Konjunkturen und Krisen
  FMC B: GA 337b: Titel «Öffentlicher Diskussionsabend über Dreigliederung, eingeleitet durch einen Vortrag von Herrn Dr. E. Schaller «Wirtschaftliche Konjunkturen und Krisen»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Economic Cycles and Crises»
- [ ] `19201001b` — Ein Weg zu freier wissenschaftlicher Arbeit
  FMC B: GA 217a: Titel «Generalversammlung des «Bundes für anthroposophische Hochschularbeit»»
  FMC D: GA 217a: Reihe «The Task of Today's Youth». Titel «A Path to Independent Scientific Work»
- [ ] `19201005` — Fragen zur wirtschaftlichen Praxis I
  FMC B: GA 337b: Titel «Besprechung nach den Vorträgen von Herrn Arnold Ith «Bankwesen und Preisgestaltung in ihrer heutigen und zukünftigen Bedeutung für das Wirtschaftsleben»»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Questions on Economic Practice I»
- [ ] `19201007b` — Fragen zur wirtschaftliche Praxis II (so in der API, «wirtschaftliche»)
  FMC B: GA 337b: Titel «Besprechung nach den Vorträgen von Herrn Dr. R. Boos «Phänonlenologische Sozialwissenschaft »»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Questions on Economic Practice II»
- [ ] `19201009d` — Mitteilung
  FMC B: GA 337b: Titel «Mitteilung vor dem Abendvortrag»
  FMC D: GA 314: Reihe «Physiology and Therapeutics»; GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Announcement»
- [ ] `19201011` — Fragen zur wirtschaftlichen Praxis III
  FMC B: GA 337b: Titel «Zusammenkunft mit wirtschaftlichen Praktikern»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Questions on Economic Practice III»
- [ ] `19201012` — Fragen zum Wirtschaftsleben II
  FMC B: GA 337b: Titel «Einleitender Vortrag zum Frageabend über Dreigliederung des sozialen Organismus (II)»
  FMC D: GA 337b: Reihe «Social Ideas, Social Reality, Social Practice II». Titel «Questions on Economic Life II»
- [ ] `19210521` — Die Naturwissenschaft und die weltgeschichtliche Entwickelung der Menschheit seit dem Altertum I
  FMC D: GA 325: Reihe «Natural Science and the Historical Development of Humanity»
- [ ] `19210522` — Die Naturwissenschaft und die weltgeschichtliche Entwickelung der Menschheit seit dem Altertum II
  FMC D: GA 325: Reihe «Natural Science and the Historical Development of Humanity»
- [ ] `19210614c` — Das Dreieck
  FMC D: GA 342: Reihe «Lectures and Courses on Christian Religious Work I». Titel «Third Lecture»; GA 342: Reihe «Lectures and Courses on Christian Religious Work I». Titel «Fourth Lecture»
- [ ] `19210808` — Diskussionsvotum
  FMC B: GA 320: Titel «Diskussion nach dem Vortrage von Frl. Dr. Rabel über «Entgegengesetzte Lichtwirkungen»»
  FMC D: GA 320: Reihe «Determination Regarding Goethe's Color Theory». Titel «Determination Regarding Goethe's Color Theory»
- [ ] `19210318` — Mitteilung vor dem Vortrag
  FMC D: GA 255b: Reihe «Anthroposophy and its Opponents». Titel «Academic and Nationalistic Opponents VI»; GA 324: Reihe «Anthroposophy and Science»
- [ ] `19220917b` — Über Pädagogik II
  FMC D: GA 246: Reihe «Supplements to Member Lectures». Titel «On Pedagogy II»
- [ ] `19230307` — Das Tonerlebnis im Menschen I
  FMC B: GA 283: Reihe «Zwei Vorträge für Waldorflehrer und Musiker über Musik». Titel «Vortrag 1»
  FMC D: GA 283: Reihe «The Inner Nature of Music and the Experience of Tone»
- [ ] `19230308b` — Das Tonerlebnis im Menschen II
  FMC B: GA 283: Reihe «Zwei Vorträge für Waldorflehrer und Musiker über Musik». Titel «Vortrag 2»
  FMC D: GA 283: Reihe «The Inner Nature of Music and the Experience of Tone»
- [ ] `19230214b` — zwei Treffer: GA 217a «Die drei Hauptfragen für die anthroposophische Jugendbewegung», GA 259 «Ansprache bei einer Zusammenkunft mit der Jugendgruppe». Prüfen, welcher Eintrag gemeint ist.
  FMC B: GA 217a: Titel «Zusammenkunft mit einer Jugendgruppe der Anthroposophischen Gesellschaft»; GA 259: Titel «Zusammenkunft mit einer Jugendgruppe der Anthroposophischen Gesellschaft»
  FMC D: GA 217a: Reihe «The Task of Today's Youth». Titel «The Three Main Questions for the Anthroposophical Youth Movement»; GA 259: Reihe «The Fateful Year of 1923». Titel «Address at a Meeting with the Youth Group»
- [ ] `19230224` — Die sechsten und zugleich letzten Stuttgarter Verhandlungen vor der Delegiertentagung am 24. Februar 1923
  FMC B: GA 259: Titel «Sitzung mit dem «Dreißiger-Kreis»»
  FMC D: GA 259: Reihe «The Fateful Year of 1923». Titel «The Sixth and Final Proceedings Before the Delegates' Conference»
- [ ] `19230301b` — Ansprache in einer Sitzung des «Bundes für Freies Geistesleben»
  FMC B: GA 259: Titel «Besprechung mit den Leitern des «Bundes für freies Geistesleben»»
  FMC D: GA 259: Reihe «The Fateful Year of 1923». Titel «Address at a Meeting of the “Association for Free Intellectual Life”»
- [ ] `19230422b` — Generalversammlung der Anthroposophischen Gesellschaft in der Schweiz
  FMC B: GA 259: Titel «Generalversammlung der Anthroposophischen Gesellschaft in der Schweiz»
  FMC D: GA 259: Reihe «The Fateful Year of 1923». Titel «Annual General Meeting of the Anthroposophical Society in Switzerland»
- [ ] `19230517a` — Die Begründung der norwegischen Landesgesellschaft
  FMC B: GA 259: Titel «Gründungsversammlung der «Norwegischen Anthroposophischen Gesellschaft»»
  FMC D: GA 259: Reihe «The Fateful Year of 1923». Titel «The Founding of the Norwegian Branch»
- [ ] `19230610a` — Generalversammlung der Anthroposophischen Gesellschaft in der Schweiz
  FMC A: Titel «Generalversammlung der Anthroposophischen Gesellschaft in der Schweiz»
  FMC D: GA 259: Reihe «The Fateful Year of 1923». Titel «Annual General Meeting of the Anthroposophical Society in Switzerland»
- [ ] `19231113` — Die Gründung der holländischen Landesgesellschaft während der Herbstveranstaltung der anthroposophischen Bewegung in Holland
  FMC D: GA 231: Reihe «Supersensible Man»; GA 259: Reihe «The Fateful Year of 1923». Titel «Welcome Address for Members Before Supersensible Man, Lecture I»
- [ ] `19240422c` — Besprechungen mit praktizierenden Ärzten I
  FMC B: GA 314: Titel «Zusammenkunft mit praktizierenden Ärzten»
  FMC D: GA 314: Reihe «Meetings with Practicing Physicians». Titel «First Discussion»
- [ ] `19240423b` — Besprechungen II
  FMC B: GA 314: Titel «Zusammenkunft mit praktizierenden Ärzten»
  FMC D: GA 314: Reihe «Meetings with Practicing Physicians». Titel «Second Discussion»
- [ ] `19240525a` — Etwas von der Stimmung, die in den Zweigversammlungen sein sollte
  FMC B: GA 260a: Titel «Generalversammlung der Anthroposophischen Gesellschaft in Frankreich»
  FMC D: GA 260a: Reihe «The Constitution of the General Anthroposophical Society». Titel «What is the Tone which should prevail in the Group Meetings?»
- [ ] `19150902` — Zweiter oder Apollinischer Kurs XVI
  FMC B: GA 277a: Reihe «Die Entstehung und Entwicklung der Eurythmie - Zweiter Kurs: Das apollinische Element». Titel «Vortrag 15a»
  FMC D: GA 277a: Reihe «The Origin and Development of Eurythmy 1912–1918». Titel «The Apollonian Course XVI»
- [ ] `19150906a` — Programm zur Aufführung
  FMC B: GA 277a: Reihe «Die Entstehung und Entwicklung der Eurythmie - Zweiter Kurs: Das apollinische Element»
  FMC D: GA 277a: Reihe «The Origin and Development of Eurythmy 1912–1918». Titel «The Apollonian Course XVII»

`19190422b` bricht in der API mitten im Titel ab: «Öffentlicher Vortrag für die Versammlung der Unterzeichner des Aufrufes «An das deutsche Volk und an die Kulturwelt». So nicht übernehmen.

`19230226` und `19230227a` liefert die API auf Englisch («Report on the Meeting of the Delegates II/III»). Deutsch nachziehen, bevor der Titel gesetzt wird.
