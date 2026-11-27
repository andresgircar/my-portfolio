import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Register the custom type scale (globals.css → --text-*) so tailwind-merge
// treats `text-caption` as a font size, not a colour that clashes with `text-background`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "body", "lead", "h3", "h2", "display", "h1-mobile"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
