import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "../theme/tokens.css";
import "./page.css";
import { parseOptions } from "../deck/options";
import { mountCalc } from "./form";
import { calcText } from "./texts";

const { lang } = parseOptions(location.search);
const text = calcText(lang);

document.title = text.pageTitle;
document.documentElement.lang = lang;
const root = document.getElementById("calc");
if (root) mountCalc(root, text);
