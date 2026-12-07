// Page sections the admin can hide and reorder. The top banner of a page and the footer
// always stay where they are. The order below is the default one.
const options = (pairs) => pairs.map(([id, label]) => ({ id, label }));
const cta = ["cta", "Bottom call to action"];

export const pageSections = {
  home: options([
    ["products", "First product category"],
    ["commodities", "Other product categories"],
    ["about", "About block"],
    ["reach", "Global reach"],
    ["why", "Why choose us and certificates"],
    ["brands", "Brands"],
    ["offices", "Offices"],
    cta,
  ]),
  about: options([
    ["who", "Who we are"],
    ["mission", "Mission, vision and values"],
    ["serve", "Who we serve"],
    ["promise", "Our promise"],
    ["offices", "Offices"],
    cta,
  ]),
  services: options([
    ["strip", "Sliding words strip"],
    ["services", "Services"],
    ["process", "Process steps"],
    ["faq", "Questions and answers"],
    cta,
  ]),
  globalTrade: options([
    ["reach", "Global reach"],
    ["categories", "What we trade"],
    ["freight", "Freight modes"],
    ["journey", "Shipment journey"],
    ["terms", "Trade terms"],
    ["documents", "Documents"],
    ["hubs", "Hubs"],
    ["compliance", "Compliance"],
    ["faq", "Questions and answers"],
    cta,
  ]),
  products: options([
    ["frozen", "First product category"],
    ["journey", "Supply steps"],
    ["commodities", "Other product categories"],
    ["request", "Request box"],
    ["faq", "Questions and answers"],
    cta,
  ]),
  contact: options([
    ["form", "Enquiry form and contact box"],
    ["strengths", "Four strengths"],
    ["offices", "Offices"],
    ["map", "Map"],
  ]),
  productDetail: options([
    ["overview", "About the product"],
    ["specs", "Specifications"],
    ["related", "Related products"],
    cta,
  ]),
};

/**
 * The saved order, cleaned: unknown and repeated entries are dropped, and sections that are
 * not in it yet are added at the end as visible.
 */
export function arrange(saved, ids) {
  const out = [];
  const seen = new Set();
  for (const item of Array.isArray(saved) ? saved : []) {
    if (!ids.includes(item?.id) || seen.has(item.id)) continue;
    seen.add(item.id);
    out.push({ id: item.id, visible: item.visible !== false });
  }
  for (const id of ids) if (!seen.has(id)) out.push({ id, visible: true });
  return out;
}

export const defaultLayout = Object.fromEntries(
  Object.entries(pageSections).map(([page, list]) => [page, list.map(({ id }) => ({ id, visible: true }))])
);

/** Section ids of a page that are switched on, in the chosen order. */
export const visibleSections = (page, saved) =>
  arrange(saved, pageSections[page].map((s) => s.id))
    .filter((s) => s.visible)
    .map((s) => s.id);
