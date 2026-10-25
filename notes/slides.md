# Redesign notes

Working branch: `redesign`. Nothing is committed unless the user asks.

## Hard constraints (from the author)

- Slide order is fixed. Never reorder.
- Timings and texts may be revised together with the author.
- Author must be able to adjust order or add/remove slides without complete rework. 
- Adjusting JS code is okay.
- Build everything on this branch with flake.nix, .envrc, Taskfile.yml.
- Author's spoken narration goes into these notes. It becomes speaker notes and self-learner text in the new deck.
- Language of narration: German, kept verbatim. Structural notes: English.
- No proposals before the walkthrough is done. Collect only.

## Cross-cutting observations (collected, not yet proposals)

- Steps today: nested `.slide` children (deck.step) plus empty marker divs `.anim-show|addclass|removeclass|continue`.
- Canvas/JSXGraph slides (2, 8, 17) use a JS stepper: `{init, hasMoreSteps, step, stop}`.
- Repeated slides: `f(a)=g^a mod p` appears at 5, 9, 13.

## Slide inventory (current state, order is fixed)

| # | Slide | Mechanism | Steps |
|---|---|---|---|
| 1 | Title "Das S in HTTPS" | html (done) | - |
| 2 | intro canvas (done) | intro.js | 20 |
| 3 | Ausgangs-Situation (done) | html li steps, .anim-show, screenshot | 5 |
| 4 | Grundidee (done) | html blockquote bullets | 2 |
| 5 | f(a)=g^a mod p (done) | MathJax | 1 state |
| 6 | Modulo (done) | 5 revealed lines | 5 |
| 7 | Modulo 11 clock (done) | css rotate, add/remove class chain | 6 |
| 8 | exponential canvas (done) | exponential.js | 11 |
| 9 | f(a)=g^a mod p (repeat) (done) | MathJax | 1 state |
| 10 | Potenzrechnung (done) | 3 revealed lines | 3 |
| 11 | Kommutativ (1) (done) | 7 revealed lines | 7 |
| 12 | Kommutativ (2) Alice/Bob (done) | css transitions, ~14 anim directives | 9 |
| 13 | f(a)=g^a mod p (repeat) (done) | MathJax | 1 state |
| 14 | Taschenrechner (done) | link, tinyurl, QR | 1 state |
| 15 | Selber machen (done) | 2x DH-Form.png + live windows | 1 state |
| 16 | Elliptische Kurven (done) | title | 1 state |
| 17 | elliptic2 JSXGraph (done) | elliptic2.js | 10 |
| 18 | Danke (done) | title | 1 state |
| 19 | Fragen? (done, optional) | title | 1 state |
| 20 | Lizenz und Referenzen (done) | html | 1 state |

## Per-slide notes

(One section per slide: content, narration, animation behavior, must-keep.)

### Slide 1 - Title

**Content today**
- `<h1>Das "S" in HTTPS</h1>`.
- Floated right link "(Die Formulare)" to `resources/img/DH-Form.odt`.
- No steps, no animation.
- Page `<title>` is "Diffie-Hellmann for Everyone" (typo: the name is Hellman).

**Narration (verbatim)**

> Ich möchte mit euch heute gerne über das "S" in HTTPS sprechen. Ja, das steht albernerweise tatsächlich für "sicher", weil es mit Verschlüsselung zu tun hat.
>
> Ich habe mich immer ein bisschen geärgert, dass verschlüsselung dargestellt wird als wäre es ein unnahbares hoch-mathematisches konzept, bei dem es für normale Menschen keine hoffnung gibt es jemals zu verstehen ohne eine Vorlesung in Algebra oder so zu besuchen.
>
> Das stimmt nämlich nicht, und gemeinsam werden wir heute den Beweis dazu antreten: es ist nicht nötig das ganze so weit zu abstrahieren, dass man über Farbtöpfe oder Zahnpastatuben spricht. Wenn es nur darum geht die grundlegenden Mechanismen zu verstehen, reicht aus was ihr in der Schule gelernt habt. Und weil das bei den ein oder anderen vielleicht auch nicht gerade gestern war, gehen wir die sachen auch nochmal gemeinsam in aller ruhe durch.

**Pedagogical intent**
- Thesis of the whole talk: crypto basics need only school math, no abstraction into analogies.
- Explicit stance against the paint-mixing / toothpaste-tube analogies. The deck must use real numbers.
- Promise to the audience: the school math is revisited slowly (this is what the modulo and power slides deliver).
- Tone: casual, slightly self-ironic ("albernerweise").

**Must keep**
- Title text "Das "S" in HTTPS".
- The promise "school math is enough" is the frame for all later slides.

**Decisions (author)**
- Forms link: not needed. Workshop used paper forms and physical dice. Since Corona it also runs remote with an electronic form. Future direction is open. No print shortcut on the title slide.
- "sicher" for "secure" is literal, not a pun. It only sounds silly today. Keep the narration as is.
- No date on the title slide (deck is reused).
- No author name anywhere in the deck. The author uses two names (pseudonym privately, real name professionally) and wants to keep the contexts separate. Logo and occasion: no strong opinion.

**Flags for later (not proposals)**
- Slide 20 has a CC BY badge. CC BY needs attribution, which conflicts with "no name". Needs a decision there.
- Name leaks outside the deck: the GitHub Pages URL, README links, and git commit authors all contain the pseudonym. A fresh repo or rewritten history would be needed for real separation.
- Page `<title>` typo "Hellmann" (the name is Hellman). Same in slide 4.

### Slide 2 - Intro canvas (`src/js/intro.js`)

**Mechanism today**
- Empty `<canvas class="content">`, forced to 700x700 by glue code. All drawing in `intro.js`, rAF loop, own stepper copy.
- Image-based actors: client / shop (ebay logo) / hacker. Alternate cast "JB / M / Dr. No" (Bond film) via `useJB()`.
- Objects: protocol line, tap dot, tap line to intruder, message text (orig), message copy, two codebooks (otpbooklet.jpg, top left and top right).
- Every object has `activate/deactivate`. Steps only toggle those and trigger moves.
- Message speed depends on canvas width (`/ maxWidth`), not on real time.
- Step counter is reset only in `init`, so re-entering the slide restarts correctly. Going back from slide 3 into slide 2 re-inits (full restart, not the last state).

**Step list (20 forward presses). Initial state: only the client is visible.**

Part A - plain channel
1. Server (ebay) appears.
2. Message "7626" appears next to the client.
3. Line between client and server appears.
4. Message travels to the middle of the line.
5. A dot appears on the line (the tap point).
6. A line goes from the dot down to the hacker, hacker appears.
7. Message continues to the server. A copy ("7626") appears at the middle and moves down to the hacker.

Part B - scene reset, cast change to Bond story, codebook
8. Everything disappears. Client is now JB (Sean Connery), server will be M, hacker will be Dr. No. Only JB visible.
9. Message "7626", M and the line appear.
10. Tap dot, tap line and Dr. No appear.
11. Two codebooks appear (JB top left, M top right).
12. Message text changes to "7626 + 60811".
13. Message text changes to the computed sum "68437" (message and copy).
14. Message travels to the middle.
15. Message continues to M. Copy "68437" travels down to Dr. No.
16. Message teleports next to M, text "68437- 60811" (M subtracts the key).
17. Text changes to "7626" at M's position (M can read it).
18. Message jumps back to the left start ("7626"). Copy is removed. Cast reverts to client / shop / hacker. Codebooks stay.
19. Codebooks disappear.
20. Message text "7626 + Key", copy "Key" appears next to the server side.

(Counted from the `steps` array: 20 entries. My first overview said 19, that was wrong.)

**Code observations (collected, no proposals)**
- Number hard-coded: 7626, 60811, 68437 (sum computed in code, but wrong operator spacing in one string: `'68437- 60811'`).
- Step 20 ("Key") has no follow-up animation: it ends on this static picture. Probably a hand-off to slide 3 ("key must not go over the line").
- Unused import `./stepper.js`. Images reload on each init.
- Image files: sean_connery.jpg, m.jpg, dr_no.jpg (Bond film stills/portraits, rights unclear), client.jpg, ebay.png, hacker.jpg, otpbooklet.jpg.

**Narration** (WEITER = author presses the arrow key. Animation pauses between steps. Text in backticks = what happens on screen.)

Part A, plain channel
1. `Only client visible: a person with a shopping cart.` "Wenn ich im Internet Einkaufen will" WEITER
2. `eBay logo appears (server).` "z.B. bei Ebay, dann gibt es dabei einen Zeitpunkt, wo ich dann ebay auch sagen muss, wie ich bezahlen will." WEITER
3. `7626 appears (the secret to transmit).` "Dazu muss ich dann beispielsweise die geheimnummer meiner Kreditkarte übertragen, oder ein ähnliches Geheimnis. Und das soll dann zu ebay" WEITER
4. `Direct line to eBay appears.` "aber das internet ist ja nun keine direkte Verbindung, wie ein Telefon." WEITER
5. `7626 moves to the middle.` "Statt dessen gibt es viele Zwischenschritte," WEITER
6. `Dot appears in the middle.` "und an jedem dieser Zwischenschritte können die übertragenen Daten angeschaut werden" WEITER
7. `Branch from the dot to a listener: a "hacker" in a balaclava in front of a Matrix-green background.` "zum Beispiel auch von Hackern. Die erkennt man ja bekanntermaßen daran dass sie mit Maske am Computer sitzen." WEITER
8. `A copy of 7626 moves to the hacker, the original to eBay.` "Und das Geheimnis, die eigentlich nur zu ebay sollte, landet plötzlich in den händen von Kriminellen."

