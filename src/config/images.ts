import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  IMAGE REGISTRY — every site image is declared here
 * ============================================================================
 *  Components reference images by key (e.g. `images.hero`), never by path.
 *  To replace an image: drop the new file in /public/images/ and update
 *  `src`, `width`, `height` and `alt` below. Nothing else needs to change.
 *
 *  `demo: true` marks a TEMPORARY stock image that must be replaced or
 *  re-confirmed before publication. Source and license are recorded in
 *  `credit` and summarised in docs/IMAGE_CREDITS.md.
 *
 *  Status: all images below are TEMPORARY Unsplash stock photos (Phase 3),
 *  converted to WebP and stored in /public/images/. Project images belong to
 *  FICTIONAL demo projects (src/content/projects.ts).
 *  If `src` is null or a key is missing, <SiteImage> renders a neutral placeholder.
 * ============================================================================
 */

export type ImageCredit = {
  author: string;
  /** Page where the image was obtained. */
  sourceUrl: string;
  license: "Unsplash License" | "Pexels License" | "Own work" | string;
};

export type SiteImageAsset = {
  /** Path under /public, e.g. "/images/hero/studio.webp". `null` = not supplied yet. */
  src: string | null;
  width: number;
  height: number;
  alt: Localized;
  demo: boolean;
  credit?: ImageCredit;
};

/** Credit helper for Unsplash photos (license confirmed on each photo page, 2026-12-02). */
const unsplash = (author: string, slug: string): ImageCredit => ({
  author,
  sourceUrl: `https://unsplash.com/photos/${slug}`,
  license: "Unsplash License",
});

export const images = {
  hero: {
    src: "/images/hero/architecture.webp",
    width: 2400,
    height: 1600,
    alt: { he: "מבנה אדריכלי לבן ומעוגל באור יום", en: "White curved modern architecture in daylight" },
    demo: true,
    credit: unsplash("Kimon Maritz", "worms-eye-view-photography-of-concrete-building-mQiZnKwGXW0"),
  },
  about: {
    src: "/images/about/workspace.webp",
    width: 1600,
    height: 1067,
    alt: { he: "מחשב נייד פתוח על שולחן עבודה מעץ", en: "Open laptop on a wooden work desk" },
    demo: true,
    credit: unsplash("Kari Shea", "macbook-pro-on-top-of-brown-table-1SAnrIxw5OY"),
  },
  projectCafe: {
    src: "/images/projects/cafe.webp",
    width: 1050,
    height: 1400,
    alt: { he: "בית קפה מואר עם דלפק מעוגל", en: "Bright coffee shop with a curved counter" },
    demo: true,
    credit: unsplash("Keghan Crossland", "modern-coffee-shop-interior-with-curved-counter-ZZxmc66SjfM"),
  },
  projectBakery: {
    src: "/images/projects/bakery.webp",
    width: 1400,
    height: 935,
    alt: { he: "מאפים טריים בוויטרינה של מאפייה", en: "Fresh pastries in a bakery display case" },
    demo: true,
    credit: unsplash("Yeh Xintong", "breads-in-display-shelf-go3DT3PpIw4"),
  },
  projectPottery: {
    src: "/images/projects/pottery.webp",
    width: 933,
    height: 1400,
    alt: { he: "אובניים וכלי חרס בסדנת קרמיקה", en: "Potter's wheel and clay pieces in a ceramics workshop" },
    demo: true,
    credit: unsplash("Alexandra Slo", "a-potters-wheel-surrounded-by-pottery-and-other-items-ZBJhixjB2XY"),
  },
  projectCeramics: {
    src: "/images/projects/ceramics.webp",
    width: 1400,
    height: 934,
    alt: { he: "מדפי עץ עם כלי קרמיקה בעבודת יד", en: "Wooden shelves with handmade ceramics" },
    demo: true,
    credit: unsplash("Manki Kim", "white-ceramic-teacup-on-brown-wooden-shelf-ZOeyUJB6t_Y"),
  },
  projectYoga: {
    src: "/images/projects/yoga.webp",
    width: 1400,
    height: 1005,
    alt: { he: "סטודיו ליוגה מינימליסטי ומואר", en: "Minimal, softly lit yoga studio" },
    demo: true,
    credit: unsplash("eran design", "modern-yoga-studio-with-minimalist-decor-and-artwork-5Io0sH2XEdk"),
  },
  projectDental: {
    src: "/images/projects/dental.webp",
    width: 1400,
    height: 934,
    alt: { he: "חדר טיפולים במרפאת שיניים", en: "Treatment room in a dental clinic" },
    demo: true,
    credit: unsplash("Kari Bjorn Photography", "a-dental-room-with-a-desk-and-chairs-Fdku_oMrDvk"),
  },
  projectArchitects: {
    src: "/images/projects/architects.webp",
    width: 945,
    height: 1400,
    alt: { he: "שולחן שרטוט עם מנורה צהובה בסטודיו", en: "Drafting table with a yellow lamp in a studio" },
    demo: true,
    credit: unsplash("Brecht Corbeel", "a-drafting-table-with-a-transparent-stool-and-yellow-lamp-IpRs2nl065A"),
  },
  projectPlants: {
    src: "/images/projects/plants.webp",
    width: 933,
    height: 1400,
    alt: { he: "עציצים על מדפי עץ בחלון חנות מואר", en: "Potted plants on wooden shelves in a sunlit shop window" },
    demo: true,
    credit: unsplash("Ceyda Çiftci", "potted-plants-in-sunlit-shop-window-dDVU6D_6T80"),
  },
  projectInteriors: {
    src: "/images/projects/interiors.webp",
    width: 933,
    height: 1400,
    alt: { he: "חלל מגורים לבן עם קשת וספה כהה", en: "White living space with an arch and a dark sofa" },
    demo: true,
    credit: unsplash("Inside Weather", "black-and-brown-leather-padded-tub-sofa-Uxqlfigh6oE"),
  },
  projectAdvisory: {
    src: "/images/projects/advisory.webp",
    width: 1400,
    height: 934,
    alt: { he: "עמדת עבודה לבנה ומינימליסטית", en: "Minimal white workspace" },
    demo: true,
    credit: unsplash("Bench Accounting", "white-wooden-table-near-brown-chair-nvzvOPQW0gc"),
  },
  projectRestaurant: {
    src: "/images/projects/restaurant.webp",
    width: 1050,
    height: 1400,
    alt: { he: "שולחן עץ ארוך במסעדה מעוצבת", en: "Long wooden table in a designed restaurant" },
    demo: true,
    credit: unsplash("Aleksandra Dementeva", "long-wooden-table-with-chairs-in-a-modern-room-K8fPaxVDJyU"),
  },
  projectRoastery: {
    src: "/images/projects/roastery.webp",
    width: 1400,
    height: 788,
    alt: { he: "דלפק בית קלייה עם מכונת אספרסו", en: "Coffee roastery counter with an espresso machine" },
    demo: true,
    credit: unsplash("Nafinia Putra", "black-kitchen-appliance-on-kitchen-island-with-pendant-lights-Kwdp-0pok-I"),
  },
} satisfies Record<string, SiteImageAsset>;

export type ImageKey = keyof typeof images;
