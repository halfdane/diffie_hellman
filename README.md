Please find the english version below.

# Das "S" in "HTTPS" - Eine freundliche Einführung in die Kryptographie
## Abstract
Die Sicherheit unserer digitalen Kommunikation basiert auf mathematischen Konzepten, 
die im Allgemeinen nicht besonders zugänglich dargestellt werden. 
Das führt dazu, dass selbst so grundlegende Ideen wie der Diffie-Hellman Key Exchange nicht gut verstanden werden - 
teils nicht einmal von den Technikern, die täglich damit Umgang haben. 

Ich bin der festen Überzeugung, dass es auch anders geht und wir werden gemeinsam den Beweis dazu antreten.

In diesem Workshop werfen wir einen genauen Blick auf die mathematischen Mechanismen des Diffie-Hellman Key Exchange, 
ohne uns mit Gruppentheorie zu beschäftigen. 
Statt dessen werden wir die Mechanismen von ersten Prinzipien aus selbst erarbeiten und mit einer einfachen 
Pen-And-Paper-Implementierung durchspielen. 
Sollte die Zeit reichen, gibt es zum Abschluss noch einen Überblick zur Implementierung mit Elliptischen Kurven.

Der Anspruch ist, die mathematischen Mechanismen beim Key Exchange verständlich und erlebbar zu machen, 
ohne eine Grundvorlesung in Algebra zu werden. 
Ich bin zuversichtlich, dass für Techniker und Nicht-Techniker gleichermaßen neue und interessante Erkenntnisse dabei sind.

## Materialien
Um den Workshop vernünftig durchführen zu können brauchst du:

- Die Präsentation: 
  - https://halfdane.github.io/diffie_hellman/ 
  - https://tinyurl.com/yyobmbo8
- DH-Rechner: 
  - https://halfdane.github.io/diffie_hellman/calc.html
  - https://tinyurl.com/y4mua3o8
- Formulare für den Workshop zum Ausdrucken: den DH-Rechner im Browser drucken (die Druckansicht zeigt nur den Schlüsseltausch)
- Optional, für den Post-Quantum-Teil: das Bob-Formular https://halfdane.github.io/diffie_hellman/bob.html (Gleichungen ankreuzen, Bit wählen, drei Zahlen an Alice nennen)
- 10 bis 20 W10
- kleine Zettel, die als Plaintext-Protokoll benutzt werden können
- Stifte, um die verschlüsselten Nachrichten aufs Plaintext-Protokoll zu schreiben

Die Teilnehmer müssen während des Workshops auf den Taschenrechner bei https://halfdane.github.io/diffie_hellman/calc.html zugreifen, Internet-Zugang ist also nötig.

## Referenzen
- Die Präsentation
  - https://halfdane.github.io/diffie_hellman
  - https://tinyurl.com/yyobmbo8
- Github Repo
  - https://github.com/halfdane/diffie_hellman
  - https://tinyurl.com/y6hxpvnv
