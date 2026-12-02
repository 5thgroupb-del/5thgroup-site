import type { Localized } from "@/i18n/config";
import type { ImageKey } from "@/config/images";
import type { ServiceId } from "./services";

/**
 * ============================================================================
 *  PROJECTS — portfolio data
 * ============================================================================
 *  ⚠ EVERY PROJECT BELOW IS A FICTIONAL DEMO (`demo: true`).
 *  The businesses, names and descriptions are invented to show how the site
 *  looks with content. They are NOT real clients or real work, and must be
 *  replaced with real projects (or removed) before publication.
 *
 *  Add a project = add one object. The homepage carousel, the Projects page
 *  and the project detail pages all read from this list.
 *
 *  Phase 3 fields: the card data (name, industry, category, summary, image).
 *  Phase 4 adds the optional detail-page fields (challenge, goals, solution,
 *  gallery, technologies). Every detail field will be optional.
 * ============================================================================
 */
export type Project = {
  /** URL segment: /he/projects/<slug>. Lowercase, hyphens, unique. */
  slug: string;
  demo: boolean;
  /** Product type — one of the four service categories. */
  category: ServiceId;
  name: Localized;
  industry: Localized;
  /** One or two sentences for cards. */
  summary: Localized;
  /** Key in src/config/images.ts. */
  image: ImageKey;
};

export const projects: Project[] = [
  {
    slug: "harbor-cafe",
    demo: true,
    category: "landing",
    name: { he: "קפה הנמל", en: "Harbor Café" },
    industry: { he: "בית קפה", en: "Café" },
    summary: {
      he: "דף נחיתה להשקת סניף חדש, עם תפריט, שעות פתיחה והזמנת מקום.",
      en: "A landing page for a new branch opening, with menu, opening hours and table booking.",
    },
    image: "projectCafe",
  },
  {
    slug: "north-roastery",
    demo: true,
    category: "landing",
    name: { he: "בית הקלייה צפון", en: "North Roastery" },
    industry: { he: "בית קלייה", en: "Coffee roastery" },
    summary: {
      he: "דף נחיתה למינוי פולי קפה חודשי, עם הסבר פשוט וטופס הרשמה קצר.",
      en: "A landing page for a monthly coffee-bean subscription, with a simple explanation and a short sign-up form.",
    },
    image: "projectRoastery",
  },
  {
    slug: "long-table",
    demo: true,
    category: "landing",
    name: { he: "השולחן הארוך", en: "The Long Table" },
    industry: { he: "מסעדה", en: "Restaurant" },
    summary: {
      he: "דף נחיתה לערבי טעימות, עם תאריכים קרובים ובקשת הזמנה.",
      en: "A landing page for tasting evenings, with upcoming dates and booking requests.",
    },
    image: "projectRestaurant",
  },
  {
    slug: "lumen-dental",
    demo: true,
    category: "business",
    name: { he: "מרפאת שיניים לומן", en: "Lumen Dental" },
    industry: { he: "רפואת שיניים", en: "Dental clinic" },
    summary: {
      he: "אתר תדמית רגוע וברור, עם פירוט טיפולים, צוות ודרכי הגעה.",
      en: "A calm, clear clinic website with treatments, team and directions.",
    },
    image: "projectDental",
  },
  {
    slug: "line-architects",
    demo: true,
    category: "business",
    name: { he: "קו אדריכלים", en: "Line Architects" },
    industry: { he: "אדריכלות", en: "Architecture" },
    summary: {
      he: "אתר תדמית שנותן לעבודות לדבר, עם גלריית פרויקטים גדולה.",
      en: "A business website that lets the work speak, with a large project gallery.",
    },
    image: "projectArchitects",
  },
  {
    slug: "arch-interiors",
    demo: true,
    category: "business",
    name: { he: "קשת עיצוב פנים", en: "Arch Interiors" },
    industry: { he: "עיצוב פנים", en: "Interior design" },
    summary: {
      he: "אתר תדמית לסטודיו לעיצוב פנים, עם תהליך עבודה ותיק עבודות.",
      en: "A website for an interior design studio, with its process and portfolio.",
    },
    image: "projectInteriors",
  },
  {
    slug: "morning-bakery",
    demo: true,
    category: "store",
    name: { he: "מאפיית הבוקר", en: "Morning Bakery" },
    industry: { he: "מאפייה", en: "Bakery" },
    summary: {
      he: "חנות להזמנות מראש, עם בחירת מועד איסוף ותשלום מאובטח.",
      en: "A pre-order store with pickup time selection and secure checkout.",
    },
    image: "projectBakery",
  },
  {
    slug: "shelf-ceramics",
    demo: true,
    category: "store",
    name: { he: "מדף קרמיקה", en: "Shelf Ceramics" },
    industry: { he: "קרמיקה בעבודת יד", en: "Handmade ceramics" },
    summary: {
      he: "חנות אונליין לכלים בעבודת יד, עם קטלוג פשוט לעדכון.",
      en: "An online store for handmade tableware, with a catalogue that is easy to update.",
    },
    image: "projectCeramics",
  },
  {
    slug: "green-corner",
    demo: true,
    category: "store",
    name: { he: "פינה ירוקה", en: "Green Corner" },
    industry: { he: "חנות צמחים", en: "Plant shop" },
    summary: {
      he: "חנות צמחים עם משלוחים באזור, סינון לפי תנאי אור ומדריכי טיפול.",
      en: "A plant shop with local delivery, light-condition filters and care guides.",
    },
    image: "projectPlants",
  },
  {
    slug: "clay-workshop",
    demo: true,
    category: "custom",
    name: { he: "סדנת החומר", en: "Clay Workshop" },
    industry: { he: "סדנאות קרמיקה", en: "Ceramics workshops" },
    summary: {
      he: "מערכת הרשמה לסדנאות, עם ניהול מקומות פנויים ותזכורות למשתתפים.",
      en: "A workshop booking system with seat management and participant reminders.",
    },
    image: "projectPottery",
  },
  {
    slug: "still-yoga",
    demo: true,
    category: "custom",
    name: { he: "סטודיו שקט", en: "Still Studio" },
    industry: { he: "סטודיו ליוגה", en: "Yoga studio" },
    summary: {
      he: "מערכת זימון שיעורים וכרטיסיות, מחוברת לאתר הסטודיו.",
      en: "Class scheduling and class-pass management, connected to the studio's website.",
    },
    image: "projectYoga",
  },
  {
    slug: "clear-advisory",
    demo: true,
    category: "custom",
    name: { he: "קלירו ייעוץ", en: "Clearo Advisory" },
    industry: { he: "ייעוץ עסקי", en: "Business consulting" },
    summary: {
      he: "אזור לקוחות ומערכת ניהול פניות, שמרכזים את כל המידע במקום אחד.",
      en: "A client area and enquiry management system that keeps everything in one place.",
    },
    image: "projectAdvisory",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
