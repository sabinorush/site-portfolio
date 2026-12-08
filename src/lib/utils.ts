import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// The text-style utilities from src/index.css set font size and line height. Without this, tailwind-merge
// reads "text-body-s" as a text color and drops it when a real color like "text-text-primary" follows.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-h1",
            "display-h1-mobile",
            "display-h2",
            "display-h2-mobile",
            "heading-h3",
            "heading-card",
            "body-l",
            "body-m",
            "body-m-medium",
            "body-s",
            "body-s-medium",
            "caption",
            "metric",
            "mono-m",
            "mono-s",
            "eyebrow",
            "display-hero",
            "display-hero-mobile",
            "proof",
            "proof-mobile",
            "menu-link",
            "project-title",
            "project-title-mobile",
            "project-card",
            "project-card-mobile",
            "display-section",
            "display-section-mobile",
            "display-profile",
            "display-profile-mobile",
            "heading-group",
            "heading-group-mobile",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
