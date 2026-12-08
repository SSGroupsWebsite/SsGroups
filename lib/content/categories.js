// Product categories, managed from Admin > Products > Categories.
// Stored in site_content under CATEGORIES_KEY as { items: [...] }.

export const CATEGORIES_KEY = "productCategories";

/** "key" is what products store. It is set once by the server and never changes on rename. */
export const categoryList = {
  type: "list",
  name: "items",
  label: "Product categories",
  titleKey: "name",
  addFirst: true, // new categories show first
  fields: [
    { type: "key", name: "key" },
    { type: "text", name: "name", label: "Category name" },
    { type: "icon", name: "icon", label: "Icon" },
    { type: "text", name: "badge", label: "Small heading on Products page (empty = name)" },
    { type: "text", name: "title", label: "Title on Products page (empty = name)" },
    { type: "textarea", name: "subtitle", label: "Subtitle on Products page" },
    { type: "boolean", name: "hidden", label: "Hide from website, with its products" },
  ],
};

/** Page anchors already in use, so a category must not take them. */
export const RESERVED_KEYS = ["commodities", "journey", "request", "faq", "cta", "products", "contact", "home"];

/** The two original categories, used until categories are saved for the first time. */
export const fallbackCategories = (page, labels) => [
  { key: "frozen", name: labels.groupFrozen, icon: "Snowflake", badge: page.frozenBadge, title: page.frozenTitle, subtitle: page.frozenSubtitle, hidden: false },
  { key: "commodity", name: labels.groupCommodity, icon: "Boxes", badge: page.commodityBadge, title: page.commodityTitle, subtitle: page.commoditySubtitle, hidden: false },
];

/** Section id on the Products page. "#commodities" is kept because saved buttons link to it. */
export const anchorFor = (key) => (key === "commodity" ? "commodities" : key);

/** Visible categories that have products, in the admin's order, each with its products. */
export const groupProducts = (categories, products) =>
  categories
    .filter((c) => !c.hidden)
    .map((c) => ({ ...c, items: products.filter((p) => p.group === c.key) }))
    .filter((c) => c.items.length);
