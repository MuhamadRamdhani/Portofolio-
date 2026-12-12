// =============================================================================
// CV DATA — rendered by /cv/[lang] and printed to PDF by scripts/export-cv.mjs.
// The phone number is NOT stored here: scripts/export-cv.mjs injects it from the
// untracked CV_PHONE value (.env.local) at print time, so it never reaches the site or the repo.
// =============================================================================

import { dict, type Lang } from "@/lib/content";
import { contact, site, socials } from "@/lib/data";

type Role = { title: string; org: string; period: string; bullets: string[] };
type Education = { school: string; degree: string; period: string; bullets: string[] };

const copy = {
  en: {
    titles: ["Summary", "Education", "Work experience", "Selected projects", "Certifications", "Organisational experience", "Skills"],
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
        title: "Facilitator & Moderator (freelance)", org: "Kemendikbudristek, Beasiswa Unggulan scholarship event", period: "Sep 2025",
        bullets: ["Facilitated reviewers and scholarship candidates.", "Moderated the discussion and Q&A sessions."],
      },
      {
        title: "Frontend Developer Intern", org: "Diskominfo Kabupaten Malang", period: "Sep 2024 – Feb 2025",
        bullets: [
          "Built the web interface of a Single Sign-On system, from prototype to backend integration.",
          "Designed prototypes and mockups before implementation.",
        ],
      },
    ] as Role[],
    projects: [
      "IT asset management SaaS: multi-tenant, ISO/IEC 19770-1 aligned, 31 modules, 9 roles, 86% API test coverage (Fastify, PostgreSQL, Next.js).",
      "Creator-affiliate platform: TikTok & Instagram APIs, pay-per-view commissions, 39 pages, 102 backend test files (Fastify, Prisma, Next.js).",
      "Certification & license portals: auto-issued PDF certificates, encrypted license registry, 222 automated tests (Fastify, Prisma, Next.js).",
      "Coffee roaster store (own project): storefront and roasting log, 47 tests from unit to end-to-end (Next.js, Prisma, GSAP).",
    ],
    education: {
      school: "Universitas Brawijaya, Faculty of Vocational Studies",
      degree: "D3 (A.Md.) Information Technology",
      period: "Aug 2022 – Jul 2025",
      bullets: [
        "GPA 3.58 / 4.00",
        "Built a full-stack e-commerce app (Laravel) with stock management and automated sales reports.",
        "Designed a satisfaction-survey app with interactive data visualisation for feedback analysis.",
      ],
    } as Education,
    interpersonal: "Interpersonal: Communication, Time management, Project management, Teamwork, Problem solving, Adaptability",
    languages: "Languages: Indonesian (native), English (intermediate)",
    organisation: [
      {
        title: "Coordinating Minister of Youth", org: "Student Executive Board (BEM)", period: "Jan 2024 – Dec 2024",
        bullets: [
          "Coordinated with student affairs, lecturers and the dean's office on the board's activities.",
          "Set the strategic direction and reviewed each ministry's performance regularly.",
        ],
      },
      {
        title: "Staff, Student Resource Development (PSDM)", org: "Student Executive Board (BEM)", period: "Mar 2023 – Dec 2023",
        bullets: [
          "Created programmes for students to build skills in business, IT and design.",
          "Ran 4+ programmes in learning, entrepreneurship and leadership.",
        ],
      },
    ] as Role[],
  },
  id: {
    titles: ["Profil", "Pendidikan", "Pengalaman kerja", "Proyek pilihan", "Sertifikasi", "Pengalaman organisasi", "Keahlian"],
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
        title: "Fasilitator & Moderator (freelance)", org: "Kemendikbudristek, acara Beasiswa Unggulan", period: "Sep 2025",
        bullets: ["Memfasilitasi reviewer dan peserta beasiswa.", "Menjadi moderator sesi diskusi dan tanya jawab."],
      },
      {
        title: "Frontend Developer Intern", org: "Diskominfo Kabupaten Malang", period: "Sep 2024 – Feb 2025",
        bullets: [
          "Membangun antarmuka web sistem Single Sign-On, dari prototipe sampai integrasi dengan backend.",
          "Merancang prototipe dan mockup sebelum implementasi.",
        ],
      },
    ] as Role[],
    projects: [
      "SaaS manajemen aset IT: multi-tenant, mengacu ke ISO/IEC 19770-1, 31 modul, 9 role, coverage test API 86% (Fastify, PostgreSQL, Next.js).",
      "Platform afiliasi kreator: API TikTok & Instagram, komisi per view, 39 halaman, 102 file test backend (Fastify, Prisma, Next.js).",
      "Portal sertifikasi & lisensi: sertifikat PDF otomatis, registry lisensi terenkripsi, 222 test otomatis (Fastify, Prisma, Next.js).",
      "Toko coffee roaster (proyek pribadi): toko online dan catatan roasting, 47 test dari unit sampai end-to-end (Next.js, Prisma, GSAP).",
    ],
    education: {
      school: "Universitas Brawijaya, Fakultas Vokasi",
      degree: "D3 (A.Md.) Teknologi Informasi",
      period: "Agu 2022 – Jul 2025",
      bullets: [
        "IPK 3,58 / 4,00",
        "Membangun aplikasi e-commerce full-stack (Laravel) dengan manajemen stok dan laporan penjualan otomatis.",
        "Merancang aplikasi survei kepuasan dengan visualisasi data interaktif untuk analisis umpan balik.",
      ],
    } as Education,
    interpersonal: "Interpersonal: Komunikasi, Manajemen waktu, Manajemen proyek, Kerja tim, Problem solving, Adaptif",
    languages: "Bahasa: Indonesia (native), Inggris (menengah)",
    organisation: [
      {
        title: "Menteri Koordinator Kepemudaan", org: "Badan Eksekutif Mahasiswa (BEM)", period: "Jan 2024 – Des 2024",
        bullets: [
          "Berkoordinasi dengan bidang kemahasiswaan, dosen, dan dekanat dalam kegiatan organisasi.",
          "Menetapkan arah strategis dan mengevaluasi kinerja tiap kementerian secara berkala.",
        ],
      },
      {
        title: "Staf Ahli Pengembangan Sumber Daya Mahasiswa (PSDM)", org: "Badan Eksekutif Mahasiswa (BEM)", period: "Mar 2023 – Des 2023",
        bullets: [
          "Membuat program kerja untuk mengembangkan skill mahasiswa di bidang bisnis, IT, dan desain.",
          "Melaksanakan 4+ program kerja di bidang keilmuan, kewirausahaan, dan kepemimpinan.",
        ],
      },
    ] as Role[],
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
    skills: [...d.toolbox.groups.map((g) => `${g.name}: ${g.items.join(", ")}`), c.interpersonal, c.languages],
    certifications: d.credentials.certs.map((x) => `${x.name} · ${x.issuer} · ${x.date}${x.id ? ` · ID ${x.id}` : ""}`),
    education: c.education,
    organisation: c.organisation,
  };
}

export function cvSections(lang: Lang): string[] {
  return cv(lang).titles;
}
