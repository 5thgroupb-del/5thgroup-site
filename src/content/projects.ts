import type { Localized } from "@/i18n/config";
import type { ImageKey } from "@/config/images";
import { services, type ServiceId } from "./services";

/**
 * ============================================================================
 *  PROJECTS — portfolio data + Projects page labels
 * ============================================================================
 *  Add a project = add one object to `projects`. The homepage carousel and the
 *  Projects page (and its filter) read from this list; no layout code needs to
 *  change. Each card links to the project's own website (`websiteUrl`).
 *
 *  Required: slug, demo, category, status, name, industry, summary, image,
 *  websiteUrl.
 *  Optional: description, challenge, goals, solution, gallery, technologies.
 *  These were shown on the former project detail pages (removed) and are not
 *  displayed anywhere at the moment.
 * ============================================================================
 */
export type Project = {
  /** Unique id (lowercase, hyphens). */
  slug: string;
  demo: boolean;
  /** Main category: the service type (card label and the Projects page filter). */
  category: ProjectCategory;
  /** Secondary label on the card: live website or conceptual project. Not a filter. */
  status: ProjectStatus;
  name: Localized;
  industry: Localized;
  /** One or two sentences for cards and the detail page intro. */
  summary: Localized;
  /** Main visual: key in src/config/images.ts. */
  image: ImageKey;
  /** The project's live website. The card's "Visit Website" link opens it in a new tab. */
  websiteUrl: string;
  /** Short business / project description. */
  description?: Localized;
  /** The requirement or challenge the project addressed. */
  challenge?: Localized;
  goals?: Localized[];
  solution?: Localized;
  /** Extra images (keys in src/config/images.ts). */
  gallery?: ImageKey[];
  /** Technologies and capabilities demonstrated. */
  technologies?: Localized[];
};