Scene change
9. "Wären wir in den 50-er Jahren, und ich wäre James Bond," WEITER
10. `Line to M (or Q, whoever is Bond's boss) appears.` "und ich würde versuchen die geheimen koordinaten eines Goldschatzes oder so zu übertragen," WEITER
11. `Branch to Blofeld with cat appears.` "und blofeld würde versuchen die Leitung abzuhören, um den Schatz schnell zu rauben," WEITER
12. `Codebooks appear.` "dann hätte ich von 'M' im vorfeld ein kleines Codebuch bekommen, und er hätte eine identische Kopie behalten. Und damit könnte ich die richtige zahl für den heutigen Tag da heraussuchen und zu den koordinaten drauf-addieren" WEITER
13. `7626 + 60811 = 68437 appears.` "60811 ist in diesem Beispiel also der schlüssel, den ich benutze um die Koordinaten zu verschlüsseln." WEITER
14. `Only 68437 remains.` "Die Verschlüsselte Zahl ist dann 68437. Und nur diese Verschlüsselte Zahl schicke ich dann auch tatsächlich über die Leitung zu 'M'" WEITER
15. `68437 moves to the middle, to the branch to Blofeld.` "Und wenn blofeld das jetzt abhört" WEITER
16. `A copy of 68437 moves to Blofeld, the original to M.` "dann hat er ja im gegensatz zu 'M' kein geheimes Codebuch, aus dem er die richtige Zahl für den heutigen Tag raussuchen kann. 'M' macht das aber, und führt die umgekehrte Operation aus, also eine Subtraktion" WEITER
17. `"68437 - 60811" appears.` "und wenn er dann einmal Minus gerechnet hat, kommt natürlich wieder die ursprüngliche zahl raus" WEITER
18. `7626 appears at M, while Blofeld keeps 68437.` "und der Bösewicht nur irgendeine Zahl hat, mit der er nichts anfangen kann." WEITER

Scene change
19. `Client, hacker, shop appear instead of Bond, Blofeld, M. Codebooks stay (they do not reappear, they just do not vanish). 7626 shown.` "Nun sind aber nicht die 50-er Jahre" WEITER
20. `Codebooks vanish.` "Und obwohl ich nachgefragt habe, wollte mir ebay nicht so ein Codebuch schicken." WEITER
21. `7626 becomes "7626 + Key" on the client side and "Key" on the server side.` "also müssen ebay und ich uns auf irgendeine andere Weise auf ein und dieselbe Zahl einigen, damit mein Geheimnis nicht bei Kriminellen landet. Und übrigens: dieser Key darf natürlich nicht selbst über die Leitung geschickt werden, denn sonst würde der Hacker den ja auch wieder kennen."

Then the author jumps to slide 3 ("Ausgangssituation", "Der gemeinsame Schlüssel darf nicht über die Leitung gehen...").

(Pause points in the author's narration do not map 1:1 to the code steps. Author's pauses: about 21. Code: 20. To be reconciled when the new stepper is built, e.g. the title screen state counts as a pause.)

**Pedagogical intent**
- Three acts: (1) problem: the internet is no direct line, every hop can read along. (2) naive solution: a pre-shared codebook works for Bond but not for eBay. (3) question: how do we agree on the same key without sending it? The key must not go over the wire.
- Bond is only a hook. Only the role matters: agent, headquarters, villain. Plus the dopamine moment when the audience recognises "Blofeld" as the cliche villain. Also shows that the naive one-time-pad style method fails in this situation.
- Basic model: "encrypted secret = secret + number". The author never says "one-time-pad". It is explicitly a simplification. The author will say so later at the right point, probably at the calculator slide.
- Deliberately real numbers, no analogies (see slide 1).

**Decisions (author)**
- Step 13: it would be good if "= 68437" is shown explicitly, if there is space. Otherwise not important (context makes it clear). Today the code shows "7626 + 60811", then only "68437".
- Images: only roles matter. Swapping the Bond images (rights unclear) is open for discussion later. Filename `dr_no.jpg` is actually Blofeld in the narration.

**Must keep**
- All steps in this order and the pause behavior (animation runs until the next pause on arrow key).
- Numbers 7626, 60811, 68437.
- Roles: client/shop/hacker and agent/M/villain with cat.
- Ending state: "7626 + Key" and "Key" on the two sides.
- Codebooks remain visible during the return to the present until their own step.

**Open**
- Author wants to be able to add single steps later in this animation (HTML-level or equivalent, not only in JS). Slide 2 is NOT in the exempt list (only exponential and elliptic2 are).

### Slide 3 - Ausgangssituation

**Mechanism today**
- `<h2>` plus `<ul>`. Steps are nested `.slide` elements (deck.step) and one marker `div.anim-show` (reveals the span `.idee__plain`).
- Screenshot `wireshark-plaintext.png` is an `<li class="slide">`.
- HTML quirk: `<div>` directly inside `<ul>`.

**Steps (6 presses incl. the initial state)**
0. Slide shows "Ausgangssituation" and "Der gemeinsame Schlüssel darf nicht über die Leitung gehen".
1. "weil HTTP ein Plaintext-Protokoll ist" appears (inline, same bullet).
2. Wireshark screenshot appears.
3. "es reicht, wenn ebay und ich uns auf den gleichen Schlüssel einigen".
4. "auch wenn wir auf verschiedenen Wegen zum selben Ziel kommen".
5. "Das Ziel ist ein sicherer Kanal, nicht die Authentifizierung von ebay oder mir - dazu werden Zertifikate benutzt".

**Narration** (WEITER = arrow key)

0. `Slide shows the heading and the first bullet.` "Gehen wir das nochmal durch: der key von ebay und mir darf nicht durchs Internet übertragen werden," WEITER
1. `"weil HTTP ein Plaintext-Protokoll ist" appears.` "weil alle Leute das dann mitlesen könnten. Das Wort "Plaintext" heißt genau das: die Daten werden wie mit einer Postkarte verschickt, und an jeder Zwischenstation können sie dann auch gelesen werden." WEITER
2. `Wireshark screenshot appears: a POST request with Authorization header "Basic ...", below it the base64-decoded text "Credentials: <username>:<password>". The password is blurred to suggest it is real.` "Ich hab mal den Netzwerk-Traffic von meinem Rechner mitgeschnitten, während ich mich auf einer unsicheren Seite eingeloggt habe. Hier sieht man also meinen Benutzernamen, und daneben auch mein Password. Und genauso könnte das auch jeder andere sehen." WEITER
3. `"es reicht, wenn ebay und ich uns auf den gleichen Schlüssel einigen" appears.` "ebay und ich müssen auf jeden Fall denselben Key haben" WEITER
4. `"auch wenn wir auf verschiedenen Wegen zum selben Ziel kommen" appears.` "aber wir müssen nicht denselben Weg benutzen um diesen Key zu bekommen" WEITER
5. `"Das Ziel ist ein sicherer Kanal, nicht die Authentifizierung von ebay oder mir - dazu werden Zertifikate benutzt" appears.` "und ganz wichtig: hiermit kann ich nicht beweisen dass am anderen Ende auch wirklich ebay, bzw. 'M', sitzt. Hier geht's wirklich nur darum dass zwischendrin niemand mitlesen kann. Zertifikate sind damit auch verwandt, aber damit bechäftigen wir uns heute nicht. Ohne Zertifikate sind dann so spannende Angriffe wie Man-In-The-Middle möglich - vielleicht haben wir später genug zeit das einmal gemeinsam durchzuspielen." WEITER

Then: next slide "Grundidee von Diffie-Hellmann".

**Pedagogical intent**
- Recap of the end of slide 2: the key must not travel the wire. Reason: HTTP is plaintext (postcard metaphor, the only analogy used).
- Evidence by real capture, not by claim: the author's own login in cleartext.
- Key insight: both sides need the same key, but not the same way of getting it.
- Scope limit: this gives a confidential channel, not authentication. Certificates are named and parked. Man-in-the-middle is a possible bonus topic if time is left.

**Decisions / issues (author)**
- The screenshot is hard to read at presentation size. Other ways to show it are welcome (not decided).
- The screenshot contains the author's real name as the username (`tomvollerthun`). This conflicts with the wish from slide 1 to keep the real name out of the deck. Must be replaced by a neutral username in any new version. (Flag from me: the current git history and committed PNG still contain it.)
- The password is a fake, blurred to look real. Keep the effect, but a re-created capture would be easier to read.

**Must keep**
- The 6 states and their order.
- The postcard explanation of "Plaintext".
- The statement that authentication and certificates are out of scope.
- The two key statements: same key on both sides, but different ways to reach it.

**Decisions (author), follow-up**
- Real name in the screenshot: an oversight, not dramatic. The persona separation is social only, not security relevant. Still worth replacing when the screenshot is redone.
- Man-in-the-Middle is a live exercise, not a slide. Participants hold pairwise key-exchange forms. The author stands physically between a pair with two extra forms and does one key exchange with each side. Only works when the paired forms exist, so the electronic form (see slide 15 and calc.html) must support a third party in the middle.

### Slide 4 - Grundidee von Diffie-Hellmann

**Mechanism today**
- `<h2>` plus `<blockquote cite="http://example.org">` (placeholder cite URL) with an intro `<p>`, an `<ol>` of two `li.slide`, and a `<cite>`.
- Cite text: "Whitfield Diffie und Martin Hellmann 1976" (typo: Hellman).

**Steps (3 states)**
0. Heading and "Wir benutzen einfach eine Funktion, die zwei Sachen kann:".
1. Point 1: "In die eine Richtung ist sie einfach, in die andere Richtung sehr, sehr schwer (Einweg-Funktion)".
2. Point 2: "Wer von uns sie zuerst ausführt ist egal, solange beide sie ausführen (kommutativ)".

**Narration** (WEITER = arrow key)

