// =============================================================================
// SHARED SITE DATA — non-translated values. Translated copy lives in content.ts.
// No phone number here on purpose: it appears on the CV PDFs only.
// =============================================================================

export const site = {
  logo: "Muhamad Ramdhani",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhamadramdhani.vercel.app",
  photo: "/FotoRamdhani.jpeg",
  cv: {
    en: "/cv-muhamad-ramdhani-en.pdf",
    id: "/cv-muhamad-ramdhani-id.pdf",
  },
} as const;

export const contact = {
  email: "muhammadramdhani6417@gmail.com",
};

export const socials: { linkedin: string; github: string; upwork?: string } = {
  linkedin: "https://www.linkedin.com/in/mramdhani12",
  github: "https://github.com/MuhamadRamdhani",
  // Set once the owner shares the profile URL; the button stays hidden until then
  upwork: undefined,
};
