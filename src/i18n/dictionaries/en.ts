import type { Dictionary } from "./he";

/** English interface strings. Must match the shape of he.ts exactly. */
export const en: Dictionary = {
  meta: {
    siteDescription: "5THGROUP — website design, development and digital solutions for small and medium-sized businesses.",
  },

  a11y: {
    skipToContent: "Skip to main content",
    homeLink: "5THGROUP — home page",
    opensInNewTab: "(opens in a new tab)",
  },

  nav: {
    label: "Main navigation",
    home: "Home",
    services: "Services",
    process: "Process",
    projects: "Projects",
    packages: "Packages",
    about: "About",
    contact: "Contact",
    cta: "Contact us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },

  language: {
    label: "Choose language",
    switchTo: "עברית — מעבר לעברית",
    current: "English",
    short: "EN",
  },

  footer: {
    description:
      "A creative technology studio: websites, online stores and digital solutions for small and medium-sized businesses — with personal service and accessible pricing.",
    navTitle: "Navigation",
    servicesTitle: "Services",
    contactTitle: "Get in touch",
    phone: "Phone",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Address",
    social: "Social media",
    rights: "All rights reserved.",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    legalNav: "Legal links",
  },

  whatsapp: {
    buttonLabel: "Message us on WhatsApp",
  },

  accessibility: {
    open: "Open accessibility settings",
    close: "Close accessibility settings",
    title: "Accessibility settings",
    intro: "Settings are saved in this browser only.",
    textSize: "Text size",
    decrease: "Decrease text size",
    increase: "Increase text size",
    contrast: "High contrast",
    underlineLinks: "Highlight links",
    readableFont: "Readable font",
    stopAnimations: "Stop animations",
    reset: "Reset settings",
    on: "On",
    off: "Off",
  },

  notFound: {
    title: "Page not found",
    text: "The link may be incorrect or the page may have moved. You can return to the home page or contact us directly.",
    home: "Back to home",
    contact: "Contact us",
  },

  contactForm: {
    name: "Full name",
    phone: "Phone",
    email: "Email",
    reason: "Topic",
    reasonPlaceholder: "Choose a topic (optional)",
    reasons: {
      landing: "Landing page",
      business: "Business website",
      store: "Online store",
      custom: "Custom digital solution",
      packages: "Question about packages and pricing",
      other: "Other",
    },
    message: "Message",
    required: "required",
    optional: "optional",
    requiredNote: "Fields marked with * are required.",
    honeypot: "Leave this field empty",
    submit: "Send enquiry",
    submitting: "Sending…",
    reset: "Clear form",
    errors: {
      nameRequired: "Please enter your name.",
      phoneRequired: "Please enter a phone number.",
      phoneInvalid: "Please enter a valid phone number (digits only, 9–15 digits).",
      emailInvalid: "This email address is not valid.",
      messageRequired: "Please write a message.",
      summary: "Please correct the highlighted fields before sending.",
    },
    success: {
      title: "Your enquiry was sent.",
      text: "Thank you! We received your message and will get back to you soon.",
    },
    failure: {
      title: "We couldn't send your enquiry.",
      text: "Your details are still in the form. You can try again, or contact us by phone or WhatsApp.",
    },
  },

  comingSoon: {
    eyebrow: "In progress",
    text: "This page is being built and will be available soon.",
    back: "Back to home",
  },

  pages: {
    projects: "Projects",
    packages: "Packages & Pricing",
    contact: "Contact",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
  },
};
