import campaign from "@/assets/hero-campaign.jpg";
import men from "@/assets/entry-men.jpg";
import women from "@/assets/entry-women.jpg";
import bags from "@/assets/entry-objects.jpg";
import type { EditorialImage } from "@/lib/collections";
export const collectionImages: Record<"campaign" | "men" | "women" | "bags", EditorialImage> = {
  campaign: {
    src: campaign,
    alt: "Conceptual campaign illustration of a figure in a long coat in an architectural space; not a BHUNIA piece.",
    caption: "Conceptual campaign illustration · not a BHUNIA collection or piece",
    width: 1920,
    height: 1152,
  },
  men: {
    src: men,
    alt: "Illustrative menswear silhouette in a dark jacket; not an original BHUNIA design.",
    caption: "Conceptual silhouette illustration · not a BHUNIA piece",
    width: 896,
    height: 1152,
  },
  women: {
    src: women,
    alt: "Illustrative draped silhouette beside a column; not an original BHUNIA design.",
    caption: "Conceptual silhouette illustration · not a BHUNIA piece",
    width: 896,
    height: 1152,
  },
  bags: {
    src: bags,
    alt: "Illustration of a bag on a plinth; no material or BHUNIA design is implied.",
    caption: "Conceptual object illustration · not a BHUNIA piece; material unverified",
    width: 896,
    height: 1152,
  },
};
