import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "../theme/tokens.css";
import { parseOptions } from "../deck/options";
import { mountBob } from "./form";
import { bobText } from "./texts";

const { lang } = parseOptions(location.search);
const text = bobText(lang);

document.title = text.pageTitle;
document.documentElement.lang = lang;
const root = document.getElementById("bob");
if (root) mountBob(root, text);
