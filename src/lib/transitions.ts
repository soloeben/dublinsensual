import { nav } from "@/content/site";

const clean = (path: string) => (path.split(/[?#]/)[0].replace(/\/+$/, "") || "/");
const indexOf = (path: string) => nav.findIndex((n) => clean(n.href) === clean(path));

/**
 * Which way a navigation slides. Moving to a later item in the top bar is "forward" (the page
 * leaves to the left, the next arrives from the right); an earlier item is "back". Pages outside
 * the nav, or a link to the page you are already on, get no slide.
 */
export function slideType(from: string, to: string): "nav-forward" | "nav-back" | null {
  const a = indexOf(from);
  const b = indexOf(to);
  if (a < 0 || b < 0 || a === b) return null;
  return b > a ? "nav-forward" : "nav-back";
}
