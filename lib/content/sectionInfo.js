// Picture and one-line note for each section in the admin's "order and show/hide" list.
// [image in /public/images, description]. Ids match lib/content/layout.js.

const cta = ["global-trade-sunset", "Closing banner asking visitors to contact you or request a quote."];

export const sectionInfo = {
  home: {
    products: ["mackerel-fresh", "Frozen food and seafood product cards."],
    commodities: ["grains", "Commodities such as grains, pulses and industrial goods."],
    about: ["corporate-office", "Short company overview with a link to the About page."],
    reach: ["global-network", "Your international presence in numbers."],
    why: ["step-inspection", "Reasons to choose you, with certificates."],
    brands: ["brand-ss", "Your group's brand logos."],
    offices: ["hub-uae", "Office cards for each country."],
    cta,
  },
  about: {
    who: ["corporate-office", "Introduction to the company."],
    mission: ["freight-sea", "Mission, vision and values."],
    serve: ["serve-importers", "The kinds of buyers you work with."],
    promise: ["step-order", "What customers can expect from you."],
    offices: ["hub-uae", "Office cards for each country."],
    cta,
  },
  services: {
    strip: ["port-terminal", "Words sliding across the page."],
    services: ["port-aerial", "Import, export and logistics blocks."],
    process: ["step-enquiry", "How you work, step by step."],
    faq: ["step-inspection", "Common questions and answers."],
    cta,
  },
  globalTrade: {
    reach: ["global-network", "Company numbers beside the globe."],
    categories: ["commodities", "What you trade, as cards."],
    freight: ["freight-air", "Sea, air and road freight."],
    journey: ["step-shipping", "A shipment's journey, step by step."],
    terms: ["ship-city-sunset", "Trade terms and who arranges what."],
    documents: ["step-order", "Export and shipping documents."],
    hubs: ["hub-india", "Your trading hubs."],
    compliance: ["step-inspection", "Compliance and certificates."],
    faq: ["step-enquiry", "Common questions and answers."],
    cta,
  },
  products: {
    frozen: ["frozen-chicken", "Products of your first category."],
    journey: ["step-packing", "How an order is supplied."],
    commodities: ["grains", "Products of all your other categories."],
    request: ["step-enquiry", "Box for asking about other products."],
    faq: ["step-inspection", "Common questions and answers."],
    cta,
  },
  contact: {
    form: ["step-enquiry", "Enquiry form and your contact details."],
    strengths: ["step-inspection", "Four short strengths."],
    offices: ["hub-indonesia", "Office addresses."],
    map: ["dot-map", "Map showing your location."],
  },
  productDetail: {
    overview: ["mackerel-premium", "Product description and key features."],
    specs: ["step-packing", "Specifications, handling and documents."],
    related: ["rice-sack", "Other products visitors may need."],
    cta,
  },
};