export const projects: Project[] = [
  /* ---- Landing pages ---------------------------------------------------- */
  {
    slug: "services",
    demo: false,
    category: "landing",
    status: "conceptual",
    name: { he: "BALANCE", en: "BALANCE" },
    industry: { he: "אילוף כלבים", en: "Dog Training" },
    summary: {
      he: "BALANCE הוא אתר נחיתה רספונסיבי ומודרני למאלף כלבים, הכולל עיצוב מוקפד, גלריה אינטראקטיבית, שירותים, המלצות, שאלות נפוצות וטופס יצירת קשר פעיל.",
      en: "BALANCE is a modern, responsive landing page for a dog training business, featuring refined design, an interactive gallery, services, testimonials, FAQs, and a functional contact form.",
    },
    image: "projectBalance",
    websiteUrl: "https://balance-wine-one.vercel.app/#services",
  },
  {
    slug: "north-roastery",
    demo: true,
    category: "landing",
    status: "conceptual",
    name: { he: "בית הקלייה צפון", en: "North Roastery" },
    industry: { he: "בית קלייה", en: "Coffee roastery" },
    summary: {
      he: "דף נחיתה למינוי פולי קפה חודשי, עם הסבר פשוט וטופס הרשמה קצר.",
      en: "A landing page for a monthly coffee-bean subscription, with a simple explanation and a short sign-up form.",
    },
    image: "projectRoastery",
    websiteUrl: "https://5thgroup.co.il",
  },
  {
    slug: "long-table",
    demo: true,
    category: "landing",
    status: "conceptual",
    name: { he: "השולחן הארוך", en: "The Long Table" },
    industry: { he: "מסעדה", en: "Restaurant" },
    summary: {
      he: "דף נחיתה לערבי טעימות, עם תאריכים קרובים ובקשת הזמנה.",
      en: "A landing page for tasting evenings, with upcoming dates and booking requests.",
    },
    image: "projectRestaurant",
    websiteUrl: "https://5thgroup.co.il",
  },

  /* ---- Business websites ------------------------------------------------ */
  //La Patsiar - business
  {
    slug: "menu",
    demo: false,
    category: "business",
    status: "live",
    name: { he: "לה פטסייר", en: "La Patsiar" },
    industry: { he: "בית קפה", en: "Coffe Shop" },
    summary: {
      he: "אתר תדמית רגוע וברור, עם פירוט טיפולים, צוות ודרכי הגעה.",
      en: "A calm, clear clinic website with treatments, team and directions.",
    },
    image: "projectlapatsiar",
    websiteUrl: "https://screenshot-to-site-mauve.vercel.app/",
  },
  //Arzem wood - business
  {
    slug: "projects",
    demo: false,
    category: "business",
    status: "conceptual",
    name: { he: "ארזים - פרגולות ועץ", en: "Arazem - pergulot & wood" },
    industry: { he: "עבודות עץ", en: "wood jobs" },
    summary: {
      he: "אתר תדמית רגוע וברור, עם פירוט עבודות, צוות ודרכי יצירת קשר.",
      en: "A calm, clear clinic website with treatments, team and directions.",
    },
    image: "projectarzem",
    websiteUrl: "https://arazemwood.vercel.app/#",
  },
  //Carmel Vet care - business
  {
    slug: "why-us",
    demo: true,
    category: "business",
    status: "conceptual",
    name: { he: "כרמל ויטרנריה", en: "Carmel vet care" },
    industry: { he: "ויטרנריה", en: "vet care" },
    summary: {
      he: "אתר תדמית למרפאה וטרינריתת להצגת הקליניקה",
      en: "A business website that lets the work speak.",
    },
    image: "projectCarmelVet",
    websiteUrl: "https://carmelvet.vercel.app/",
  },
  //AMHVAC - business
  {
    slug: "contact",
    demo: false,
    category: "business",
    status: "conceptual",
    name: { he: "א.מ. מיזוג אוויר", en: "AM Air Conditioning" },
    industry: { he: "מיזוג אוויר", en: "hvac" },
    summary: {
      he: "אתר תדמית לטכנאי מיזוג אוויר שמציג את תחומי העבודה ידרכי יצירת קשר",
      en: "A website for an interior design studio, with its process and portfolio.",
    },
    image: "projectamhvac",
    websiteUrl: "am-hvac.vercel.app",
  },

  /* ---- Online stores ---------------------------------------------------- */
  {
    slug: "morning-bakery",
    demo: true,
    category: "store",
    status: "conceptual",
    name: { he: "מאפיית הבוקר", en: "Morning Bakery" },
    industry: { he: "מאפייה", en: "Bakery" },
    summary: {
      he: "חנות להזמנות מראש, עם בחירת מועד איסוף ותשלום מאובטח.",
      en: "A pre-order store with pickup time selection and secure checkout.",
    },
    image: "projectBakery",
    websiteUrl: "https://5thgroup.co.il",
  },
  {
    slug: "shelf-ceramics",
    demo: true,
    category: "store",
    status: "conceptual",
    name: { he: "מדף קרמיקה", en: "Shelf Ceramics" },
    industry: { he: "קרמיקה בעבודת יד", en: "Handmade ceramics" },
    summary: {
      he: "חנות אונליין לכלים בעבודת יד, עם קטלוג פשוט לעדכון.",
      en: "An online store for handmade tableware, with a catalogue that is easy to update.",
    },
    image: "projectCeramics",
    websiteUrl: "https://5thgroup.co.il",
  },
  {
    slug: "green-corner",
    demo: true,
    category: "store",
    status: "conceptual",
    name: { he: "פינה ירוקה", en: "Green Corner" },
    industry: { he: "חנות צמחים", en: "Plant shop" },
    summary: {
      he: "חנות צמחים עם משלוחים באזור, סינון לפי תנאי אור ומדריכי טיפול.",
      en: "A plant shop with local delivery, light-condition filters and care guides.",
    },
    image: "projectPlants",
    websiteUrl: "https://5thgroup.co.il",
  },

  /* ---- Custom digital solutions ----------------------------------------- */
  {
    slug: "clay-workshop",
    demo: true,
    category: "custom",
    status: "conceptual",
    name: { he: "סדנת החומר", en: "Clay Workshop" },
    industry: { he: "סדנאות קרמיקה", en: "Ceramics workshops" },
    summary: {
      he: "מערכת הרשמה לסדנאות, עם ניהול מקומות פנויים ותזכורות למשתתפים.",
      en: "A workshop booking system with seat management and participant reminders.",
    },
    image: "projectPottery",
    websiteUrl: "https://5thgroup.co.il",
  },
  {
    slug: "still-yoga",
    demo: true,
    category: "custom",
    status: "conceptual",
    name: { he: "סטודיו שקט", en: "Still Studio" },
    industry: { he: "סטודיו ליוגה", en: "Yoga studio" },
    summary: {
      he: "מערכת זימון שיעורים וכרטיסיות, מחוברת לאתר הסטודיו.",
      en: "Class scheduling and class-pass management, connected to the studio's website.",
    },
    image: "projectYoga",
    websiteUrl: "https://5thgroup.co.il",
  },
  {
    slug: "clear-advisory",
    demo: true,
    category: "custom",
    status: "conceptual",
    name: { he: "קלירו ייעוץ", en: "Clearo Advisory" },
    industry: { he: "ייעוץ עסקי", en: "Business consulting" },
    summary: {
      he: "אזור לקוחות ומערכת ניהול פניות, שמרכזים את כל המידע במקום אחד.",
      en: "A client area and enquiry management system that keeps everything in one place.",
    },
    image: "projectAdvisory",
    websiteUrl: "https://5thgroup.co.il",
  },
];

