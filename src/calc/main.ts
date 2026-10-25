import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "../theme/tokens.css";
import "./calc.css";
import { de } from "./de";
import { mountCalc } from "./form";
import type { CalcText } from "./text";

const texts: Record<string, CalcText> = { de };
const lang = new URLSearchParams(location.search).get("lang") ?? "de";
const text = texts[lang] ?? de;

document.title = text.pageTitle;
document.documentElement.lang = text === de ? "de" : lang;
const root = document.getElementById("calc");
if (root) mountCalc(root, text);
