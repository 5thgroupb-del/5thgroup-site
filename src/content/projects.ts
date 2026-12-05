import type { Localized } from "@/i18n/config";
import type { ImageKey } from "@/config/images";
import { services, type ServiceId } from "./services";

/**
 * ============================================================================
 *  PROJECTS — portfolio data + Projects page labels
 * ============================================================================
 *  ⚠ EVERY PROJECT BELOW IS A FICTIONAL DEMO (`demo: true`).
 *  The businesses, names and descriptions are invented to show how the site
 *  looks with content. They are NOT real clients or real work, and must be
 *  replaced with real projects (or removed) before publication. Nothing here
 *  states measured results.
 *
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
    description: {
      he: "בית קפה שכונתי שפותח סניף שני ליד הנמל, ורצה עמוד אחד שמספר על הסניף החדש ומזמין לבוא.",
      en: "A neighbourhood café opening a second branch by the harbour, looking for one page that introduces the new branch and invites people in.",
    },
    challenge: {
      he: "ההשקה הייתה קרובה, והמידע היה מפוזר בין רשתות חברתיות, הודעות וקבצים. היה צריך מקום אחד וברור לשלוח אליו אנשים.",
      en: "The opening was close, and the information was spread across social posts, messages and files. People needed one clear place to go.",
    },
    goals: [
      { he: "להציג את הסניף החדש, את התפריט ואת שעות הפתיחה במקום אחד", en: "Show the new branch, the menu and opening hours in one place" },
      { he: "לאפשר בקשת הזמנת מקום בלי שיחת טלפון", en: "Let guests request a table without a phone call" },
      { he: "עמוד שנטען מהר גם בנייד, בדרך", en: "A page that loads fast on a phone, on the go" },
    ],
    solution: {
      he: "דף נחיתה אחד בגלילה: תמונות אווירה, תפריט קצר, מפה ושעות פתיחה, וטופס קצר לבקשת הזמנת מקום עם אישור בוואטסאפ.",
      en: "A single scrolling page: atmosphere photos, a short menu, a map and opening hours, and a short table-request form confirmed over WhatsApp.",
    },
    gallery: ["galleryCafeCup", "galleryCafeLattes"],
    technologies: [
      { he: "עיצוב מותאם לנייד", en: "Mobile-first design" },
      { he: "טופס בקשת הזמנה", en: "Booking request form" },
      { he: "קישור לוואטסאפ", en: "WhatsApp link" },
      { he: "מפה ודרכי הגעה", en: "Map and directions" },
    ],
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
    description: {
      he: "בית קלייה קטן שהשיק מינוי חודשי לפולי קפה טריים, ורצה להסביר אותו בפשטות ולאסוף נרשמים.",
      en: "A small roastery launching a monthly fresh-bean subscription, wanting to explain it simply and collect sign-ups.",
    },
    goals: [
      { he: "להסביר את המינוי בשלושה צעדים פשוטים", en: "Explain the subscription in three simple steps" },
      { he: "טופס הרשמה קצר ככל האפשר", en: "Keep the sign-up form as short as possible" },
    ],
    solution: {
      he: "עמוד ממוקד עם מסר אחד: איך זה עובד, מה מקבלים בכל חודש, שאלות נפוצות וטופס הרשמה קצר.",
      en: "A focused page with one message: how it works, what arrives each month, common questions and a short sign-up form.",
    },
    technologies: [
      { he: "טופס הרשמה", en: "Sign-up form" },
      { he: "שאלות נפוצות נפתחות", en: "Expandable FAQ" },
      { he: "עיצוב מותאם לנייד", en: "Mobile-first design" },
    ],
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
    description: {
      he: "מסעדה שמארחת ערבי טעימות סביב שולחן אחד ארוך, ורצתה עמוד שמציג את הערבים הקרובים.",
      en: "A restaurant hosting tasting evenings around one long table, wanting a page that presents the upcoming evenings.",
    },
    challenge: {
      he: "התאריכים והתפריטים משתנים כל חודש, והצוות צריך לעדכן אותם בעצמו, בלי עזרה טכנית.",
      en: "Dates and menus change every month, and the team needed to update them on their own, without technical help.",
    },
    solution: {
      he: "דף נחיתה עם רשימת ערבים שקל לעדכן, תיאור קצר לכל ערב וכפתור לבקשת מקום.",
      en: "A landing page with an easy-to-update list of evenings, a short description for each, and a button to request a seat.",
    },
    technologies: [
      { he: "תוכן שקל לעדכן", en: "Easy-to-update content" },
      { he: "טופס בקשת הזמנה", en: "Booking request form" },
    ],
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
    description: {
      he: "LA PATSIAR — בית קפה ופטיסרי בהשראה צרפתית.",
      en: "A family dental clinic wanting a website that puts new patients at ease and answers common questions in advance.",
    },
    challenge: {
      he: "לקוחות התקשרו שוב ושוב כדי לשאול על טיפולים, שעות וחניה. האתר הקודם היה ישן וקשה לקריאה בנייד.",
      en: "Patients kept calling to ask about treatments, hours and parking. The old website was dated and hard to read on a phone.",
    },
    goals: [
      { he: "להציג את התפריט בשפה פשוטה", en: "Explain treatments in plain language" },
      { he: "להפחית שיחות על שאלות חוזרות", en: "Reduce calls about repeat questions" },
      { he: "קביעת תור בקלות מכל מכשיר", en: "Make booking easy from any device" },
    ],
    solution: {
      he: "אתר תדמית עם עמוד לכל טיפול, היכרות עם הצוות, שאלות נפוצות, דרכי הגעה וחניה, וכפתורי התקשרות ווואטסאפ בכל עמוד.",
      en: "A business website with a page per treatment, a team introduction, FAQs, directions and parking, and call and WhatsApp buttons on every page.",
    },
    technologies: [
      { he: "אתר רב-עמודי", en: "Multi-page website" },
      { he: "עיצוב נגיש וקריא", en: "Accessible, readable design" },
      { he: "קידום אורגני בסיסי (SEO)", en: "Basic SEO" },
      { he: "כפתורי התקשרות ווואטסאפ", en: "Call and WhatsApp buttons" },
    ],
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
    description: {
      he: "מרפאת שיניים משפחתית שרצתה אתר שמרגיע מטופלים חדשים ועונה מראש על השאלות הנפוצות.",
      en: "A family dental clinic wanting a website that puts new patients at ease and answers common questions in advance.",
    },
    challenge: {
      he: "מטופלים התקשרו שוב ושוב כדי לשאול על טיפולים, שעות וחניה. האתר הקודם היה ישן וקשה לקריאה בנייד.",
      en: "Patients kept calling to ask about treatments, hours and parking. The old website was dated and hard to read on a phone.",
    },
    goals: [
      { he: "להציג את הטיפולים בשפה פשוטה", en: "Explain treatments in plain language" },
      { he: "להפחית שיחות על שאלות חוזרות", en: "Reduce calls about repeat questions" },
      { he: "קביעת תור בקלות מכל מכשיר", en: "Make booking easy from any device" },
    ],
    solution: {
      he: "אתר תדמית עם עמוד לכל טיפול, היכרות עם הצוות, שאלות נפוצות, דרכי הגעה וחניה, וכפתורי התקשרות ווואטסאפ בכל עמוד.",
      en: "A business website with a page per treatment, a team introduction, FAQs, directions and parking, and call and WhatsApp buttons on every page.",
    },
    technologies: [
      { he: "אתר רב-עמודי", en: "Multi-page website" },
      { he: "עיצוב נגיש וקריא", en: "Accessible, readable design" },
      { he: "קידום אורגני בסיסי (SEO)", en: "Basic SEO" },
      { he: "כפתורי התקשרות ווואטסאפ", en: "Call and WhatsApp buttons" },
    ],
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
    description: {
      he: "משרד אדריכלים קטן שרצה אתר שקט, שבו העבודות הן מרכז העניין.",
      en: "A small architecture practice wanting a quiet website where the work is the focus.",
    },
    challenge: {
      he: "למשרד היו הרבה תמונות באיכות גבוהה, והיה צריך להציג אותן בגדול בלי לפגוע במהירות האתר.",
      en: "The practice had many high-quality images, which needed to be shown large without slowing the site down.",
    },
    goals: [
      { he: "להציג את העבודות בגדול ובבהירות", en: "Show the work large and clearly" },
      { he: "אתר מהיר גם עם תמונות רבות", en: "Keep the site fast despite many images" },
      { he: "דרך פשוטה ליצור קשר על פרויקט חדש", en: "A simple way to get in touch about a new project" },
    ],
    solution: {
      he: "עיצוב מינימלי עם טיפוגרפיה נקייה, עמוד לכל פרויקט עם גלריה, ותמונות שעוברות אופטימיזציה ונטענות רק כשצריך.",
      en: "A minimal design with clean typography, a page per project with a gallery, and images that are optimized and load only when needed.",
    },
    gallery: ["galleryArchitectsDome", "galleryArchitectsSite"],
    technologies: [
      { he: "גלריית פרויקטים", en: "Project galleries" },
      { he: "אופטימיזציית תמונות", en: "Image optimization" },
      { he: "אתר דו-לשוני", en: "Bilingual website" },
    ],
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
    description: {
      he: "סטודיו לעיצוב פנים שרצה להסביר ללקוחות חדשים איך נראה תהליך העבודה, עוד לפני הפגישה הראשונה.",
      en: "An interior design studio wanting to show new clients what working together looks like, before the first meeting.",
    },
    goals: [
      { he: "להסביר את תהליך העבודה שלב אחר שלב", en: "Explain the process step by step" },
      { he: "להציג תיק עבודות שקל לעדכן", en: "Present an easy-to-update portfolio" },
    ],
    solution: {
      he: "",
      en: "",
    },
    technologies: [
      { he: "", en: "" },
      { he: "", en: "" },
      { he: "", en: "" },
    ],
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
    description: {
      he: "מאפייה שכונתית שרצתה לקבל הזמנות לסוף השבוע מראש, במקום ברשימות טלפוניות.",
      en: "A neighbourhood bakery wanting to take weekend orders in advance, instead of keeping phone lists.",
    },
    challenge: {
      he: "ההזמנות התקבלו בטלפון ובהודעות, והיה קשה לדעת מראש כמה לאפות ומתי כל לקוח מגיע.",
      en: "Orders came in by phone and messages, making it hard to know in advance how much to bake and when each customer would come.",
    },
    goals: [
      { he: "הזמנה מראש עם בחירת מועד איסוף", en: "Pre-ordering with a pickup time" },
      { he: "תשלום מאובטח באתר", en: "Secure online payment" },
      { he: "רשימת הזמנות מסודרת לצוות", en: "A clear order list for the team" },
    ],
    solution: {
      he: "חנות אונליין פשוטה עם קטלוג קצר, בחירת יום ושעת איסוף, תשלום מאובטח ורשימת הזמנות יומית לצוות.",
      en: "A simple online store with a short catalogue, pickup day and time selection, secure payment and a daily order list for the team.",
    },
    technologies: [
      { he: "חנות אונליין", en: "Online store" },
      { he: "סליקה מאובטחת", en: "Secure checkout" },
      { he: "בחירת מועד איסוף", en: "Pickup scheduling" },
      { he: "ניהול הזמנות", en: "Order management" },
    ],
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
    description: {
      he: "קדרית שמוכרת כלים בעבודת יד ורצתה חנות משלה, לצד הדוכן בשוק.",
      en: "A potter selling handmade tableware, wanting a store of her own alongside the market stall.",
    },
    challenge: {
      he: "כל כלי שונה מעט מהאחרים, והמלאי קטן ומשתנה. היה צריך קטלוג שאפשר לעדכן בכמה דקות.",
      en: "Every piece is slightly different, and stock is small and changing. The catalogue needed to be updatable in minutes.",
    },
    goals: [
      { he: "להציג כל כלי בתמונות גדולות ונאמנות", en: "Show each piece in large, faithful photos" },
      { he: "עדכון מלאי ומוצרים בקלות", en: "Easy product and stock updates" },
      { he: "קנייה פשוטה מהנייד", en: "Simple checkout on a phone" },
    ],
    solution: {
      he: "חנות נקייה בגוונים טבעיים, עם עמוד מוצר לכל כלי, סימון מלאי אחרון וממשק ניהול פשוט להוספת מוצרים.",
      en: "A clean store in natural tones, with a product page per piece, last-in-stock labels and a simple admin for adding products.",
    },
    gallery: ["galleryCeramicsBowls", "galleryCeramicsStack"],
    technologies: [
      { he: "חנות אונליין", en: "Online store" },
      { he: "ניהול מוצרים ומלאי", en: "Product and stock management" },
      { he: "סליקה מאובטחת", en: "Secure checkout" },
    ],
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
    description: {
      he: "חנות צמחים שכונתית שרצתה למכור גם ברשת, ולעזור ללקוחות לבחור צמח שמתאים לבית שלהם.",
      en: "A neighbourhood plant shop wanting to sell online too, and to help customers choose a plant that suits their home.",
    },
    goals: [
      { he: "סינון צמחים לפי תנאי אור וטיפול", en: "Filter plants by light and care needs" },
      { he: "משלוחים באזור החנות", en: "Local delivery around the shop" },
      { he: "מדריכי טיפול קצרים לכל צמח", en: "Short care guides for each plant" },
    ],
    solution: {
      he: "חנות עם סינון לפי אור ורמת טיפול, בחירת אזור משלוח בקופה ומדריך טיפול קצר בכל עמוד מוצר.",
      en: "A store with filters by light and care level, delivery-area selection at checkout and a short care guide on every product page.",
    },
    technologies: [
      { he: "סינון מוצרים", en: "Product filters" },
      { he: "משלוחים לפי אזור", en: "Delivery zones" },
      { he: "סליקה מאובטחת", en: "Secure checkout" },
    ],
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
    description: {
      he: "סטודיו לקרמיקה שמעביר סדנאות קטנות, ורצה להפסיק לנהל הרשמות בטבלה ידנית.",
      en: "A ceramics studio running small workshops, wanting to stop managing sign-ups in a manual spreadsheet.",
    },
    challenge: {
      he: "המקומות בכל סדנה מוגבלים, וקרה שנרשמו יותר משתתפים מהמקום הפנוי. תזכורות נשלחו ידנית.",
      en: "Seats in each workshop are limited, and sometimes more people signed up than there was room for. Reminders were sent by hand.",
    },
    goals: [
      { he: "הרשמה אונליין עם מספר מקומות מוגבל", en: "Online sign-up with limited seats" },
      { he: "תזכורות אוטומטיות למשתתפים", en: "Automatic participant reminders" },
      { he: "תמונה ברורה של כל הסדנאות הקרובות", en: "A clear view of all upcoming workshops" },
    ],
    solution: {
      he: "מערכת הרשמה שמחוברת לאתר: לוח סדנאות, מקומות פנויים שמתעדכנים מעצמם, תשלום מקדמה ותזכורת יום לפני.",
      en: "A booking system connected to the website: a workshop calendar, seats that update automatically, a deposit payment and a reminder the day before.",
    },
    technologies: [
      { he: "מערכת הרשמה", en: "Booking system" },
      { he: "מסד נתונים", en: "Database" },
      { he: "תזכורות אוטומטיות", en: "Automated reminders" },
      { he: "תשלום מקדמה", en: "Deposit payments" },
    ],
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
    description: {
      he: "סטודיו ליוגה עם מערכת שעות קבועה, שרצה לאפשר למתאמנים להירשם לשיעורים ולנהל כרטיסיות בעצמם.",
      en: "A yoga studio with a weekly timetable, wanting members to book classes and manage class passes themselves.",
    },
    challenge: {
      he: "ההרשמה לשיעורים התנהלה בקבוצת הודעות, והיתרה בכרטיסיות נספרה ידנית.",
      en: "Class sign-ups ran through a group chat, and class-pass balances were counted by hand.",
    },
    goals: [
      { he: "הרשמה לשיעור בכמה לחיצות", en: "Book a class in a few taps" },
      { he: "מעקב אוטומטי אחר יתרת הכרטיסייה", en: "Automatic class-pass balance tracking" },
      { he: "ניהול פשוט של מערכת השעות", en: "Simple timetable management" },
    ],
    solution: {
      he: "מערכת זימון שמשולבת באתר הסטודיו: מערכת שעות שבועית, הרשמה וביטול, וכרטיסייה דיגיטלית שמתעדכנת בכל הרשמה.",
      en: "A scheduling system built into the studio's website: a weekly timetable, booking and cancellation, and a digital class pass that updates with every booking.",
    },
    gallery: ["galleryYogaMats", "galleryYogaBasket"],
    technologies: [
      { he: "מערכת זימון", en: "Scheduling system" },
      { he: "אזור מתאמנים", en: "Member area" },
      { he: "מסד נתונים", en: "Database" },
    ],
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
    description: {
      he: "משרד ייעוץ קטן שרצה לרכז את הפניות, המסמכים והעדכונים ללקוחות במקום אחד ומסודר.",
      en: "A small consulting firm wanting to keep enquiries, documents and client updates in one organized place.",
    },
    challenge: {
      he: "פניות הגיעו מכמה ערוצים, ומסמכים נשלחו באימייל הלוך ושוב. היה קשה לדעת מה הסטטוס של כל לקוח.",
      en: "Enquiries arrived through several channels, and documents went back and forth by email. It was hard to know where each client stood.",
    },
    solution: {
      he: "מערכת ניהול פניות עם אזור לקוחות מאובטח: כל לקוח רואה את המסמכים והעדכונים שלו, והמשרד רואה את כל הפניות במסך אחד.",
      en: "An enquiry management system with a secure client area: each client sees their own documents and updates, and the firm sees every enquiry on one screen.",
    },
    technologies: [
      { he: "מערכת ניהול לקוחות (CRM)", en: "CRM" },
      { he: "אזור לקוחות מאובטח", en: "Secure client area" },
      { he: "חיבור לאימייל", en: "Email integration" },
    ],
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
