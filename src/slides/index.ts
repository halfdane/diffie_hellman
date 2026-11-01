import { DEFAULT_SHOP, type DeckOptions } from "../deck/options";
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
import { de as pqAddDe } from "./pq-add/de";
import { pqAddSlide } from "./pq-add/slide";
import { de as pqAliceDe } from "./pq-alice/de";
import { pqAliceSlide } from "./pq-alice/slide";
import { de as pqBridgeDe } from "./pq-bridge/de";
import { pqBridgeSlide } from "./pq-bridge/slide";
import { de as pqCandidatesDe } from "./pq-candidates/de";
import { pqCandidatesSlide } from "./pq-candidates/slide";
import { de as pqCombineDe } from "./pq-combine/de";
import { pqCombineSlide } from "./pq-combine/slide";
import { de as pqDecodeDe } from "./pq-decode/de";
import { pqDecodeSlide } from "./pq-decode/slide";
import { de as pqDistanceDe } from "./pq-distance/de";
import { pqDistanceSlide } from "./pq-distance/slide";
import { de as pqEqModDe } from "./pq-eq-mod/de";
import { pqEqModSlide } from "./pq-eq-mod/slide";
import { de as pqEqRealDe } from "./pq-eq-real/de";
import { pqEqRealSlide } from "./pq-eq-real/slide";
import { de as pqErrorDe } from "./pq-error/de";
import { pqErrorSlide } from "./pq-error/slide";
import { de as pqHarvestDe } from "./pq-harvest/de";
import { pqHarvestSlide } from "./pq-harvest/slide";
import { de as pqHideDe } from "./pq-hide/de";
import { pqHideSlide } from "./pq-hide/slide";
import { de as pqKeyDe } from "./pq-key/de";
import { pqKeySlide } from "./pq-key/slide";
import { de as pqOverviewDe } from "./pq-overview/de";
import { pqOverviewSlide } from "./pq-overview/slide";
import { de as pqRealDe } from "./pq-real/de";
import { pqRealSlide } from "./pq-real/slide";
import { de as pqScaleDe } from "./pq-scale/de";
import { pqScaleSlide } from "./pq-scale/slide";
import { de as pqSelfdoDe } from "./pq-selfdo/de";
import { pqSelfdoSlide } from "./pq-selfdo/slide";
import { de as pqStripesDe } from "./pq-stripes/de";
import { pqStripesSlide } from "./pq-stripes/slide";
import { de as pqTitleDe } from "./pq-title/de";
import { pqTitleSlide } from "./pq-title/slide";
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
 * The fixed slide order, written by hand. The first 20 are the original walkthrough (notes/slides.md).
 * The `pq-*` slides are the post-quantum part (specs/14-pq-model.md). They sit before the closing slides.
 */
export function buildSlides(
  options: DeckOptions = { lang: "de", shop: DEFAULT_SHOP },
): SlideDef[] {
  const { lang } = options;
  const vars = { shop: options.shop };
  return [
    resolve(titleSlide, { de: titleDe }, lang, vars), // 1
    resolve(introSlide, { de: introDe }, lang, vars), // 2
    resolve(situationSlide, { de: situationDe }, lang, vars), // 3
    resolve(basicIdeaSlide, { de: basicIdeaDe }, lang, vars), // 4
    resolve(formulaPartsSlide, { de: formulaPartsDe }, lang, vars), // 5
    resolve(moduloSlide, { de: moduloDe }, lang, vars), // 6
    resolve(moduloClockSlide, { de: moduloClockDe }, lang, vars), // 7
    resolve(exponentialSlide, { de: exponentialDe }, lang, vars), // 8
    resolve(formulaOnewaySlide, { de: formulaOnewayDe }, lang, vars), // 9
    resolve(powerSlide, { de: powerDe }, lang, vars), // 10
    resolve(commutative1Slide, { de: commutative1De }, lang, vars), // 11
    resolve(commutative2Slide, { de: commutative2De }, lang, vars), // 12
    resolve(formulaCommutativeSlide, { de: formulaCommutativeDe }, lang, vars), // 13
    resolve(selfdoSlide, { de: selfdoDe }, lang, vars), // 15
    resolve(calculatorSlide, { de: calculatorDe }, lang, vars), // 14
    resolve(ellipticTitleSlide, { de: ellipticTitleDe }, lang, vars), // 16
    resolve(ellipticSlide, { de: ellipticDe }, lang, vars), // 17
    resolve(pqTitleSlide, { de: pqTitleDe }, lang, vars), // PQ 1
    resolve(pqHarvestSlide, { de: pqHarvestDe }, lang, vars), // PQ 2
    resolve(pqStripesSlide, { de: pqStripesDe }, lang, vars), // PQ 3
    resolve(pqBridgeSlide, { de: pqBridgeDe }, lang, vars), // PQ 4
    resolve(pqEqRealSlide, { de: pqEqRealDe }, lang, vars), // PQ 5
    resolve(pqEqModSlide, { de: pqEqModDe }, lang, vars), // PQ 6
    resolve(pqDistanceSlide, { de: pqDistanceDe }, lang, vars), // PQ 7
    resolve(pqAddSlide, { de: pqAddDe }, lang, vars), // PQ 8
    resolve(pqErrorSlide, { de: pqErrorDe }, lang, vars), // PQ 9
    resolve(pqCandidatesSlide, { de: pqCandidatesDe }, lang, vars), // PQ 10
    resolve(pqScaleSlide, { de: pqScaleDe }, lang, vars), // PQ 11
    resolve(pqOverviewSlide, { de: pqOverviewDe }, lang, vars), // PQ 12
    resolve(pqAliceSlide, { de: pqAliceDe }, lang, vars), // PQ 13
    resolve(pqCombineSlide, { de: pqCombineDe }, lang, vars), // PQ 14
    resolve(pqHideSlide, { de: pqHideDe }, lang, vars), // PQ 15
    resolve(pqDecodeSlide, { de: pqDecodeDe }, lang, vars), // PQ 16
    resolve(pqKeySlide, { de: pqKeyDe }, lang, vars), // PQ 17
    resolve(pqSelfdoSlide, { de: pqSelfdoDe }, lang, vars), // PQ 18
    resolve(pqRealSlide, { de: pqRealDe }, lang, vars), // PQ 19
    resolve(thanksSlide, { de: thanksDe }, lang, vars), // 18
    resolve(questionsSlide, { de: questionsDe }, lang, vars), // 19
    resolve(referencesSlide, { de: referencesDe }, lang, vars), // 20
  ];
}

export const slides: SlideDef[] = buildSlides();
