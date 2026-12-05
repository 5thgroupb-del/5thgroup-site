import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  IMAGE REGISTRY — every site image is declared here
 * ============================================================================
 *  Components reference images by key (e.g. `images.hero`), never by path.
 *  To replace an image: drop the new file in /public/images/ and update `src`
 *  (and `alt`) below. Nothing else needs to change: the file can be any size
 *  or orientation. Each component keeps its own frame shape, crops the picture
 *  to it without stretching, and serves resized copies for each screen width
 *  (<SiteImage>, src/components/ui/SiteImage.tsx). Large originals are fine;
 *  very small ones will look soft when shown large.
 *
 *  `width` / `height` are optional and only used for `ogDefault` (the social
 *  sharing image, whose real size must be declared).
 *
 *  `demo: true` marks a TEMPORARY stock image that must be replaced or
 *  re-confirmed before publication. Source and license are recorded in
 *  `credit` and summarised in docs/IMAGE_CREDITS.md.
 *
 *  Status: all images below are TEMPORARY Unsplash stock photos (Phases 3–4),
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
  /** Intrinsic size. Not needed for on-page images; required in practice for `ogDefault`. */
  width?: number;
  height?: number;
  alt: Localized;
  demo: boolean;
  credit?: ImageCredit;
};

/** Credit helper for Unsplash photos (license confirmed on each photo page, 2026-12-02 / 2026-12-03). */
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
    alt: { he: "5th group סטודיו", en: "5thgroup studio" },
    demo: true,
    credit: unsplash("Kimon Maritz", "worms-eye-view-photography-of-concrete-building-mQiZnKwGXW0"),
  },
  /** Default social-sharing (Open Graph) image: a 1200×630 JPG crop of the hero photo. */
  ogDefault: {
    src: "/images/og/default.jpg",
    width: 1200,
    height: 630,
    alt: { he: "5th group סטודיו", en: "5thgroup studio" },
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
  //BALANCE - Landing page
  projectBalance: {
    src: "/images/projects/Balance.webp",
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
  projectlapatsiar: {
    src: "/images/projects/download.webp",
    width: 933,
    height: 1400,
    alt: { he: "בית קפה ", en: "La Patsiar coffe shop" },
    demo: false,
    credit: unsplash("Alexandra Slo", "a-potters-wheel-surr7"),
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
  //ARZEM WOOD PROJECT - business
  projectarzem: {
    src: "/images/projects/arzemwood.webp",
    width: 1400,
    height: 934,
    alt: { he: "חדר טיפולים במרפאת שיניים", en: "Treatment room in a dental clinic" },
    demo: true,
    credit: unsplash("Kari Bjorn Photography", "a-dental-room-with-a-desk-and-chairs-Fdku_oMrDvk"),
  },
  //Carmel.Vet Care - business
  projectCarmelVet: {
    src: "/images/projects/carmelvet.webp",
    width: 945,
    height: 1400,
    alt: { he: "שולחן שרטוט עם מנורה צהובה בסטודיו", en: "Drafting table with a yellow lamp in a studio" },
    demo: false,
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
  //AM Hvac - business
  projectamhvac: {
    src: "/images/projects/amhvac.webp",
    width: 933,
    height: 1400,
    alt: { he: "חלל מגורים לבן עם קשת וספה כהה", en: "White living space with an arch and a dark sofa" },
    demo: false,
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

  /* ---- Project galleries (license checked 2026-12-03) ------------------- */
  galleryCafeCup: {
    src: "/images/projects/gallery/cafe-cup.webp",
    width: 1051,
    height: 1400,
    alt: { he: "כוס קפוצ'ינו עם ציור חלב על שולחן עץ", en: "Cappuccino with latte art on a wooden table" },
    demo: true,
    credit: unsplash("tabitha turner", "white-ceramic-cup-with-saucer-on-brown-wooden-table-3n3mPoGko8g"),
  },
  galleryCafeLattes: {
    src: "/images/projects/gallery/cafe-lattes.webp",
    width: 933,
    height: 1400,
    alt: { he: "ארבע כוסות לאטה על שולחן עגול, במבט מלמעלה", en: "Four lattes on a round table, seen from above" },
    demo: true,
    credit: unsplash("Nathan Dumlao", "aerial-photography-of-cafe-latte-on-table-ikU3J1nr52w"),
  },
  galleryArchitectsDome: {
    src: "/images/projects/gallery/architects-dome-model.webp",
    width: 1400,
    height: 934,
    alt: { he: "מודל אדריכלי מעץ של מבנה עם כיפה", en: "Wooden architectural model of a domed building" },
    demo: true,
    credit: unsplash("Bobbi Wu", "architectural-model-of-domed-building-2I97rhkrquY"),
  },
  galleryArchitectsSite: {
    src: "/images/projects/gallery/architects-site-model.webp",
    width: 1400,
    height: 934,
    alt: { he: "מודל אדריכלי מקרטון של מתחם מבנים ועצים", en: "Cardboard architectural model of buildings and trees" },
    demo: true,
    credit: unsplash("Zhouxing Lu", "white-and-brown-building-miniature-Mb32AJpqd-g"),
  },
  galleryCeramicsBowls: {
    src: "/images/projects/gallery/ceramics-bowls.webp",
    width: 933,
    height: 1400,
    alt: { he: "קערות קרמיקה בגוונים שונים על משטח ורוד", en: "Ceramic bowls in assorted glazes on a pink surface" },
    demo: true,
    credit: unsplash("khloe arledge", "assorted-bowls-on-brown-surface-ypi0l7vP0Vw"),
  },
  galleryCeramicsStack: {
    src: "/images/projects/gallery/ceramics-stack.webp",
    width: 1400,
    height: 1051,
    alt: { he: "קערות קרמיקה לבנות מנוקדות על משטח לבן", en: "Speckled white ceramic bowls on a white surface" },
    demo: true,
    credit: unsplash("Tom Crew", "four-round-white-ceramic-bowls-on-white-surface-YA2E3d7a9Wo"),
  },
  galleryYogaMats: {
    src: "/images/projects/gallery/yoga-mats.webp",
    width: 933,
    height: 1400,
    alt: { he: "שני מזרני יוגה מגולגלים ליד קיר מואר", en: "Two rolled yoga mats against a sunlit wall" },
    demo: true,
    credit: unsplash("Tuaans", "two-rolled-yoga-mats-stand-against-a-wall-YmaOkRjoBVc"),
  },
  galleryYogaBasket: {
    src: "/images/projects/gallery/yoga-basket.webp",
    width: 933,
    height: 1400,
    alt: { he: "מזרני יוגה בסל קלוע לצד צמחים", en: "Yoga mats in a woven basket beside plants" },
    demo: true,
    credit: unsplash("Margaret Young", "rolled-yoga-mats-in-a-woven-basket-with-plants-ZySBZ2_XS2A"),
  },
} satisfies Record<string, SiteImageAsset>;

export type ImageKey = keyof typeof images;
