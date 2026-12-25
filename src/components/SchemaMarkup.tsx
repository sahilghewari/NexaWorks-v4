import { ORGANIZATION } from "@/lib/company";

// The root layout owns the graph. Older pages using this component should
// describe the same company rather than create another local business.
export default function SchemaMarkup() {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", ...ORGANIZATION }).replace(/</g, "\\u003c"),
    }} />
  );
}
