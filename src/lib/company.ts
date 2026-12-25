// The company and its product have separate, stable identities on both domains.
export const COMPANY = "https://nexaworks.tech";
export const COMPANY_ID = COMPANY + "/#organization";
export const LINKEDIN = "https://www.linkedin.com/company/nexaworks-tech";
export const BENCHMARK = COMPANY + "/writing/what-our-benchmark-actually-says";
export const FOUNDERS = [
  { name: "Mangala Sawant", slug: "mangala-sawant" },
  { name: "Pavan Babar", slug: "pavan-babar" },
  { name: "Sahil Ghewari", slug: "sahil-ghewari" },
].map(({ name, slug }) => ({ name, url: COMPANY + "/company/" + slug }));

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": COMPANY_ID,
  name: "NexaWorks Technologies",
  alternateName: "NexaWorks",
  url: COMPANY,
  logo: COMPANY + "/logo.png",
  description: "NexaWorks Technologies builds Muster AI, a revenue retention assistant for customer success teams in B2B SaaS.",
  sameAs: [LINKEDIN, "https://www.youtube.com/@nexaworksofficial", "https://www.instagram.com/nexaworks.tech/"],
  foundingLocation: { "@type": "Place", name: "Mumbai, India" },
  founder: FOUNDERS.map(({ name, url }) => ({ "@type": "Person", "@id": url + "#person", name, url })),
  contactPoint: { "@type": "ContactPoint", email: "hello@nexaworks.tech", contactType: "customer support" },
};
