// How the admin panel groups content: one screen per website page, with its sections inside.
// A section is a whole content key, or (with `names`) some of that key's fields.
const part = (title, key, names, help) => ({ id: names ? `${key}-${names[0]}` : key, title, key, names: names || null, help: help || "" });

export const adminPages = [
  {
    slug: "home",
    label: "Home",
    view: "/",
    text: "Every section of the home page, top to bottom.",
    parts: [
      part("Sections: order and show/hide", "pageLayout", ["home"], "The top banner and the footer stay in place"),
      part("Hero banner", "hero", null, "Big banner at the top"),
      part("Feature cards", "features", null, "Cards under the banner"),
      part("Product section headings", "productSections", null, "The product cards themselves are under Products"),
      part("About block", "about"),
      part("Global reach", "globalReach", null, "Also shown on Global Trade"),
      part("Why choose us and certificates", "whyChoose"),
      part("Brands", "brands"),
      part("Bottom call to action", "cta"),
    ],
  },
  {
    slug: "about",
    label: "About",
    view: "/about",
    text: "Every section of the About page, top to bottom.",
    parts: [
      part("Sections: order and show/hide", "pageLayout", ["about"], "The top banner and the footer stay in place"),
      part("Google search (SEO)", "aboutPage", ["seoTitle", "seoDescription"]),
      part("Top banner", "aboutPage", ["hero", "heroTitleGold", "heroBuilding", "heroPrimaryLabel", "heroPrimaryHref", "heroSecondaryLabel", "heroSecondaryHref", "heroHighlights"]),
      part("Who we are", "aboutPage", ["whoBadge", "whoTitle", "whoTitleGold", "paragraphs", "whoHighlights", "image", "badgeBig", "badgeSmall"]),
      part("Mission, vision and values", "aboutPage", ["missionBadge", "missionTitle", "missionSubtitle", "mission"]),
      part("Who we serve", "aboutPage", ["serveBadge", "serveTitle", "serveSubtitle", "serveItems"]),
      part("Our promise", "aboutPage", ["promiseBadge", "promiseTitle", "promiseSubtitle", "promiseImage", "promiseItems"]),
      part("Offices heading", "aboutPage", ["officesBadge", "officesTitle", "officesSubtitle"], "Office addresses are under Contact"),
      part("Bottom call to action", "aboutPage", ["cta"]),
    ],
  },
  {
    slug: "services",
    label: "Services",
    view: "/services",
    parts: [
      part("Sections: order and show/hide", "pageLayout", ["services"], "The top banner and the footer stay in place"),
      part("Google search (SEO)", "servicesPage", ["seoTitle", "seoDescription"]),
      part("Top banner", "servicesPage", ["hero", "heroTitleGold", "heroImage", "heroPrimaryLabel", "heroPrimaryHref", "heroSecondaryLabel", "heroSecondaryHref", "heroHighlights", "marquee"]),
      part("Services", "servicesPage", ["services"]),
      part("Process steps", "servicesPage", ["processBadge", "processTitle", "processSubtitle", "steps"]),
      part("Questions and answers", "servicesPage", ["faqBadge", "faqTitle", "faqs", "faqHelpTitle", "faqHelpText", "faqHelpButton"]),
      part("Bottom call to action", "servicesPage", ["cta"]),
    ],
  },
  {
    slug: "global-trade",
    label: "Global Trade",
    view: "/global-trade",
    parts: [
      part("Sections: order and show/hide", "pageLayout", ["globalTrade"], "The top banner and the footer stay in place"),
      part("Google search (SEO)", "globalTradePage", ["seoTitle", "seoDescription"]),
      part("Top banner", "globalTradePage", ["hero", "heroTitleGold", "heroImage", "heroPrimaryLabel", "heroPrimaryHref", "heroSecondaryLabel", "heroSecondaryHref", "heroHighlights"]),
      part("Global reach", "globalTradePage", ["reachTitle", "reachText", "reachImage"], "The numbers are under Home, Global reach"),
      part("What we trade", "globalTradePage", ["tradeBadge", "tradeTitle", "tradeSubtitle", "tradeItems", "tradeButton"]),
      part("Freight modes", "globalTradePage", ["freightBadge", "freightTitle", "freightSubtitle", "freight"]),
      part("Shipment journey", "globalTradePage", ["journeyBadge", "journeyTitle", "journeySubtitle", "journey"]),
      part("Trade terms", "globalTradePage", ["termsBadge", "termsTitle", "termsText", "termsImage", "terms", "dutiesTitle", "dutiesTask", "duties", "dutiesNote", "dutiesYes", "dutiesNo"]),
      part("Documents", "globalTradePage", ["docsBadge", "docsTitle", "docsSubtitle", "documents", "docsNote", "docsButton"]),
      part("Hubs", "globalTradePage", ["hubsBadge", "hubsTitle", "hubsSubtitle", "hubs"]),
      part("Compliance", "globalTradePage", ["complianceBadge", "complianceTitle", "complianceSubtitle", "compliance"]),
      part("Questions", "globalTradePage", ["faqBadge", "faqTitle", "faqs", "faqHelpTitle", "faqHelpText", "faqHelpButton"]),
      part("Bottom call to action", "globalTradePage", ["cta"]),
    ],
  },
  {
    slug: "contact",
    label: "Contact",
    view: "/contact",
    parts: [
      part("Sections: order and show/hide", "pageLayout", ["contact"], "The top banner and the footer stay in place"),
      part("Google search (SEO)", "contactPage", ["seoTitle", "seoDescription"]),
      part("Top banner", "contactPage", ["hero", "heroTitleGold", "heroHighlights"]),
      part("Enquiry form", "contactPage", ["formTitle", "formText", "formNote", "form"]),
      part("Contact box and tip", "contactPage", ["directTitle", "directText", "callLabel", "emailLabel", "visitLabel", "tipTitle", "tipText", "tipImage"], "Phone and email are under Site Settings"),
      part("Four strengths", "contactPage", ["strengths"]),
      part("Offices heading", "contactPage", ["officesBadge", "officesTitle"]),
      part("Office addresses", "offices", null, "Also shown on About and Home"),
    ],
  },
  {
    slug: "settings",
    label: "Site Settings",
    view: "/",
    text: "Things shared by every page.",
    parts: [
      part("Company and contact", "settings", null, "Logo, company name, contact details and Google search text"),
      part("Website colours", "theme", null, "Applies to the whole public website"),
      part("Menu and social links", "navigation"),
      part("Common buttons and words", "labels", null, "Used on many pages"),
      part("Background artwork", "artwork", null, "Decorations behind some sections"),
      part("Footer", "footer"),
      part("Page not found (404)", "notFoundPage"),
    ],
  },
];

/** Shown below the product list on the Products screen. */
export const productPageParts = [
  part("Products page: sections order and show/hide", "pageLayout", ["products"], "The top banner and the footer stay in place"),
  part("Products page: Google search (SEO)", "productsPage", ["seoTitle", "seoDescription"]),
  part("Products page: top banner", "productsPage", ["hero", "heroTitleGold", "heroImage", "heroHighlights"]),
  part("Products page: request box", "productsPage", ["requestTitle", "requestText", "requestButton"]),
  part("Products page: supply steps", "productsPage", ["journeyBadge", "journeyTitle", "journeySubtitle", "journey"]),
  part("Products page: questions", "productsPage", ["faqBadge", "faqTitle", "faqs", "faqHelpTitle", "faqHelpText", "faqHelpButton"]),
  part("Products page: bottom call to action", "productsPage", ["cta"]),
  part("Single product page: sections order and show/hide", "pageLayout", ["productDetail"], "Shared by every product"),
  part("Single product page: headings and buttons", "productDetailPage", null, "Shared by every product"),
];

export const getAdminPage = (slug) => adminPages.find((p) => p.slug === slug);
