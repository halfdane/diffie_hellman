/**
 * Pictures of slide 2: illustrations with a transparent background, one set per drawing style
 * (`public/img/intro/<style>/<id>.webp`, 480 x 480, all standing on the same bottom line).
 * The slide puts them on a light card (see slide.css). The style comes from `?style=`.
 *
 * Words never live in the image: the shop sign is an empty board in the image, and its text
 * comes from the language file. The alt text already names the sign, so the overlay is hidden
 * from screen readers.
 */
import { asset, el } from "../dom";

export type PictureId =
  | "client"
  | "shop"
  | "hacker"
  | "agent"
  | "hq"
  | "villain"
  | "codebook";

/**
 * Builds a picture. `label` is its accessible name. `sign` is the text on the shop sign.
 * `style` is the folder of the drawing style.
 */
export function picture(
  id: PictureId,
  label: string,
  sign: string,
  style: string,
): HTMLElement {
  const box = el("div", `intro-pic intro-pic--${id}`);
  box.dataset.style = style;
  const img = el("img", "intro-pic-img");
  img.src = asset(`img/intro/${style}/${id}.webp`);
  img.alt = label;
  box.append(img);
  if (id === "shop") {
    const text = el("span", "intro-pic-sign", sign);
    text.setAttribute("aria-hidden", "true");
    box.append(text);
  }
  return box;
}
