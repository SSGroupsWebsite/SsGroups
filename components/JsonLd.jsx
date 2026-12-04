/** Structured data for search engines. */
export default function JsonLd({ data }) {
  return data.filter(Boolean).map((item, i) => (
    // "<" is escaped so text typed in the admin panel can never close the script tag.
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
  ));
}
