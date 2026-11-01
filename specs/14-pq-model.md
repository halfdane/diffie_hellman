# 14 Post-quantum part: the toy model

Status: implemented. The author reviews the texts and the numbers.
Code: `src/math/lwe.ts`. Tests: `tests/lwe.test.ts`.

## Purpose

The part after slide 17 explains one post-quantum method with simple maths.
The method is a key encapsulation on learning with errors (LWE).
The real standard is ML-KEM (FIPS 203).
The model is small on purpose.
It is easy to break.
The slides say so.
The goal is to show the mechanism, not to give security advice.

## Rules for the model

- All numbers are small integers.
- All calculation is modulo 97, the prime of slide 8.
- There are two unknowns: `x` and `y`.
- The secret is `x = 4`, `y = 7`.
- Every error is between -5 and +5.
- A bit 1 shifts a right-hand side by 48. This is about half of 97.
- Nothing is drawn at random. The numbers are fixed in the source and checked by tests.
- No slide computes numbers that the model does not give.

## The public equations

| Row | Left side | Exact right side | Error | Public right side |
|---|---|---|---|---|
| 1 | 31 x + 58 y | 45 | +3 | 48 |
| 2 | 77 x + 12 y | 4 | -3 | 1 |
| 3 | 45 x + 90 y | 34 | +2 | 36 |
| 4 | 8 x + 63 y | 85 | +4 | 89 |

## The worked example

- Bob picks rows 1, 3 and 4.
- The raw sums are 84, 211 and 173.
- Modulo 97 they are 84, 17 and 76.
- The errors add up to +9. Bob does not know them.
- Bob's bit is 1. The right side becomes 76 + 48 = 124 = 27.
- Bob sends 84, 17 and 27.
- Alice computes 84 * 4 + 17 * 7 = 455 = 67.
- The difference is 27 - 67 = -40 = 57.
- 57 is nearer to 48 than to 0. Alice reads a 1.
- With bit 0 the right side would be 76. The difference would be 9. Alice would read a 0.

## Reading a difference

- The ring has 97 residues.
- Distance on the ring: 96 and 0 are neighbours.
- A difference stands for bit 1 when it is nearer to 48 than to 0.
- A tie goes to bit 0.
- Zone 0 holds 73 to 96 and 0 to 24. This is 49 values.
- Zone 1 holds 25 to 72. This is 48 values.
- A test checks that every choice of rows and both bits are read correctly.
- The error of one round is at most 20 (four rows with errors up to 5). A quarter of the ring is 24. So every choice of rows reads correctly.
- The slide `pq-combine` names the limit 24.

## Eight rounds

- The key has eight bits: `10110010`.
- Round 1 is the worked example.
- Each round picks two or three rows. No choice repeats.
- A test checks that Alice reads the same key as Bob.

## Candidates

- Two exact equations meet in one pair: the secret.
- Each exact equation holds 97 pairs modulo 97.
- With errors up to 5, the number of pairs that fit shrinks like this:

| Equations used | Pairs left |
|---|---|
| 0 | 9 409 |
| 1 | 1 067 |
| 2 | 121 |
| 3 | 14 |
| 4 | 4 |

- The secret is always among them.
- The slide `pq-candidates` shows all four equations. Four pairs fit equally well in the end. The slide does not mark the real one.
- With 2 unknowns a computer finds the candidates at once. The slides say so.
- With `n` unknowns there are `97^n` pairs.
- The slide shows 2, 3, 10 and 256 unknowns.

## The stripes (slide pq-stripes)

- The cell `(x, y)` holds `17^x * A^y mod 97`. `A` is `17^a mod 97`.
- The order of 17 modulo 97 is 96. The picture has 96 x 96 cells.
- The value depends on `x + a*y` only. Equal values lie on stripes.
- The first picture uses `a = 2`. The last uses `a = 1`.
- The slide does not explain how a quantum computer uses the stripes.
- The speaker notes say that a quantum computer can use the stripe pattern.

## Typed numbers (slide pq-selfdo)

- A typed number is whole digits, with spaces allowed, up to 9 digits.
- It is reduced modulo 97.
- Anything else gives no reading, and the page shows a hint.

## Sizes (slide pq-real)

- ML-KEM-768: public key 1184 bytes, ciphertext 1088 bytes.
- X25519: 32 bytes.
- ML-KEM-768 has 768 unknowns (3 times 256) and the modulo number 3329.
- It carries 256 bits per run.

## Words

- "Fehler", not "Rauschen".
- "Gleichungen mit kleinem Fehler" is the name of the problem on the slides.
- "learning with errors" is named once, with the German meaning.
- "Falltür" is named once as a technical word, with its definition.
- No analogies. The slides show the numbers.