- RFCs
  - [2409: The Internet Key Exchange](https://tools.ietf.org/html/rfc2409)
  - [3526: More Modular Exponential Diffie-Hellman groups](https://tools.ietf.org/html/rfc3526)
- Mehr
  - https://arstechnica.com/information-technology/2013/10/a-relatively-easy-to-understand-primer-on-elliptic-curve-cryptography/
  - https://www.golem.de/news/dsa-diffie-hellman-primzahlen-koennen-hintertuer-enthalten-1610-123778.html

## Lizenz

[![Creative Commons Lizenzvertrag](https://i.creativecommons.org/l/by/4.0/88x31.png "Creative Commons Lizenzvertrag")
](http://creativecommons.org/licenses/by/4.0/)
*"[Das "S" in "HTTPS" - Eine freundliche Einführung in die Kryptographie](https://github.com/halfdane/diffie_hellman)" 
von [HalfDane](https://github.com/halfdane) steht unter einer [CC BY](https://creativecommons.org/licenses/by/4.0/) Lizenz*

Durch die [CC BY](https://creativecommons.org/licenses/by/4.0/) Lizenz ist es dir erlaubt, dieses Werk zu verbreiten, 
zu remixen, zu verbessern und darauf aufzubauen, auch kommerziell, solange [HalfDane](https://github.com/halfdane) 
als Urheber des Originals genannt wird. 

Empfohlene Urheber-Nennung: 
> "[Das "S" in "HTTPS" - Eine freundliche Einführung in die Kryptographie](https://github.com/halfdane/diffie_hellman)"
> von [HalfDane](https://github.com/halfdane). Verfügbar unter https://github.com/halfdane/diffie_hellman


# The "S" in "HTTPS" - A friendly introduction into Cryptography
## Abstract

The security of our digital communications is based upon mathematical concepts that are often presented in a less than digestible form. 
As a result even fundamental ideas such as the Diffie-Hellman Key Exchange are poorly understood. 
More often than not even the engineers that deal with them on a daily basis fail to understand them fully.

I am convinced that there is another way, and together we are going to prove it.

In this workshop, we will take a close look at the mathematical mechanisms of the Diffie-Hellman Key Exchange without delving into Group Theory. 
Instead we will take a look at the mechanisms deduced from first principles and then walk through in a simple pen-and-paper implementation. 
If we have enough time we will also try to generalise our learnings and take a look at an alternative implementation with elliptic curves.

My hope is that without giving a lecture on algebra I can bring the mathematical mechanisms of Key Exchange alive in an understandable and fun way. 
I am confident that not only engineers, but also non-engineers will gain many valuable insights from this workshop!


# Development

The deck and the calculator are static pages built with Vite and TypeScript.
They run in any current browser and need no server and no third-party host at runtime.

## Setup

1. Install Nix with flakes enabled.
2. Run `direnv allow` once, or start a shell with `nix develop`.
3. The shell prints the main commands.

## Commands

| Command | Purpose |
|---|---|
| `task dev` | Start the dev server (deck on `/`, calculator on `/calc.html`, Bob form on `/bob.html`). |
| `task check` | Fast checks: format, lint, type check. |
| `task test` | Full tests (runs `check` first). |
| `task build` | Build the static site into `dist/`. |

## Presenting

| Key | Action |
|---|---|
| Right, Down, Space, PageDown | Next step |
| Left, Up, PageUp | Previous step |
| Home, End | First and last slide |
| `m` | Overview of all slides |
| `n` | Notes: read text below the slide (start), speaker notes in a second window, everything off, and again |
| `t` | Switch between light and dark (default: system setting) |
| `?` | Help: keys, URL parameters and more (also the button in the top right corner) |
| Esc | Close the help or the overview |

- The URL hash holds the position, for example `#7.3` is slide 7, step 3. A reload keeps the position.
- The deck starts with the `read` text below the slide. `?notes=below` starts with the speaker notes below the slide instead.
- Drag the bar on the top edge of the text panel to change its height. A double click resets it.
- `?shop=Name` sets the shop of slide 2 (default: ebay), for example `?shop=otto.de`. The notes of slide 1 show the current name.
- `?lang=` selects the language (only `de` exists for now).
- The notes window needs popups for this page. If the browser blocks it, the speaker notes show below the slide.

## Changing content

- Each slide is a folder in `src/slides/<id>/`.
- `slide.ts` holds the steps and the drawing code.
- `de.ts` holds the German text: what the slide shows (`show`), the narration (`speak`), stage directions (`cue`) and extras (`aside`).
- The slide order is the list in `src/slides/index.ts`.
- To add a step, add its id to `stepIds` in `slide.ts`, handle it in `render`, and add its text in every language file. The compiler reports a missing text.
- A blank line in a narration starts a new paragraph in the notes.
- The calculator is in `src/calc/`, the maths in `src/math/`.
- The post-quantum part is the block of `pq-*` slides before the closing slides. Its toy model is `src/math/lwe.ts`. Specs: `specs/14-pq-model.md`, `15-pq-slides.md`, `16-pq-activity.md`.
- The specs in `specs/` describe the behaviour. `notes/slides.md` holds the original walkthrough with the author.

## Deploying

- Publish the content of `dist/` with GitHub Pages.
- `calc.html` must stay next to `index.html`. The deck, the short URL and the QR code on slide 14 link to it.
- `bob.html` also stays next to `index.html`. Slide 35 names its address.