0. `Heading and "wir benutzen einfach eine Funktion, die zwei Sachen kann" appear.` "In den siebziger Jahren des letzten Jahrhunderts haben zwei Mathematiker, Diffie und Hellmann, sich mit genau diesem Problem beschäftigt. Und eine Lösung gefunden, die diese zwei Eigenschaften hat:" WEITER
1. `First point appears: one-way function.` "sie soll in die eine Richtung leicht sein, und in die andere Richtung sehr, sehr schwer. Für mich ist beispielsweise Addition, also Plus-Rechnen, nicht so schwer, und die andere Richtung, als Minus, ist auch nicht so wahnsinnig schwer. Anders sieht's aus beim Mal-Rechnen: das bekomme ich auch noch ganz gut hin, aber Teilen ist schon richtig schwer - das konnte ich nie so richtig. Für Computer ist das natürlich beides ganz leicht, aber es gibt Sachen, die sind auch für Computer schwer, und genau darum geht's gleich. Das nennt sich dann Einwegfunktion, oder Trapdoor-Funktion, und offenbar gibt's sogar einige Bundesländer wo sowas schon in der Schule drankommt - davon war mein Mathe-Unterricht jedenfalls weit entfernt." WEITER
2. `Second point appears: commutative.` "und außerdem soll die funktion Kommutativ sein, es soll also egal sein ob erst ebay und dann ich sie ausführe, oder ob erst ich und dann ebay. Wie sowas aussehen kann schauen wir uns gleich genauer an." WEITER

Then: jump to the slide with the Diffie-Hellman formula (slide 5).

**Pedagogical intent**
- Name the historical origin (two mathematicians, 1970s) and the two required properties before any formula. Properties first, formula next.
- One-way: explained with the author's own (self-deprecating) experience: plus/minus feels equally easy, times/divide is clearly harder. Humor lowers the barrier, in line with the "school math is enough" thesis from slide 1.
- Bridge: "for computers both are easy, but some things are hard for computers too, and that is what matters next."
- Terms named in speech: Einwegfunktion, Trapdoor-Funktion. Author remarks some German states teach this in school.
- Commutative: ebay and I run the function, order does not matter. Deliberately left unproven here ("we look at it more closely soon", pays off in slides 11 and 12).

**Open / flags (collected, not proposals)**
- DECIDED (author): do not use the word "Trapdoor" in future. Say "Einwegfunktion" only. (Applies to slide text and narration.)
- Content check (resolved above): "Trapdoor function" is not a synonym for plain "one-way function". A trapdoor has a secret that makes the reverse easy. DH itself uses a one-way function without a trapdoor. The author says "oder", so I flag it only as a possible factual point to decide on, not as a correction to the narration yet.
- Slide text and spoken text differ: slide says "(Einweg-Funktion)", speech adds the plus/minus and times/divide example and the trapdoor remark. Those two examples are not on the slide. Candidates for speaker notes.
- Another small mismatch: "Wer von uns sie zuerst ausführt ist egal, solange beide sie ausführen" (slide) vs. "erst ebay und dann ich, oder erst ich und dann ebay" (speech). Same idea, fine.
- Spelling "Hellmann" -> "Hellman" (slide and page title). Author: always gets this wrong, thanks.
- `cite="http://example.org"` is a placeholder (author did not know, it is invisible in the browser). A real source (the 1976 paper "New Directions in Cryptography") is available if wanted.

**Must keep**
- The 3 states in this order, with both properties named as "Einweg-Funktion" and "kommutativ".
- The "plus/minus easy, times fine, divide hard" personal example (it prepares slide 6 on modulo and division with remainder).

### Slide 5 - Die Formel `f(a) = g^a mod p`

**Mechanism today**
- `<h1>$$f(a) = g^a\:mod\:p$$</h1>` rendered by MathJax 2.7 (CDN). No steps. One state.
- Same slide is repeated as slides 9 and 13 (see below).

**Narration** (author points at each named part while speaking)

`Formula appears. Audience reaction is usually shocked or annoyed.`
>
> Und so sieht die Formel dann aus. So, das war's: ein netter, kurzer Vortrag, schönen Feierabend. Nein, natürlich geht's jetzt erst richtig los, denn auch wenn die Formel gefährlich aussieht, kann sie doch verstanden werden. Wir nehmen die einfach Schritt für Schritt auseinander und schauen uns die Einzelteile an. Und dann ist sie auch nicht mehr so schlimm.
>
> Also, das 'f' hier [zeigt] ist der Name der Funktion. Da steckt man eine Zahl rein, das ist hier das 'a' in den Klammern dahinter. Das ist auch das gleiche 'a' wie hinter dem Gleichheitszeichen. Man steckt also eine Zahl rein, z.B. meine Geheimzahl für ebay, oder James Bond's Goldschatz-Koordinaten, und heraus kommt dann das ergebnis der Funktion. Und hier rechts steht dann, wie man das Ergebnis berechnet: g hoch a modulo p.
>
> Das g steht für Generator - was das genau heißt lassen wir mal weg, sonst wird das doch noch eine Mathe-Vorlesung mit abel'schen Gruppen und so. Für uns reicht's dass das eine kleine Zahl wie 3, 5 oder 16 ist.
>
> Und das p steht für Primzahl, und ist genau das: eine sehr, sehr große Primzahl. ja okay, die muss auch noch ganz, ganz bestimmte Eigenschaften erfüllen, aber für uns reicht aus dass das eine große Zahl ist.
>
> was es mit dem "hoch" und dem "modulo" genau auf sich hat, schauen wir uns jetzt mal an.
>
> WEITER

Then: next slide, the modulo explanation (slide 6).