/* ============================================================================
 *  Main categories = the four service categories. The Projects page filter
 *  shows only categories that have projects.
 * ========================================================================= */
export type ProjectCategory = ServiceId;

export const projectCategories: {
  id: ProjectCategory;
  /** Filter button label. */
  title: Localized;
  /** Singular label on the project card. */
  productType: Localized;
}[] = [
  ...services.map(({ id, title, productType }) => ({ id, title, productType })),
];

export const projectCategoryById = (id: ProjectCategory) => projectCategories.find((category) => category.id === id)!;

/* ============================================================================
 *  Project status — secondary card label (not part of the filter).
 * ========================================================================= */
export type ProjectStatus = "live" | "conceptual";

export const projectStatusLabels: Record<ProjectStatus, Localized> = {
  live: { he: "אתר באוויר", en: "Live Website" },
  conceptual: { he: "אתר קונספטואלי", en: "Conceptual Project" },
};

/* ============================================================================
 *  Projects page labels (Hebrew + English)
 * ========================================================================= */
export const projectsContent = {
  page: {
    eyebrow: { he: "עבודות", en: "Work" },
    title: { he: "פרויקטים", en: "Projects" },
    intro: {
      he: "מבחר עבודות לפי סוג פתרון. בחרו קטגוריה כדי לראות פרויקטים מאותו סוג.",
      en: "A selection of work by type of solution. Choose a category to see projects of that kind.",
    },
    filterLabel: { he: "סינון לפי סוג פתרון", en: "Filter by product type" },
    all: { he: "הכול", en: "All" },
    /** {count} is replaced with the number of projects shown. */
    countOne: { he: "פרויקט אחד", en: "1 project" },
    countMany: { he: "{count} פרויקטים", en: "{count} projects" },
    listLabel: { he: "רשימת הפרויקטים", en: "Project list" },
    /** Card link to the project's website. */
    visitWebsite: { he: "כניסה לאתר", en: "Visit Website" },
    emptyTitle: { he: "אין עדיין פרויקטים בקטגוריה הזו", en: "No projects in this category yet" },
    emptyText: {
      he: "אפשר לחזור לכל הפרויקטים, או לספר לנו מה אתם צריכים.",
      en: "You can go back to all projects, or tell us what you need.",
    },
    emptyShowAll: { he: "הצגת כל הפרויקטים", en: "Show all projects" },
    emptyContact: { he: "צרו קשר", en: "Contact us" },
  },
};
