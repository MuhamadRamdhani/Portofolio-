import { site, socials } from "@/lib/data";

// Schema.org Person for search engines; no phone number on purpose
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhamad Ramdhani",
    jobTitle: "Full-Stack Developer",
    url: site.url,
    worksFor: { "@type": "Organization", name: "PT Viriya Teknologi Data" },
    address: { "@type": "PostalAddress", addressLocality: "Bogor", addressCountry: "ID" },
    sameAs: [socials.linkedin, socials.github],
  };
}
