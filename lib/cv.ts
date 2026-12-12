// =============================================================================
// CV DATA — rendered by /cv/[lang] and printed to PDF by scripts/export-cv.mjs.
// The phone number is NOT stored here: scripts/export-cv.mjs injects it from the
// untracked CV_PHONE value (.env.local) at print time, so it never reaches the site or the repo.
// =============================================================================

import { dict, type Lang } from "@/lib/content";
import { contact, site, socials } from "@/lib/data";

type Role = { title: string; org: string; period: string; bullets: string[] };

const copy = {
  en: {
    titles: ["Summary", "Experience", "Selected projects", "Skills", "Certifications", "Education", "Other"],
    role: "Full-Stack Developer",
    location: "Bogor, Indonesia",
    summary:
      "Full-stack developer at PT Viriya Teknologi Data who builds web platforms end to end and runs them in production. In 12 months: a multi-tenant SaaS taken to production in four months, a creator platform integrated with TikTok and Instagram, features for a government ministry's platform, and the upgrade of a national bank's payment middleware. Works with Claude Code in a spec-driven workflow with TDD and code review.",
    experience: [
      {
        title: "Full-Stack Developer", org: "PT Viriya Teknologi Data", period: "Jul 2026 – Present",
        bullets: [
          "Built a creator-affiliate platform end-to-end with TikTok & Instagram integrations and automated pay-per-view commissions; deployed and in pre-launch testing.",
          "Delivered core features for a government ministry's public-service platform built on microservices.",
          "Ran a national bank's payment-middleware upgrade and server migration up to production, and built its production alerting.",
          "Leading Phase 2 of the client ticketing system I first built as an intern.",
        ],
      },
      {
        title: "Full-Stack Developer Intern", org: "PT Viriya Teknologi Data", period: "Dec 2025 – Jun 2026",
        bullets: [
          "Built an ISO-aligned IT asset management SaaS from zero to production in 4 months, with 86% test coverage.",
          "Built a client ticketing and knowledge-base system (Laravel + Next.js), still in use a year later.",
        ],
      },
      {
        title: "Frontend Developer Intern", org: "Diskominfo Kabupaten Malang", period: "Sep 2024 – Feb 2025",
        bullets: ["Built the web interface of a Single Sign-On system, from prototype to backend integration."],
      },
    ] as Role[],
    projects: [
      "IT asset management SaaS: multi-tenant, ISO/IEC 19770-1 aligned, 31 modules, 9 roles, 86% API test coverage (Fastify, PostgreSQL, Next.js).",
      "Creator-affiliate platform: TikTok & Instagram APIs, pay-per-view commissions, 39 pages, 102 backend test files (Fastify, Prisma, Next.js).",
      "Certification & license portals: auto-issued PDF certificates, encrypted license registry, 222 automated tests (Fastify, Prisma, Next.js).",
      "Coffee roaster store (own project): storefront and roasting log, 47 tests from unit to end-to-end (Next.js, Prisma, GSAP).",
    ],
    languages: "Languages: Indonesian (native), English (intermediate)",
    other: [
      "Coordinating Minister of Youth, Student Executive Board (2024); Staff, Student Resource Development (2023).",
      "Facilitator & moderator (freelance), Kemendikbudristek scholarship event (Sep 2025).",
    ],
  },
  id: {
    titles: ["Ringkasan", "Pengalaman", "Proyek pilihan", "Keahlian", "Sertifikasi", "Pendidikan", "Lainnya"],
    role: "Full-Stack Developer",
    location: "Bogor, Indonesia",
    summary:
      "Full-stack developer di PT Viriya Teknologi Data yang membangun platform web dari ujung ke ujung dan menjalankannya di production. Dalam 12 bulan: SaaS multi-tenant sampai production dalam empat bulan, platform kreator yang terintegrasi dengan TikTok dan Instagram, fitur untuk platform sebuah kementerian, dan upgrade middleware pembayaran sebuah bank nasional. Bekerja dengan Claude Code dalam alur kerja berbasis spec dengan TDD dan code review.",
    experience: [
      {
        title: "Full-Stack Developer", org: "PT Viriya Teknologi Data", period: "Jul 2026 – Sekarang",
        bullets: [
          "Membangun platform afiliasi kreator dari ujung ke ujung dengan integrasi TikTok & Instagram dan komisi per view otomatis; sudah di-deploy dan dalam uji pra-rilis.",
          "Mengerjakan fitur inti platform layanan publik sebuah kementerian yang dibangun dengan microservices.",
          "Menjalankan upgrade dan migrasi server middleware pembayaran sebuah bank nasional sampai production, serta membangun alert production-nya.",
          "Memimpin Fase 2 sistem ticketing klien yang pertama kali saya bangun saat magang.",
        ],
      },
      {
        title: "Full-Stack Developer Intern", org: "PT Viriya Teknologi Data", period: "Des 2025 – Jun 2026",
        bullets: [
          "Membangun SaaS manajemen aset IT yang mengacu ke ISO dari nol sampai production dalam 4 bulan, dengan coverage test 86%.",
          "Membangun sistem ticketing dan knowledge base klien (Laravel + Next.js) yang masih dipakai setahun kemudian.",
        ],
      },
      {
        title: "Frontend Developer Intern", org: "Diskominfo Kabupaten Malang", period: "Sep 2024 – Feb 2025",
        bullets: ["Membangun antarmuka web sistem Single Sign-On, dari prototipe sampai integrasi dengan backend."],
      },
    ] as Role[],
    projects: [
      "SaaS manajemen aset IT: multi-tenant, mengacu ke ISO/IEC 19770-1, 31 modul, 9 role, coverage test API 86% (Fastify, PostgreSQL, Next.js).",
      "Platform afiliasi kreator: API TikTok & Instagram, komisi per view, 39 halaman, 102 file test backend (Fastify, Prisma, Next.js).",
      "Portal sertifikasi & lisensi: sertifikat PDF otomatis, registry lisensi terenkripsi, 222 test otomatis (Fastify, Prisma, Next.js).",
      "Toko coffee roaster (proyek pribadi): toko online dan catatan roasting, 47 test dari unit sampai end-to-end (Next.js, Prisma, GSAP).",
    ],
    languages: "Bahasa: Indonesia (native), Inggris (menengah)",
    other: [
      "Menteri Koordinator Kepemudaan, BEM (2024); Staf Ahli PSDM, BEM (2023).",
      "Fasilitator & moderator (freelance), acara beasiswa Kemendikbudristek (Sep 2025).",
    ],
  },
};

export function cv(lang: Lang) {
  const c = copy[lang], d = dict[lang];
  return {
    titles: c.titles,
    header: {
      name: "Muhamad Ramdhani",
      role: c.role,
      location: c.location,
      email: contact.email,
      linkedin: socials.linkedin.replace("https://www.", ""),
      github: socials.github.replace("https://", ""),
      portfolio: site.url.replace("https://", ""),
    },
    summary: c.summary,
    experience: c.experience,
    projects: c.projects,
    skills: [...d.toolbox.groups.map((g) => `${g.name}: ${g.items.join(", ")}`), c.languages],
    certifications: d.credentials.certs.map((x) => `${x.name} · ${x.issuer} · ${x.date}${x.id ? ` · ID ${x.id}` : ""}`),
    education: d.credentials.education,
    other: c.other,
  };
}

export function cvSections(lang: Lang): string[] {
  return cv(lang).titles;
}
