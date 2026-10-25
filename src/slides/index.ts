import type { Lang } from "../content/types";
import type { SlideDef } from "../deck/types";
import { de as basicIdeaDe } from "./basic-idea/de";
import { basicIdeaSlide } from "./basic-idea/slide";
import { de as calculatorDe } from "./calculator/de";
import { calculatorSlide } from "./calculator/slide";
import { de as commutative1De } from "./commutative-1/de";
import { commutative1Slide } from "./commutative-1/slide";
import { de as commutative2De } from "./commutative-2/de";
import { commutative2Slide } from "./commutative-2/slide";
import { resolve } from "./define";
import { de as ellipticDe } from "./elliptic/de";
import { ellipticSlide } from "./elliptic/slide";
import { de as ellipticTitleDe } from "./elliptic-title/de";
import { ellipticTitleSlide } from "./elliptic-title/slide";
import { de as exponentialDe } from "./exponential/de";
import { exponentialSlide } from "./exponential/slide";
import { de as formulaCommutativeDe } from "./formula-commutative/de";
import { formulaCommutativeSlide } from "./formula-commutative/slide";
import { de as formulaOnewayDe } from "./formula-oneway/de";
import { formulaOnewaySlide } from "./formula-oneway/slide";
import { de as formulaPartsDe } from "./formula-parts/de";
import { formulaPartsSlide } from "./formula-parts/slide";
import { de as introDe } from "./intro/de";
import { introSlide } from "./intro/slide";
import { de as moduloDe } from "./modulo/de";
import { moduloSlide } from "./modulo/slide";
import { de as moduloClockDe } from "./modulo-clock/de";
import { moduloClockSlide } from "./modulo-clock/slide";
import { de as powerDe } from "./power/de";
import { powerSlide } from "./power/slide";
import { de as questionsDe } from "./questions/de";
import { questionsSlide } from "./questions/slide";
import { de as referencesDe } from "./references/de";
import { referencesSlide } from "./references/slide";
import { de as selfdoDe } from "./selfdo/de";
import { selfdoSlide } from "./selfdo/slide";
import { de as situationDe } from "./situation/de";
import { situationSlide } from "./situation/slide";
import { de as thanksDe } from "./thanks/de";
import { thanksSlide } from "./thanks/slide";
import { de as titleDe } from "./title/de";
import { titleSlide } from "./title/slide";

/**
 * The fixed slide order, written by hand (see notes/slides.md for the full 20).
 */
export function buildSlides(lang: Lang = "de"): SlideDef[] {
  return [
    resolve(titleSlide, { de: titleDe }, lang), // 1
    resolve(introSlide, { de: introDe }, lang), // 2
    resolve(situationSlide, { de: situationDe }, lang), // 3
    resolve(basicIdeaSlide, { de: basicIdeaDe }, lang), // 4
    resolve(formulaPartsSlide, { de: formulaPartsDe }, lang), // 5
    resolve(moduloSlide, { de: moduloDe }, lang), // 6
    resolve(moduloClockSlide, { de: moduloClockDe }, lang), // 7
    resolve(exponentialSlide, { de: exponentialDe }, lang), // 8
    resolve(formulaOnewaySlide, { de: formulaOnewayDe }, lang), // 9
    resolve(powerSlide, { de: powerDe }, lang), // 10
    resolve(commutative1Slide, { de: commutative1De }, lang), // 11
    resolve(commutative2Slide, { de: commutative2De }, lang), // 12
    resolve(formulaCommutativeSlide, { de: formulaCommutativeDe }, lang), // 13
    resolve(calculatorSlide, { de: calculatorDe }, lang), // 14
    resolve(selfdoSlide, { de: selfdoDe }, lang), // 15
    resolve(ellipticTitleSlide, { de: ellipticTitleDe }, lang), // 16
    resolve(ellipticSlide, { de: ellipticDe }, lang), // 17
    resolve(thanksSlide, { de: thanksDe }, lang), // 18
    resolve(questionsSlide, { de: questionsDe }, lang), // 19
    resolve(referencesSlide, { de: referencesDe }, lang), // 20
  ];
}

export const slides: SlideDef[] = buildSlides();