**Pedagogical intent**
- Deliberate shock, then defusal by humor ("netter, kurzer Vortrag, schönen Feierabend").
- Decompose the formula in the order: f (name), a (input, same a on both sides), result, then g, p, then the unexplained operations "hoch" and "modulo", which are the next slides.
- Examples tie back to slide 2: a = the secret (card PIN, Bond's coordinates).
- Honest simplification, stated aloud: g "Generator", p "Primzahl" with special properties are skipped. Rule of thumb for the audience: g is a small number (3, 5, 16), p is a very big number.
- The author points at parts of the formula while speaking. The pointing is live, not animated.

**Observations (collected, not proposals)**
- Pointing at formula parts is the whole teaching move of this slide. Today there is no on-screen highlight. The new deck could support highlighting the parts in step with the speech. Not decided.
- Technical wording check: "p ist eine Primzahl, große" fine. The narration says g is "eine kleine Zahl wie 3, 5 oder 16". 16 is not a good generator for a prime p in practice (for example 16 = 2^4 has a small order for many p). This is a harmless simplification, flagged only because the author says "kleine Zahl", and the later calculator uses concrete numbers (see `domainparms.sh`). To confirm when we reach the calculator.
- Slide uses a whole-slide `<h1>` for the formula. The three repeats (5, 9, 13) are identical in markup.

**Must keep**
- The formula in exactly this form: `f(a) = g^a mod p`.
- The decomposition order f, a, g, p, then hoch and modulo.
- The two simplification statements about g and p.
- The next slide opens the explanation of modulo.

### Slide 6 - Modulo: Teilen mit Rest

**Mechanism today**
- `<h2>Einwegfunktion: Potenzrechnung mit Modulo</h2>`, `<h3>Modulo: Teilen mit Rest</h3>`, then 5 `div.slide` with MathJax lines.
- Steps are deck.step nested slides. 6 states.

**Steps**
0. Headings only.
1. `4 mod 3 = 1`
2. `5 mod 3 = 2`
3. `6 mod 3 = 0`
4. `7 mod 3 = 1`
5. `8 mod 3 = 2`
(Earlier note said "5 steps". With the initial state there are 6 states, 5 presses.)

**Narration** (WEITER = arrow key)

0. `"Modulo: Teilen mit Rest" visible.` "Modulo ist eigentlich nur ein hochtrabender Name für Teilen mit Rest. Das haben die allermeisten von uns das letzte mal in der ersten oder zweiten Klasse gemacht, also hier eine kleine Erinnerung" WEITER
1. `4 mod 3 = 1` "wenn man versucht 4 durch 3 zu teilen, dann geht die drei genau einmal rein. Aber es bleibt ja noch was übrig: der Rest. Das ist 1" WEITER
2. `5 mod 3 = 2` "Und in die fünf passt die drei auch nur einmal rein, aber es bleibt mehr übrig, nämlich 2 und bei sechs" WEITER
3. `6 mod 3 = 0` "ah, in die sechs passt die drei _zweimal_ rein, und zwar glatt. Da bleibt nichts übrig, das heißt der Rest ist 0" WEITER
4. `7 mod 3 = 1` "und dann geht's so weiter: in die sieben zweimal, und 1 bleibt übrig" WEITER
5. `8 mod 3 = 2` "bei der 8 bleibt als Rest 2. Und so weiter, und so weiter. Und weil das immer wieder von vorne anfängt, wird das auch gerne als Kreis dargestellt." WEITER

### Slide 7 - Modulo 11 als Uhr

**Mechanism today**
- Same two headings as slide 6 (so slide 6 -> 7 looks like one slide continuing, but is a new slide with a transition).
- `.modulo_11` with a centered label `$\mathbb Z_{/ 11}$` and 11 `.mod` divs positioned by hand-written CSS classes `.deg0 ... .deg320` (32.7 degree steps, rotate/translate/rotate-back).
- Numbers in clock order starting at the top (deg0): 2, 3, 4, 5, 6, 7, 8, 9, 10, 0, 1.
- Highlighting: marker divs `.anim-addclass` plus `.anim-removeclass.anim-continue` pairs. The "remove" step runs automatically with the next press (continue chain), so only one number is highlighted at a time. The last one stays highlighted.
- Highlight targets in order: 7 (deg160), 8 (deg192), 9 (deg224), 10 (deg256), 0 (deg288), 1 (deg320).

**Steps (7 states)**
0. Clock without highlight.
1. Highlight 7.
2. Highlight 8.
3. Highlight 9.
4. Highlight 10.
5. Highlight 0.
6. Highlight 1 (stays on screen).

**Narration**

0. `Clock for Z/11 appears.` "Das funktioniert auch für andere Zahlen. zum beispiel die 11. Und das hier (zeigt auf Z/11) heißt dass hier alle Zahlen zu sehen sind, die bei modulo 11 rauskommen." WEITER
1. `Yellow highlight on 7.` "18 modulo 11 wäre z.B. 7, weil die 11 einmal reinpasst und dann 7 übrigbleibt." WEITER
2. `Highlight on 8.` "19 modulo 11 ist 8" WEITER
3. `Highlight on 9.` "20" WEITER
4. `Highlight on 10.` "21" WEITER
5. `Highlight on 0.` "und in die 22 passt die elf dann wieder genau rein und es bleibt nichts übrig. Und so geht's dann weiter, immer im Kreis" WEITER
6. `(author presses WEITER twice at the end.)` The code has one more highlight (1, i.e. 23 mod 11). The author has no speech for it. WEITER

**Pedagogical intent**
- Slide 6: modulo = remainder division, from the first grades of school ("kleine Erinnerung", no maths lecture). Pattern 1, 2, 0, 1, 2 repeats, which motivates the circle.
- Slide 7: generalize to other moduli (11). The circle shows the set of all possible results. Running 18, 19, 20, 21, 22 shows that the circle wraps around: after 10 comes 0.
- The speech introduces the three kinds of "clock" ideas: results are always inside a fixed set, and the numbers wrap.

**Observations (collected, not proposals)**
- RESOLVED: clock layout. I misread it earlier. In CSS `deg0` sits at 3 o'clock (the `2`), and angles run clockwise. So the top of the circle lies between `10` and `0`, and the numbers follow in clockwise order like a classic clock. 7 is lower left, 10 is just left of the top, 0 just right of the top. The layout is correct and intended.
- RESOLVED: the last highlight (1). Author: it gets boring to repeat the same sentence. He pretends the highlight keeps running by itself while the audience moves on to exponential functions. So the silent highlight of 1 is deliberate. Keep it.
- RESOLVED: why 11? No special reason. The author does not want to reuse the same numbers all the time.
- `\mathbb Z_{/ 11}` is unusual notation. Standard forms are Z/11Z or Z_11. Not mentioned in speech beyond "Z/11".
- Highlight steps use a 3-div marker pair per highlight. In the new deck this is one "highlight number n" step.
- The text on slide 7 does not show 18, 19, 20 ... on screen, only the highlight. The speech carries the calculation. A visible label ("18 mod 11 = 7") may help self-learners. Not decided, only a collected idea.

**Must keep**
- Slide 6: examples 4, 5, 6, 7, 8 mod 3 in this order, with results 1, 2, 0, 1, 2.
- Slide 7: clock of Z/11 with the walk 18, 19, 20, 21, 22 ending at the wrap-around (0).
- The visual statement "immer im Kreis".
- The two slides stay adjacent, with slide 6's last sentence leading into slide 7.

### Slide 8 - Exponential (`src/js/exponential.js`)

**Mechanism today**
- Empty canvas, forced to 700x700, drawn by `exponential.js` with an own rAF loop. The slide shows a section of the upper right quadrant of a Cartesian coordinate system (x and y axes drawn in grey, no tick labels or numbers).
- The equation text is drawn in the middle of the canvas (60px Arial).
- Curve = many 4px blue dots, evaluated at `x = i * iteration`, where `iteration = maxX / 1000`.
- Scaler with animated zoom (100 frame steps). Highlight = a vertical and a horizontal line, moving left over time.
- Author wants: steps on this slide may stay in JS code only (exempt from "add steps in HTML").

**Steps (11 forward presses; initial state + 11 = 12 states)**
0. `f(x) = 17 + x`, view x 0..500, y 0..100.
1. `f(x) = 17 + x mod 97`.
2. `f(x) = 17 * x`.
3. `f(x) = 17 * x mod 97`.
4. `f(x) = 17 ^ x`.
5. Zoom out to x 0..5, y 0..100000. Highlight off.
6. Highlight lines appear at x = 4.
7. Highlight moves left to x = 3.
8. Zoom back to x 0..100, y 0..100. Highlight off. (Note: not the original 500/100 view.)
9. `f(x) = 17 ^ x mod 97`.
10. Highlight lines appear at x = 50.
11. Highlight moves left to x = 30.

**Narration** (WEITER = arrow key)

0. `"f(x) = 17 + x" and its graph.` "Lasst uns mal anschauen welchen Effekt diese Modulo-Rechnungen auf verschiedene Operationen hat. Hier haben wir wieder eine Funktion. Ich stecke das x rein, also die position hier unten auf der X-Achse, und ich bekomme 17 plus diese Position wieder raus, und das ist dann die Position hier auf der Y-Achse (zeigt jeweils auf X- und Y-Achse). Man kann also sehen, das hier ganz links, da wo die X-Achse anfängt, also 17 plus 0 berechnet wurde, und deswegen fängt der graph auch erst etwas weiter oben an. Aber dann geht's ganz simpel weiter: jedes mal wenn ich ein bisschen nach rechts gehe, geht der graph auch genauso nach oben. Ganz einfach, und auch vorhersagbar. Sowas lieben Hacker natürlich: wenn die funktion vorhersagbar ist, dann können sie ganz leicht raten, wie's weitergeht: ein stück nach rechts, ein stück nach oben." WEITER
1. `"f(x) = 17 + x mod 97". The graph hits the upper edge 5 times and continues at the bottom.` "Und kombiniert mit modulo sieht das dann so aus. Also immer noch für jeden schritt nach rechts einen schritt nach oben, nur dass jetzt da oben abgeschnitten wird, und es hier unten weitergeht. Halt genauso wie das bei dieser Modulo-Uhr eben auch war. (zeigt wie der Graph nach oben steigt und wieder unten weitergeht) halt immer nach oben, bis zur 97, und dann geht's unten wieder weiter. Für Hacker jetzt auch echt nicht so schwer zu erraten wie's weitergeht." WEITER
2. `"f(x) = 17 * x". The visualisation uses whole numbers, so it looks like separate dots rising on the left, not a line.` "Wenn die Operation jetzt nicht plus ist sondern Mal, dann sieht's eigentlich ganz ähnlich aus, nur dass der Graph jetzt steiler nach oben geht." WEITER
3. `"f(x) = 17 * x mod 97". The dots form almost a polka-dot pattern.` "und mit modulo wird wieder oben bei der 97 abgeschnitten und es geht unten weiter. Ja, sind jetzt zwar keine richtigen Linien, aber schon noch ein klar erkennbares Muster. Und für Hacker auch immer noch richtig leicht zu erraten." WEITER
4. `"f(x) = 17 ^ x". Only three lonely dots at the far left.` "Ja und mit Potenzierung, also 17 hoch x, da geht's jetzt so schnell nach oben, dass man fast gar nichts mehr erkennt. Moment, ich zoome mal raus, dann sieht man's besser" WEITER
5. `Zoom animation until the graph looks like a continuous line again.` "Das ist nämlich diese typische Hockey-Schläger-Form, die Exponentielle Funktionen normalerweise haben: links ist das erstmal noch ganz flach, aber wenn's dann losgeht wird die Funktion ganz schnell sehr, sehr groß. Ist in dieser Form für Hacker aber immer noch sehr leicht zu erraten." WEITER
6. `A line from the x axis up to the graph, and from there across to the y axis.` "Schau mal, der Zusammenhang von "ein schritt zur seite" und "ein schritt nach oben oder unten" ist ganz klar zu sehen: wenn ich jetzt hier die x-achse nach links gehe, bewegt sich der zugehörige Wert auf der y-achse immer noch total vorhersagbar" WEITER
7. `The vertical line moves left along the graph, the horizontal line follows.` "So ich zoome mal wieder rein" WEITER
8. `Zoom animation back to the earlier range, where only three dots are visible on the left.` "Aber mit modulo sieht das ganze dann schon ganz anders aus" WEITER
9. `"f(x) = 17 ^ x mod 97". The graph is a set of dots in chaotic positions.` "und da ist der zusammenhang dann plötzlich gar nicht mehr klar" WEITER
10. `The vertical line appears again, with the horizontal line to the y axis.`
11. `The vertical line slowly moves left, the horizontal line jumps chaotically up and down.` "Und in der Tat war eine der großen Leistungen von Diffie und Hellmann mathematisch zu beweisen, dass das nicht nur chaotisch aussieht, sondern wirklich die Entropie in diesem Bereich maximiert. Das bedeutet eben, dass es ganz und gar nicht einfach ist zu erraten welcher wert aus der Funktion herauskommt. Nicht mal für Computer." WEITER
12. `"f(x) = g^a mod p"` (this is slide 9, not part of the canvas) "g hoch a modulo p. Die Funktion ist also in die eine Richtung leicht, und die andere Richtung sehr, sehr schwer. Genau wie wir das am Anfang ja auch wollten." WEITER

(The author's narration steps 10 and 11 are merged in the speech. Code has them as separate presses. The last quote belongs to slide 9, which repeats the formula.)

**Pedagogical intent**
- Walk through 5 functions with one fixed question: "can an attacker guess how it continues?" Answer yes, yes, yes, yes, yes, NO. Only the last one (power with modulo) removes all visible pattern.
- Build-up order: + (linear), + mod, * (steeper), * mod (still a pattern, polka dots), ^ (explodes, needs zoom out to see the hockey stick shape), ^ mod (chaos).
- The horizontal/vertical highlight lines show the actual relation "step on x gives step on y". Predictable for ^ (monotonic), unpredictable for ^ mod.
- Ties to the one-way property: forward direction is easy to compute, but you cannot reason from outputs to inputs. This slide proves the "hard in the other direction" claim visually, not by formula.
- The hacker keeps coming back as the recurring "can he guess it" figure (consistent with slides 2 and 3).
- Closes the loop: the final formula ties the series to the first required property from slide 4.

**Code observations and factual flags (collected, no proposals yet)**
- BUG in step 1: `x => 17 + x % 97` means `17 + (x % 97)` (operator precedence). Values run 17..113, not 0..96. The graph hits the top edge (y max = 100) and is cut by the view, not by the modulo. It does not wrap at 97 as the narration says ("bis zur 97, und dann geht's unten wieder weiter"). Correct is `(17 + x) % 97`. Step 3 (`17 * x % 97`) and step 9 are fine in precedence.
- BUG-ish in step 9 and 11: `Math.pow(17, x) % 97` uses 64-bit floats. 17^13 is greater than 2^53, so from x = 13 on the results are rounding noise, not real residues. The "chaos" on screen is partly float garbage. A real modular power (square-and-multiply, or BigInt) is required for correct values. Also the code samples x at steps of `maxX/1000` (0.1 for x 0..100), so it plots non-integer x too. 17^0.1 mod 97 has no meaning. Only every 10th point is a real value. Narration says "ganzzahlen" for the plus/times graphs, but those also use 0.5 steps (x 0..500).
- Real values: 17 is a primitive-looking base mod 97 only if its order is 96. Not checked. It is the real function, with a period dividing 96, so the true graph repeats every <=96 steps. With x up to 100 you would see the repetition begin at the right edge. Whether this is shown or hidden is the author's choice.
- Claim in the narration (steps 11/12): "Diffie und Hellmann haben mathematisch bewiesen, dass das die Entropie maximiert". I am not aware of such a proof. Security of DH rests on the (unproven) hardness of the discrete logarithm problem. For a prime p, g^a mod p is a permutation-like map for fixed primitive root g, but there is no proof of "maximal entropy" or of hardness. "Nicht mal für Computer" is also an assumption (quantum computers break it via Shor). Needs a wording check with the author. I flag this as a content point, not as a change.
- Highlight speed depends on frame rate (`currentHighlight -= iteration` per frame). Zoom is 100 frames.
- Label text lives in the canvas, centered, drawn on the plot (overlaps with the data). Placeholders `'hey baby;'` and `'wut?'` are defaults only.
- Initial state: `scaled.set(500, 100)` runs at init. The slide reached by going back does not restart the step counter (known bug from the stepper).
- No axis labels or numbers. Author points at the axes by hand. (Steps 1 and 3 say "bis zur 97": nothing marks 97 on the axis.)

**Must keep**
- The 5 function sequence in this order, and the order of zoom out, line, zoom in.
- The three narrative beats: predictable pattern (all variants without the final mod), "hockey stick" needs a zoom out, chaos in the last.
- Numbers 17 and 97.
- Ends on the transition into slide 9.

**Decisions (author) on the flags**
- Precedence bug in step 1: not known before. Fix is welcome (not yet decided how).
- Float math in `Math.pow(17, x) % 97`: author knew, could not do better, wanted the effect and got it visually. Real modular arithmetic is wanted if possible.
- The period after 96: author sometimes mentions it to motivate why p is a big number. It is not central, so he sometimes forgets it. Keep as an optional talking point (speaker note candidate: "with a small p the pattern repeats after p-1 steps, so p must be huge").
- "Entropie maximiert / bewiesen von Diffie und Hellman": author believed it was a fact. TO RESEARCH LATER (keep in mind, do not change the narration until the research is done). My current understanding: no such proof is known, security rests on the unproven hardness of the discrete logarithm.
- RESEARCH RESULT (author): if the exponent a is chosen perfectly at random, g^a mod p is uniformly distributed within its subgroup. Under the DDH assumption the values are computationally indistinguishable from random subgroup elements without the secret. The author confused this with another fact ("proved by Diffie and Hellman that it maximises entropy"). DECISION: reword so it is correct, or drop it. Not yet reworded.
  - My note: the DDH assumption is an unproven assumption, not a theorem. Wording must say "nach heutigem Wissen" or similar, not "bewiesen". Also the uniformity holds over a random exponent, not for the function plotted on slide 8 as such.
- "Nicht mal für Computer": stays. For the audience "Computer" means the machine under the desk or a server, so classical computers. Quantum is a different case and not meant.
- Highlight speed depends on frame rate: author had not noticed.
- Axis labels: not needed. They cannot be read from the audience and do not help understanding.

**Open (superseded by the decisions above, kept for reference)**
- Does the author want the real function (true modular arithmetic) or is the float approximation acceptable? (see flags)
- Entropy / proof claim: keep, soften, or correct? Author decides.

### Slide 9 - f(a) = g^a mod p (repeat 1)

Same markup as slide 5. The author's narration of the end of slide 8 is spoken over the first moments of this slide: "g hoch a modulo p. Die Funktion ist also in die eine Richtung leicht, und die andere Richtung sehr, sehr schwer. Genau wie wir das am Anfang ja auch wollten." 
Slide 9 is complete with this one sentence. There is no further narration. Purpose: close the loop to the first required property of slide 4 (easy one way, very hard the other way), now backed by the graphs of slide 8.
No steps. One state.

### Slide 10 - Potenzrechnung

**Mechanism today**
- `<h2>Potenzrechnung</h2>` and 3 `div.slide` with MathJax. 4 states.

**Steps and narration**

0. `"Potenzrechnung".` "Nachdem wir uns mit dem modulo-Teil der Formel beschäftigt haben" WEITER (this sentence belongs to the transition from slide 9.) "Machen wir mal weiter mit dem anderen Teil, nämlich der Potenzrechnung. So nennt man das, wenn eine Zahl mit sich selber malgenommen wird" WEITER
1. `8^2 = 8 * 8` "Wenn da hoch zwei steht, hat man also zwei achten, die miteinander multipliziert werden" WEITER
2. `8^3 = 8 * 8 * 8` "bei hoch drei sind das schon drei achten und" WEITER
3. `8^4 = 8 * 8 * 8 * 8` "so weiter" WEITER

**Intent**
- Power = repeated multiplication. Exponent = how many copies of the base. Nothing more.
- Base 8 chosen on purpose (author wants to vary numbers, same as 11 on slide 7).

### Slide 11 - Kommutativ (1): Beweisskizze mit 8

**Mechanism today**
- `<h2>Kommutativ</h2>` plus 7 `div.slide` (MathJax), one per line. 8 states.
- Each line ends with `=` except the last.

**Lines (in code, top to bottom)**
1. 8^(2^4) =
2. 8^2 * 8^2 * 8^2 * 8^2 =
3. (8*8) * (8*8) * (8*8) * (8*8) =
4. 8*8 * 8*8 * 8*8 * 8*8 =
5. (8*8*8*8) * (8*8*8*8) =
6. 8^4 * 8^4 =
7. 8^(4^2)

**Narration**

0. `"Kommutativ".` "das wort kommutativ hatten wir ganz am anfang schon mal kurz, das heißt es ist egal ob ich erst das eine oder erst das andere mache. Das sieht bei der Potenzierung zum beispiel so aus:" WEITER
1. `8^2^4` "Wenn hier 8 hoch 2 hoch 4 steht, dann bedeutet das ja, dass ich eine zahl viermal mit sich selbst malnehme. Welche Zahl? acht hoch zwei" WEITER
2. `8^2*8^2*8^2*8^2` "das ist das gleiche wie acht hoch zwei mal acht hoch zwei mal acht hoch zwei mal acht hoch zwei. Und die acht hoch zwei bedeutet auch wieder nur, dass zwei achten miteinander malgenommen werden. Also" WEITER
3. `(8*8)*(8*8)*(8*8)*(8*8)` (read rhythmically) "achtmalacht mal achtmalacht mal achtmalacht mal achtmalacht. Vielleicht könnt ihr euch aus dem Matheunterricht noch daran erinnern, dass man beim malnehmen die Klammern auch weglassen kann" WEITER
4. `8*8*8*8*8*8*8*8` "oder sie auch anders setzen darf wenn man das möchte" WEITER
5. `(8*8*8*8)*(8*8*8*8)` "achtmalachtmalachtmalacht mal achtmalachtmalachtmalacht. Also jeweils vier achten miteinander multipliziert, beziehungsweise hoch 4" WEITER
6. `8^4*8^4` "das macht dann acht hoch vier mal acht hoch vier. Das sind ja ganz offensichtlich zwei gleiche Zahlen, die miteinander multpliziert werden. Da kann man ja dann genausogut hoch zwei schreiben, also" WEITER
7. `8^4^2` "ihr seht also da oben die acht hoch zwei hoch vier, und hier unten die acht hoch vier hoch zwei. Und dazwischen überall die Gleichheitszeichen? Es ist also ganz offensichtlich egal ob ich erst acht hoch vier rechne, und dann hoch zwei, oder ob ich mit acht hoch zwei anfange und dann hoch vier nehme. Ja, das ist natürlich nicht wirklich ein Beweis, wie Mathematiker*innen ihn akzeptabel fänden, aber es zeigt zumindest in welche Richtung so ein beweis gehen müsste." WEITER

**Intent**
- Make commutativity of exponentiation plausible by unfolding to plain multiplication of 8s and regrouping. Uses only the school rule "brackets in multiplication do not matter" (associativity).
- Honesty statement: not a real proof, but shows the direction of one.
- Paying off the promise of slide 4 ("wie sowas aussieht schauen wir uns gleich an").

**MATHEMATICAL FLAG (important, collected, not yet a proposal)**
- The notation on the slide is inconsistent with the narration. By standard convention, `8^{2^4}` means 8^(2^4) = 8^16. The narration and line 2 (`8^2 * 8^2 * 8^2 * 8^2`) describe (8^2)^4 = 8^8. These are NOT equal. The same holds for `8^{4^2}` = 8^16 vs. the narrated (8^4)^2 = 8^8.
- The intended statement is (8^2)^4 = (8^4)^2 = 8^8. As typeset, the first line is a different number than line 2, so a sharp-eyed attendee could object.
- Fix is in the notation only: write (8^2)^4 and (8^4)^2, or 8^(2*4). The narration stays valid.
- Same issue on slide 12 (below).

### Slide 12 - Kommutativ (2): Alice und Bob

**Mechanism today**
- Section with class `kommutativ`. `<h3 class="kommutativ_formula">` holding `3^{4^5}` plus three spans `.kommutativ_2/3/4` revealed by `.anim-show`.
- Colors: the exponent 4 is blue (Alice), 5 is green (Bob).
- `.kommutativ_head` with "ALICE (4)" left and "BOB (5)" right (30% and 70% margin).
- `.kommutativ_original`: `3^4` under Alice, `3^5` under Bob, each shown by its own `.anim-show`.
- `.kommutativ_double`: hidden copies of the same two terms. A chain of `anim-removeclass/addclass` divs (with `anim-continue`) makes each copy visible and flies it to the other side by changing `margin-left` (CSS transition 1s). Then a last step moves the whole block down (margin-top 3em -> 6em).
- `.kommutativ_final`: `3^{5^4}` left, `==` center, `3^{4^5}` right. A chain hides the double copies and shows the final row.
- CSS class names are swapped relative to the meaning in places (e.g. `.bob.left` holds Alice's result).

**Steps (code), 10 presses**
1. `3^{4^5}` is visible on entry (state 0).
2. `= 3^{4*5}`
3. `== 3^{5*4}`
4. `= 3^{5^4}`
5. Head "ALICE (4)" and "BOB (5)" appear.
6. `3^4` appears under Alice.
7. `3^5` appears under Bob.
8. The two terms fly across, then move down (one press, chained).
9. Final row: `3^{5^4}` left, `==` center, `3^{4^5}` right (one press, chained).

**Narration**

0. `"3^5^4" (code shows 3^4^5 in blue and green).` "Nur um mal zu zeigen dass das auch mit anderen Zahlen funktioniert.... Nein, jetzt schauen wir mal was die Kommutativität für eine Bedeutung im Schlüsselaustausch hat." WEITER
1. WEITER (skipped, the author does not say anything)
2. WEITER (skipped. Author note: "vielleicht sollte der Teil mit 3^5*4 lieber weg. den überspringe ich eh meist")
3. `3^4^5 = 3^4*5 == 3^5*4 = 3^5^4` "da wir für die drei und die vier und die fünf den gleichen Beweisansatz wie eben durchspielen könnten, heißt dass, das dies hier alles gleich ist." WEITER
4. `"ALICE (4)" left, "BOB (5)" right.` "Und wenn wir jetzt sagen, dass 4 der key von Alice ist, und 5 der key von Bob, dann ist das ziel ja immer noch, dass die beiden sich auf denselben gemeinsamen schlüssel einigen. [3^4 appears under Alice] wenn alice jetzt mit ihrem key 3 hoch 4 rechnet" WEITER
5. `3^5 appears under Bob.` "und bob mit seinem key 3 hoch 5" WEITER
6. `3^4 and 3^5 fly to the other side.` "und die tauschen nur das ergebnis aus, dann müssen die das jeweils mit ihrem key nur nochmal potenzieren. Also alice hoch 4 und bob hoch 5" WEITER
7. `Left becomes 3^5^4, right 3^4^5.` "dann ergibt das auf bei Alice drei hoch fünf hoch vier und bei bob drei hoch vier hoch fünf. Und das ist, wie wir oben ja schon gesehen haben, genau das gleiche. Die beiden haben sich also jetzt auf denselben gemeinsamen Key geeinigt, ohne dass dieser exakte Key ausgetauscht werden musste." WEITER

(Mapping between the narrated WEITERs and the code presses is approximate: the author skips presses 1 and 2 without speech. In my reading the sequence is: 3^{4^5} / = 3^{4*5} / == 3^{5*4} / = 3^{5^4} / head / alice / bob / fly / final.)

**Intent**
- First half: restate commutativity with new numbers (3, 4, 5) and the exponent rule (a^b)^c = a^(b*c).
- Second half: first real use of the idea. Alice has secret 4, Bob has secret 5, base 3 is public. Each sends 3^secret. Each raises what they receive to their own secret. Both get the same number. The secret keys 4 and 5 never travel.
- The only thing that crosses the wire is the result of the one-way function.
- Alice = blue = 4, Bob = green = 5. Colors carry meaning across the three states.

**Optional content**
- The step with `3^{5*4}` is usually skipped. Author thinks it could go.
- Also at the end of slide 11: "3^5^4" as an example with other numbers is in the same family of skipped content.

**MATHEMATICAL FLAG (same as slide 11)**
- `3^{4^5}` by convention is 3^(4^5) = 3^1024. The chain `3^{4*5}` equals (3^4)^5 = 3^20, which is not the same. The narrated exchange is (3^4)^5 and (3^5)^4, both = 3^20. So the colored formula should be `(3^4)^5` and `(3^5)^4`. As typeset, the chain `= 3^{4*5}` is false.
- The numbers in the exchange are tiny (3^4 = 81, 3^5 = 243). Fine for explaining. The calculator uses large numbers.
- The idea is right, the notation is the issue.

**Must keep**
- Alice 4 in blue, Bob 5 in green. Base 3.
- Only the powers are exchanged, not 4 or 5.
- Both end with the same value.

### Slide 13 - f(a) = g^a mod p (repeat 2)

**Mechanism**: same markup as slides 5 and 9. One state.

**Narration**

`"f(x) = g^a mod p"` "und das ist der grund warum die Formel genauso aussieht wie sie aussieht: hoch a sorgt dafür dass alice und bob sich auf einen gemeinsamen key einigen können, und das modulo muss dabei sein damit das ganze sicher ist wenn sie ihren ersten teil austauschen. Nochmal: Potenzierung für die einigung auf einen gemeinsamen key, modulo dafür dass ein Hacker das nicht einfach erraten kann - es ist zu chaotisch." WEITER (then slide 14, the calculator)

**Intent**
- Third showing of the formula, each with a new meaning: slide 5 = what the parts are. Slide 9 = one-way (modulo makes it chaotic). Slide 13 = commutative (power makes the shared key possible).
- Two-sentence summary: power -> agreement on a shared key. Modulo -> an attacker cannot guess it.

**Flags**
- The formula says `f(x)` in the notes but `f(a)` on the slide. Fine.
- The first half of the narration ("das modulo muss dabei sein damit das ganze sicher ist") is a simplification: modulo also keeps the numbers small enough to compute. Not necessarily a change.
- With mod, commutativity holds because (g^a mod p)^b mod p = g^(a*b) mod p. The slides show it without mod. The narration implies that the argument carries over. It does, but the slides never say so. Candidate for a speaker note.

**Decisions (author) on slides 10-13**
- Entropy claim: needs a more fitting wording, or it is dropped completely. Not yet decided which.
- Exponent notation flag (`8^{2^4}` vs. (8^2)^4): author does not care, because the rendered result looks correct to him. Noted: this is a stated decision, not a fix. (My view stays: as typeset it reads 8^(2^4). A mathematical attendee can object. Cheap to fix later.)
- Modulo and commutativity ((g^a mod p)^b mod p = g^(ab) mod p): the step is missing on purpose. It usually goes beyond the workshop scope. YES to a speaker note, for a mathematical or very attentive audience.

### Slide 14 - Taschenrechner

**Mechanism today**
- `<h2>Taschenrechner</h2>` and `.theCalculator` with three items: the URL `https://halfdane.github.io/diffie_hellman/calc.html`, a tinyurl `https://tinyurl.com/y4mua3o8`, and a QR code (`qrcode.png`, 599 bytes) of the tinyurl.
- All three lead to the key exchange form in `calc.html`. No steps. One state.

**Narration**

`URL, tinyurl and QR code shown.` "So, jetzt geht's gleich los mit dem interaktiven Teil. Dazu muss die Formel durchgerechnet werden, und eigentlich sollte man meinen, dass die Taschenrechner-App auf euerm Handy dazu geeignet ist, aber die kann leider kein modulo. Nein, auch nicht die vom iPhone. Deswegen habe ich ein kleines Internetformular vorbereitet, dass euch dabei hilft, mit euren Sitznachbarn diesen Schlüsseltausch einmal auszuprobieren. Ihr müsst euch also auch paarweise zusammentun."
(Wait until everybody has the form open. Maybe walk around and help.) WEITER

**Intent**
- Switch from listening to doing. Participants work in pairs.
- Reason for the web form: normal phone calculators have no modulo (and no big numbers).
- Dependency: the form runs on GitHub Pages and needs BigInteger.js from `peterolson.github.io`. A WLAN problem or an outage at either host stops the workshop. Remote or hybrid sessions depend on it too.

### Slide 15 - Selber machen

**Mechanism today**
- `<h2>Selber machen</h2>` and `.formulare` with the same screenshot (`DH-Form.png`) twice, left and right.
- The screenshot is of the current `calc.html`: green public fields, red private fields, dice buttons next to g, p, a; below the encryption/decryption group.
- SCSS `_formular.scss` has a big set of leftovers from an older animated paper form (`.alice`, `.bob`, `.g`, `.p`, `.a`, `.bigA`, `.bigB`, `.bigK`, `.over`, `.primegroup`, `.dh_formula1/2`). No HTML uses them any more.
- No steps. One state.

**Live set-up (not in the code)**
- At this moment the author activates two prepared browser windows, left and right of each other, both with the form open. The slide is a stand-in: the real demo is live in these windows.

**Narration**

`"Selber machen" and two form screenshots.` "Ich geh das ganze jetzt einmal langsam durch. Hört bitte noch einen moment zu bevor ihr anfangt, sonst klappts gleich nicht.
>
> Die grünen Felder sind öffentlich, die dürft ihr immer einfach austauschen wenn euch danach ist. Aber die roten sind geheim. die bitte euern Partner*innen nicht verraten.
>
> Als erstes sucht sich einer von euch die Werte von g und p aus. Dazu könnt ihr die ausgeteilten W10 als Zufallszahlen-generator nehmen. (Falls keine Tische, zu viele Leute, oder remote: den "Würfel"-Knopf im Formular erklären und benutzen.) Einfach 4 bis 10 mal würfeln, so wie ihr Lust habt, und das Würfelergebnis als nächste Ziffer eintippern. Ganz wichtig: einer bestimmt den Wert von g und p, und das gilt dann für beide.
>
> Danach trägt jeder für sich einen geheimen Wert als Key in das rote Feld ein, und das Formular berechnet daraus automatisch im nächsten grünen Feld den Wert, den ihr euren Partnern mitteilt. Das heißt ihr bekommt auch alle von euren Partnern einen Wert. Den tragt ihr einfach im _nächsten_ Feld ein. Und das war's schon: im letzten Feld hat das Formular für euch den gemeinsamen Schlüssel berechnet. Obwohl der in einem roten Feld ist, dürft ihr trotzdem einmal luschern, ob da auch wirklich das gleiche bei rausgekommen ist.
>
> Für ganz motivierte ist darunter auch ein naives Encryption-Schema, mit dem ihr euren gemeinsamen Schlüssel zum Verschlüsseln und Entschlüsseln einfacher Nachrichten benutzen könnt - das sind dann die Nachrichten, die durchs Internet zu euren Partnern geschickt werden können."

(Lots of time. Almost always one-to-one help is needed.)

(Depending on how bored the faster participants are, a Man-in-the-Middle attack can be played: the author runs two forms and does one key exchange with each side of a pair. Afterwards explain that the key exchange only exists so that nobody in between can read along. To make sure the right server is at the other end, certificates are used. They use similar maths, but are much harder to explain. Not part of this workshop.)

> "Damit sind wir schon fast am ende. Ihr seht, das ist alles gar kein Hexenwerk. Aber bedenkt bitte, falls ihr selbst progammiert: never roll your own crypto - schreibt niemals eure verschlüsselung selbst! Wenn das jetzt alles so einfach wirkt, dann vor allem, weil wir ganz elementar wichtige aspekte einfach weggelassen haben. Es ging hier nur darum, den Wirkmechanismus nachzuvollziehen. Wenn ihr das vernünftig selber programmieren wollt, werdet ihr leider doch nicht um die Mathe-Vorlesungen herumkommen." WEITER

**Intent**
- Hands-on key exchange in pairs, with real numbers and without any analogy.
- Colour code: green = public, red = secret. Taught in speech, and in the form itself.
- g and p are picked by ONE partner and used by both. a is private and per person. A and B are exchanged. K is the same on both sides.
- Dice: physical W10 (digits 0-9), or the dice button in the form (appends one random digit per click).
- The encryption part is "naive" on purpose, for fast participants.
- Closing message: the maths shown is only the mechanism. "Never roll your own crypto". Real implementations need the maths that was left out.
- Optional MITM demo (see slide 3 decisions: the form needs to support a third party in the middle, which it does since it has no state apart from the fields).

**Observations on `calc.html` (collected, not proposals)**
- Slide 5 narration says "p is a very big prime". The form takes whatever digits the dice give. A random 4 to 10 digit number is usually NOT prime and g is not checked at all. The exchange still works for any modulus because (g^a)^b = (g^b)^a also holds modulo any number. So the workshop demonstrates commutativity, not security. This is a simplification the author may want to say aloud. `domainparms.sh` (in the repo) was meant to find good g and p for the paper forms, and seems unused by the electronic form.
- Heading of the second group says "just adds/subtracts K". The code XORs each byte with `(K + i) & 0xFF`. Slide 2 teaches "secret + key". Author said: the explicit explanation that "+key" is a simplification should come "an gegebener stelle, ich glaube beim Taschenrechner". At the moment this is not said anywhere in the slides or the narration above. Open point to resolve: where does the author say it?
- Only the low 8 bits of K matter for encryption. `parseInt(K)` loses precision for K above 2^53.
- Decrypt does not validate input (`indexOf` can return -1).
- Dice button appends ONE digit per click. The text says "4 bis 10 mal würfeln".
- The form is English, the deck is German. Mixed. The URL and QR need a hand-typed link (tinyurl) in remote mode.
- Two screenshots on slide 15 show the form while the live demo uses real windows. The screenshot is probably needed only as a fallback (offline or no second screen).
- `DH-Form.png` stays under the old name `DH-Form`, while the earlier physical form is gone.
- Commit history: the electronic form was reintroduced in 2025 after the Britnex tool and the print form.

**Must keep**
- Order: URL slide first, then "Selber machen".
- Colour code green = public, red = secret.
- The "never roll your own crypto" closing.
- The MITM option.

### Slide 16 - Elliptische Kurven (title)

**Mechanism**: `<h1>Elliptische Kurven</h1>`. One state.

**Narration**

"So, und jetzt haben wir vielleicht noch ein bisschen Zeit um einen ganz schnellen Blick auf elliptische Kurven zu werfen. Denn die ursprüngliche Diffie-Hellmann Funktion und fast alles, worüber wir in der letzten Stunde gesprochen haben, ist bereits seit mehreren Jahrzehnten veraltet. Aber die Grundidee nicht: eine Einweg-Funktion die kommutativ ist. Und damit" WEITER (to the animation, slide 17)

**Intent**
- Optional, time-dependent bonus ("vielleicht noch ein bisschen Zeit"). The deck must allow ending before it.
- Message: the details moved on, the idea did not. One-way + commutative (callback to slide 4).
- Note: "in der letzten Stunde" suggests the workshop lasts about one hour.

**Flags**
- "seit Jahrzehnten veraltet": classic finite-field DH is still in use (e.g. RFC 3526 groups, which the deck itself lists as a reference). It is in practice largely replaced by ECDH (X25519). "Veraltet" is a bit strong. Wording candidate: "in der Praxis weitgehend durch elliptische Kurven abgelöst". Author decides.
- Spelling "Hellmann" again in the narration.

**Decisions (author) on slides 14-16**
- Naive encryption scheme: author already calls it "naiv" or "extrem simpel" aloud. Addition for the speech: real encryption must handle much more (side-channel attacks etc.). That is where "+Key is a simplification" gets said.
- Form heading "just adds/subtracts K" vs. XOR in code: the code is right, the label is wrong.
- Primes: say explicitly that this workshop does not depend on primes.
- "Veraltet" (slide 16): keep. Author's logic: if ECDH replaced classic DH, classic DH is not state of the art. Only reconsider if some area still recommends classic DH over all alternatives. (Research item for later: FFDHE groups are still allowed in TLS 1.3 and the RFC 7919 groups are recommended for some legacy or compliance cases, but ECDHE is the default. Not checked in detail yet.)
- BigInteger.js: inline it (drop the dependency on the second host). The form itself still needs the first host or a copy. Offline use of the form is not a goal.

### Slide 17 - Elliptische Kurven (`src/js/elliptic2.js`)

**Mechanism today**
- `<div class="jxgbox content">`, forced to 700x700. JSXGraph 0.99.5 board, bounding box [-5, 5, 5, -5], axes on, copyright off. MathJax renders the label `y^2 = x^3 + ax + b` (top left).
- Two sliders: `a` in [-5, -3, 5] and `b` in [-5, 3, 5]. Visible from the start (author demonstrates them live).
- Curve = two function graphs, `+sqrt(x^3+ax+b)` and `-sqrt(...)`.
- Module-level mutable `a` and `b`. `stepper.use([...])` with 10 steps. Author said: steps here may stay in JS.

**Steps (code, 10 presses) and narration**

0. `Four quadrants of a Cartesian system with an elliptic curve.` "So sieht eine elliptische Kurve aus: hier sind zwei Parameter, a und b, die die Form der Kurve beeinflussen (mit Schiebereglern demonstrieren). Und die haben eine interessante Eigenschaft" WEITER
1. (code 0) `A red point appears on the curve (glider).` "an jedem Punkt kann man eine Tangente durchziehen" WEITER
2. (code 1) `A dashed red tangent through the point.` "und diese Tangente schneidet die Kurve noch genau ein weiteres mal. (Author drags the point with the mouse to demonstrate. The exceptions at inflection points and where the curve meets the x axis are left out unless someone asks.) Die Funktion heißt jetzt: vom zweiten Schnittpunkt aus" WEITER
3. (code 2) `Another point appears at the second intersection of the tangent.` "wird auf die andere Seite gesprungen" WEITER
4. (code 3) `A vertical dashed arrow to the mirrored point (on the other half of the curve). A point there.` "und dort wird wieder eine Tangente durchgezogen" WEITER
5. (code 4) `Animation: the first point glides over 2 s to x = -1.26 (a more convenient spot).` "Ah, von hier aus funktioniert es besser. Also an diesem Punkt wird wieder eine Tangente gezogen" WEITER
6. (code 5) `Tangent appears with its second intersection (in one press).` "und hier am zweiten Schnittpunkt wird wieder auf die andere Seite gesprungen" WEITER
7. (code 6) `Vertical line with a second point on the curve.` "und dort auch wieder eine Tangente gezogen" WEITER
8. (code 7) `Tangent appears with its second intersection.` "und" WEITER
9. (code 8) `Vertical line, this time bottom to top.` "so" WEITER
10. (code 9) `Tangent.` "weiter. Wie ein wahnsinniges Billardspiel, bei dem der Ball an einer gekrümmten Wand abgeprallt wird."

Closing talk, same press as step 10 or after it:
> "Und das ist schon alles: um an den letzten Punkt zu kommen, ist es egal, ob erst ich zweimal den Ball an die Bande schleudere und dann X hier (zeigt auf eine Teilnehmer*in, benutzt den korrekten Namen) noch dreimal. Oder ob X erstmal dreimal den Ball abprallt, und ich danach noch meine zweimal. Der Endpunkt bleibt gleich. Und die Aufgabe des Angreifers ist es dann, nur mit der Krümmung der Wand und dem Start- und Endpunkt zu erraten, wie oft X und ich den Ball abgeprallt haben.
>
> Ach, und hab ich erwähnt dass das alles auch noch im Modulo-Raum stattfindet, der hier genauso wie bei der Exponentialfunktion, für total chaotische Umstände sorgt? Das hab ich bei der Visualisierung jetzt mal weggelassen, sonst erkennt man gar nichts mehr.
>
> Ja, und so bleiben die Grundprinzipien von Diffie und Hellmann bis heute relevant und werden von euern Browsern täglich benutzt, damit ihr sicher bei ebay oder sonstwo einkaufen könnt." WEITER

(Count: code has 10 steps, my earlier overview said 9. The narration matches 10 presses plus the initial state.)

**Pedagogical intent**
- Same two properties as slide 4 in a new setting: one-way (an attacker sees start, end and the curve, not the number of bounces) and commutative (order of the two parties does not matter).
- Metaphor: "Billard against a curved wall". It is the only analogy used in the deck besides the postcard on slide 3. It is placed where the maths is hard to show with numbers.
- The audience member who is pointed at plays Bob.
- Honest scoping, said aloud: the real thing runs in modular space (chaos, like slide 8). The visualisation leaves it out.
- Closing line: DH principles are used by the browsers every day. Closes the loop to ebay from slide 2.

**Observations (collected, not proposals)**
- Each bounce in the code is a point DOUBLING (tangent, then mirror). So n bounces give a multiplication by 2^n. "Two bounces then three" = 2^5 times P, in either order. This is a correct example of commutativity, but real ECDH multiplies by arbitrary secrets k, which also needs chord steps (adding two different points). The animation never shows a chord. Fine for the scope, but "number of bounces" corresponds to the doubling count, not to the secret itself.
- The step 7 to 9 loop alternates between the two graphs. The code is not general. There are copy-pasted blocks. A step-generating helper would reduce them (an implementation point for later, not a decision now).
- The sliders can break the picture mid-demo: with certain a/b the curve has two components or a cusp, and the later steps (a fixed x = -1.26) assume the default values. The animation position -1.26 is only valid for a = -3 and b = 3.
- Real-slider demonstration happens at the start only. If a slider moves after step 1, the glider and tangent follow (JSXGraph reactivity), but `target = -1.26` is not on the curve any more.
- Real ECC security rests on the discrete log problem on the curve (ECDLP). Same caveat about proofs as slide 8. The narration "erraten wie oft" is correct as a description of the problem.
- `JXG.Options.text.useMathJax = true` depends on the MathJax CDN.
- Stepper bugs from the earlier overview apply.

**Must keep**
- Step order, the 2s glide to x = -1.26, the alternation between upper and lower graph.
- Billiard metaphor and the participant-by-name moment.
- The mention that the modulo space is left out on purpose.

### Slide 18 - Danke

`<h1>Danke</h1>`. One state. Author waits until the applause ends. WEITER

### Slide 19 - Fragen?

`<h1>Fragen?</h1>`. One state. "Gibt's noch Fragen?" The slide may be skipped when time is short. WEITER

**Intent**: the question slide is optional. The deck must make it easy to jump over it (it is a fixed-order deck, so the author skips it by pressing the arrow key).

### Slide 20 - Lizenz und Referenzen

**Mechanism today**
- `<h2>Lizenz</h2>`: CC BY 4.0 badge from `i.creativecommons.org` (external), the text "Dieses Werk ist lizenziert unter einer Creative Commons Namensnennung 4.0 International Lizenz. Zuschreibung bitte durch einen Link auf https://github.com/halfdane/diffie_hellman."
- `<h2>Referenzen</h2>`: a list with:
  - This presentation: GitHub Pages URL and a tinyurl.
  - GitHub repo: URL and a tinyurl.
  - RFCs: 2409 "The Internet Key Exchange", 3526 "More Modular Exponential Diffie-Hellman groups".
  - Mehr: ArsTechnica primer on elliptic curve cryptography (2013), a Golem article on trapdoors in DH primes (2016), the JSXGraph site.
- No steps. One state.

**Narration**

`"Lizenz & Referenzen".` "Falls ihr den Workshop mal selbst durchführen wollt, oder nachlesen möchtet wie's wirklich ist, ganz ohne Vereinfachung."

Then: "Und das war's. Das ist der Workshop. Eindrücke? Fragen?"

**Intent**
- Reference slide for two audiences: people who want to run the workshop, and people who want to read the real thing.
- Opens the workshop up as reusable material.

**Observations (collected, not proposals)**
- CC BY needs attribution. The slide sends attribution to the GitHub repo that carries the pseudonym `halfdane` in the URL. The author wants no name in the deck (slide 1). The attribution by link is workable without a plain name, but the URL contains the pseudonym. Decision needed on hosting and repo name.
- The older slide text says "Dieses Werk ist lizenziert...". The image-and-badge needs an external host.
- Copyright of the Bond, M and Blofeld images and the "Matrix"-style hacker image conflicts with CC BY on the whole deck (see slide 2). CC BY would apply only to the author's own material.
- Golem article (2016) and Ars Technica (2013) are old. A check for broken links and newer sources is a later task.
- The Golem article's topic (primes with backdoors) is a relevant caveat for slide 5's "p is a prime with special properties" statement.
- The RFC list has no RFC for ECDH (for example RFC 7748 for X25519 or RFC 8446 for TLS 1.3), although the deck talks about elliptic curves and browsers.
- Two tinyurls rely on a third-party redirect service.

---

## Walkthrough complete: summary of open items (collected, not proposals)

Decided by the author:
- Order fixed. Timings and text may change.
- No author name, no date, no forms link on the title slide.
- No "Trapdoor" wording.
- Real numbers in the whole deck. No analogies except the postcard and the billiard table.
- Axis labels on slide 8 not needed. Exponent notation as typeset stays.
- Inline BigInteger.js. Label of the encryption box is wrong, the code is right.
- Speaker notes wanted. Self-learner text wanted.
- Steps in plain content for all normal slides (and slide 2). Free to be code-only for slides 8 and 17.

Waiting on the author:
1. Entropy claim on slide 8: new wording or drop.
2. Where exactly "+Key is a simplification" gets said (slide 14/15, naive scheme).
3. Whether to show "= 68437" at slide 2 step 13.
4. Image swap for Bond, M, Blofeld (rights).
5. New screenshot or live rendering for slide 3 (neutral username, readable).
6. Hosting, repo name and CC attribution (pseudonym).
7. Real modular arithmetic on slide 8 (BigInt), fix precedence bug.
8. Optional speaker note on modulo and commutativity (author: yes).
9. "Veraltet" check (research).

## Later decisions (author)
- License: not important to the author any more. CC BY badge and attribution text can go. Open: note that dropping the license removes the CC conflict but does not grant rights to third-party images (Bond, M, Blofeld). Image rights stay a separate question.
- The open decisions above can wait.

## Design decisions (author, after walkthrough)
- Target: browser, HTML. Used on projector (light theme), monitor, and screenshare (dark theme). Both themes needed.
- Design must not distract from content. Font and palette: no preference.
- Red/green as the only secret/public signal is bad for color-blind users. Needs another cue (label, icon, pattern). a11y was not considered in the old deck.
- Math rendering: no preference.
- Language: open. Author asks how costly a second language is.
- New steps need not be addable in markup. Author is a software engineer and edits code. The old requirement is dropped. Slide 2 may stay a JS step list.
- Navigation: current back/forward is broken (crashes when going the wrong way by accident). The overview on `m` lists only half of the slides. Any improvement is welcome.
- Keys: arrow keys are enough. Also support the keys that presentation clickers send.
- Speaker notes and self-learner text: both from ONE source. Display options: (a) on the slide in a text area below the content, (b) in a separate window for dual screen, (c) fully off. Self-learner view: decide later.
- Build: no preference beyond flake.nix, .envrc, Taskfile.yml.
- Hosting: GitHub Pages stays.
- Old files: `master` stays untouched until the new work is done. Then `redesign` replaces `master`. Old files may be removed on the branch.
- Calculator: native BigInt is enough (no library).
- Tests: yes, test-driven where it makes sense.
- Process: spec-driven development.

## Decisions after the rebuild (author)
- Entropy claim (slide 8): removed for good.
- Slide 3 screenshot: the author looks into it. No work until then.
- Overview titles chosen by the assistant: accepted.
- Narration of the new steps on slide 17: the author writes it later.
- Slide 7: the calculation stays spoken only.
- Slide 2: "Szenenwechsel" is a stage direction (cue), not spoken.
