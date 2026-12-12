// =============================================================================
// TRANSLATED CONTENT — English (default) and Indonesian.
// Honesty rules (spec §3) are enforced by tests/content.test.ts.
// `{total}` in hero copy is replaced with the derived commit total.
// =============================================================================

import type { LaneSlug, MilestoneKey } from "@/lib/history";

export type Lang = "en" | "id";

export type LaneCopy = {
  title: string;
  branch: string;
  status: string;
  one: string;
  facts: [string, string][];
  stack: string;
  detail: { context: string; did: string[]; result: string[]; next: string };
};

export type Dict = {
  meta: { title: string; description: string };
  top: { cmd: string; cv: string; lang: string };
  hero: {
    eyebrow: string;
    lines: [string, string, string];
    lede: string;
    stats: { commits: string; branches: string; months: string };
  };
  about: { heading: string; paragraphs: string[] };
  story: { heading: string; milestones: Record<MilestoneKey, string>; diskominfoDid: string; gapNote: string; opsNote: string };
  lanes: Record<LaneSlug, LaneCopy>;
  toolbox: { heading: string; groups: { name: string; items: string[] }[] };
  credentials: {
    heading: string;
    certsHeading: string;
    educationHeading: string;
    certs: { name: string; issuer: string; date: string; id?: string }[];
    education: string[];
  };
  contact: { heading: string; body: string; copy: string; copied: string; production: string; note: string };
  work: { back: string; context: string; did: string; result: string; next: string; stack: string; read: string; commits: string; ops: string };
};

const toolboxGroups = [
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Three.js", "Technical SEO"] },
  { name: "Backend", items: ["Node.js (Fastify)", "Laravel", "Prisma", "REST", "OAuth (TikTok & Instagram APIs)"] },
  { name: "Data", items: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ", "MinIO/S3"] },
  { name: "DevOps", items: ["Docker", "GitHub Actions", "Linux (Ubuntu)", "Nginx", "Grafana", "Loki"] },
  { name: "Testing", items: ["Vitest", "Playwright", "SonarQube"] },
  { name: "AI", items: ["Claude Code", "LLM integration"] },
];

export const dict: Record<Lang, Dict> = {
  // ---------------------------------------------------------------------------
  // English (default)
  // ---------------------------------------------------------------------------
  en: {
    meta: {
      title: "Muhamad Ramdhani · Full-Stack Developer",
      description:
        "Full-stack developer who builds web platforms and runs them in production. Next.js, Node.js (Fastify), Laravel. Twelve months of real git history, drawn as a graph.",
    },
    top: { cmd: "$ git log --graph --all", cv: "CV", lang: "Bahasa Indonesia" },
    hero: {
      eyebrow: "full-stack developer · Bogor, Indonesia",
      lines: ["{total} commits.", "Every line", "is real."],
      lede:
        "I build web platforms and run them in production. The shape on the right is my last twelve months of work, drawn from the git history of every project.",
      stats: { commits: "commits", branches: "branches", months: "months" },
    },
    about: {
      heading: "About",
      paragraphs: [
        "I'm a full-stack developer at PT Viriya Teknologi Data. I build web platforms end to end: the interface people use, the APIs and data behind it, the deployment, and the monitoring that tells me when something breaks.",
        "In the last twelve months that meant a multi-tenant SaaS taken to production in four months, a creator platform wired into TikTok and Instagram, features for a government ministry's platform, and keeping a bank's payment middleware running.",
        "I work with Claude Code in a spec-driven workflow with TDD and code review, so speed doesn't cost quality. If you're building something similar, get in touch.",
      ],
    },
    story: {
      heading: "Twelve months, commit by commit",
      milestones: {
        diskominfo: "Frontend Developer Intern · Diskominfo Kabupaten Malang · Sep 2024 – Feb 2025",
        joined: "Joined PT Viriya Teknologi Data as a full-stack intern",
        promoted: "Intern → Full-Stack Developer",
        hackerrank: "HackerRank Software Engineer certification",
      },
      diskominfoDid: "Built the web interface of a Single Sign-On system, from prototype to backend integration.",
      gapNote: "Time compressed · Feb 2025 – Dec 2025: finished my diploma",
      opsNote: "Dashed line: this work lived on servers, not in a repository.",
    },
    lanes: {
      ticketing: {
        title: "Client ticketing & knowledge base",
        branch: "feat/client-ticketing",
        status: "In use · Phase 2",
        one: "Built the first version as an intern. A year later the client still runs on it, and I'm leading Phase 2.",
        facts: [["Phase 1", "Dec 2025, as an intern"], ["Phase 2", "From Dec 2026, leading"], ["Quality", "CI, SonarQube, automated tests"]],
        stack: "Laravel · Next.js · GitHub Actions · SonarQube",
        detail: {
          context:
            "A support portal where staff at client companies report problems, track their tickets and search a knowledge base before asking for help.",
          did: [
            "Built the Laravel API and the Next.js client: tickets, assignment, internal notes, contract reminders and PDF export.",
            "Added a knowledge base that suggests articles while a ticket is being written.",
            "Set up CI, deployment and SonarQube analysis, and grew the automated test suite.",
            "Now leading Phase 2, rolled out in waves.",
          ],
          result: [
            "Phase 1 shipped while I was an intern and is still in daily use a year later.",
            "About 75 API routes, 16 data models and 36 pages, all maintained by me.",
          ],
          next: "Finish Phase 2 and measure how often the knowledge base answers a question before a ticket is opened.",
        },
      },
      "asset-saas": {
        title: "IT asset management SaaS",
        branch: "feat/asset-saas",
        status: "Production",
        one: "A multi-tenant platform aligned with ISO/IEC 19770-1, taken from an empty repository to production in four months.",
        facts: [["Time", "4 months to production"], ["Scope", "31 modules · 9 roles"], ["Tests", "86% API · 84% web coverage"]],
        stack: "Fastify · PostgreSQL · Next.js · Playwright · SonarQube",
        detail: {
          context:
            "Companies need to know which hardware, software licences and contracts they own, who holds them and whether they are compliant. This platform tracks that for several companies on one installation, with each company's data kept separate.",
          did: [
            "Designed and built it as the primary developer: 31 backend modules and the Next.js front end.",
            "Implemented role-based access with nine roles and tenant-isolated data.",
            "Modelled asset lifecycle, software entitlements, contracts, approvals and internal audits on ISO/IEC 19770-1.",
            "Added scheduled email reminders for contracts and overdue items.",
            "Raised automated test coverage to 86% (API) and 84% (web) with unit and Playwright end-to-end tests, gated by SonarQube.",
          ],
          result: [
            "From the first commit to production in about four months, while I was an intern.",
            "Runs in production as the company's internal asset platform.",
          ],
          next: "Onboard the first external tenant and add usage-based reporting.",
        },
      },
      "company-sites": {
        title: "Company profile websites",
        branch: "feat/company-sites",
        status: "Live",
        one: "Redesigned a data & software consultancy's site around a scroll-driven 3D scene, and built pages for a technology company on a headless CMS.",
        facts: [["Motion", "WebGL scene, GSAP, Lenis"], ["SEO", "Audit, metadata, sitemaps"], ["Security", "Headers and enforced CSP"]],
        stack: "Next.js · Three.js · GSAP · Headless CMS · SEO",
        detail: {
          context:
            "Two company websites: one for a data and software consultancy, one for a technology company. Both needed to look current, load fast and be found on search.",
          did: [
            "Redesigned the consultancy's site around a scroll-driven WebGL scene with GSAP and Lenis motion, with automated tests for its components.",
            "Ran an on-page SEO audit and fixed what it found: English metadata, product pages, generated social cards and sitemaps.",
            "Built project and event pages for the technology company, rendered from a headless CMS with webhook revalidation.",
            "Fixed thin-content findings from a crawler audit and added security headers with an enforced Content-Security-Policy.",
            "Set up automated deployments with GitHub Actions.",
          ],
          result: ["Both sites are live.", "The consultancy site moved from a template look to a custom 3D experience."],
          next: "Add performance budgets to CI so motion never costs load time.",
        },
      },
      "creator-affiliate": {
        title: "Creator-affiliate platform",
        branch: "feat/creator-affiliate",
        status: "Pre-launch",
        one: "Brands fund campaigns, creators post clips and get paid per view. Built end to end; TikTok and Instagram run in sandbox ahead of launch.",
        facts: [["Integrations", "TikTok & Instagram APIs"], ["Commissions", "Automated pay-per-view commissions"], ["Scale", "39 pages · 32 data models"]],
        stack: "Fastify · Prisma · PostgreSQL · Next.js · Docker",
        detail: {
          context:
            "A platform where brands pay for reach: they fund a campaign, creators publish clips, and each creator earns from the views their clips get. It serves admins, brands, clippers and paid influencers.",
          did: [
            "Built the backend (25 modules, about 130 REST endpoints, 32 data models) and the Next.js front end (39 pages).",
            "Integrated TikTok Login Kit and the Content Posting API, plus Instagram Login and Reels publishing, with token refresh.",
            "Built nightly jobs that sync view counts and settle pay-per-view commissions.",
            "Added fraud checks that flag duplicate accounts and re-uploaded videos with perceptual image hashing.",
            "Dockerised both apps and wrote 102 backend test files.",
          ],
          result: [
            "Deployed and tested end to end; launch waits on TikTok and Meta app review. I wrote nearly all of the code across 125 merged pull requests.",
            "Also packaged for a partner company's own deployment.",
          ],
          next: "Finish automated bank payouts and add a self-serve top-up flow.",
        },
      },
      "public-service": {
        title: "Ministry public-service platform",
        branch: "feat/public-service",
        status: "Delivered",
        one: "Core features on a microservices platform built for a government ministry's public consultations.",
        facts: [["Reach", "Features in 8 of 10 apps"], ["Type", "Event-driven microservices"], ["Role", "Second-largest contributor"]],
        stack: "Fastify · Next.js · RabbitMQ · Prisma",
        detail: {
          context:
            "A rebuild of a government ministry's public consultation service as microservices: citizens raise questions through a chat, and staff handle them in a back office.",
          did: [
            "Delivered features across 8 of the platform's 10 apps, both services and front ends.",
            "Built back-office modules end to end (API, gateway route and UI): meeting scheduling, letter drafting with PDF output, satisfaction surveys and per-division service levels.",
            "Added staff dashboards for ticket priority and response performance.",
            "Wrote 124 of the project's 299 test files.",
          ],
          result: [
            "566 commits in three months as the second-largest contributor on the team.",
            "Features shipped in both the citizen-facing and the staff-facing apps.",
          ],
          next: "Load-test the event pipeline ahead of nationwide traffic.",
        },
      },
      certification: {
        title: "Certification & license portals",
        branch: "feat/certification",
        status: "Live",
        one: "An online exam platform that issues PDF certificates, and a public portal to verify licenses.",
        facts: [["Tests", "222 automated tests"], ["Pipeline", "CI and Docker builds"], ["Security", "Patched critical framework advisories"]],
        stack: "Fastify · Prisma · Next.js · GitHub Actions",
        detail: {
          context:
            "Candidates take a timed exam on the company's products and receive a certificate; anyone can verify a certificate or a software license online.",
          did: [
            "Built the exam platform end to end: question bank, scheduling, timed exams, auto-issued PDF certificates and reports.",
            "Built the license verification portal with an encrypted registry and a hardened admin console (login lockout, audit log, backups).",
            "Set up CI that runs the tests against PostgreSQL, plus Docker builds and automated deployment.",
            "Patched critical Next.js security advisories and added idle-session logout and a safe password reset.",
          ],
          result: ["Both portals are live.", "137 and 85 automated tests across the two portals."],
          next: "Add proctoring signals to the exam flow.",
        },
      },
      "payment-middleware": {
        title: "Bank payment middleware (ops)",
        branch: "ops/payment-middleware",
        status: "Production",
        one: "Ran the upgrade and server migration of a national bank's payment middleware up to production, then built its alerting.",
        facts: [["Incident", "Traced a nightly outage to its source"], ["Alerting", "Probe → Loki → Grafana email"], ["Environment", "Air-gapped servers"]],
        stack: "Docker · Linux · Grafana · Loki",
        detail: {
          context:
            "The middleware connects a national bank to Indonesia's real-time payment system. I didn't write it; my job was to upgrade it, move it to new servers and keep it observable.",
          did: [
            "Upgraded the containerised services and migrated them to new servers, up to production, using offline image transfer because the servers have no internet access.",
            "Prepared the new servers (Docker, Redis, configuration, certificate transfer) while coordinating with the bank's network, security-module and database teams.",
            "Root-caused a recurring nightly outage through log analysis across several servers: a 60-second network drop at 23:59 plus a 25-minute clock drift on the security module.",
            "Built production alerting after an incident: a once-a-minute probe feeding Loki and a Grafana email alert.",
            "Wrote step-by-step runbooks for the migration.",
          ],
          result: [
            "Upgrade and migration completed up to production.",
            "The bank's team now gets an email within minutes when the core-banking link drops.",
          ],
          next: "Make the nightly-outage fix permanent with the network team.",
        },
      },
      "coffee-store": {
        title: "Coffee roaster store",
        branch: "side/coffee-store",
        status: "Own project",
        one: "A storefront and roasting log for a fictional coffee brand, built end to end on my own time.",
        facts: [["Tests", "47 from unit to end-to-end"], ["Privacy", "Customer data masked on the server"], ["Motion", "GSAP scroll scenes"]],
        stack: "Next.js · Prisma · PostgreSQL · Tailwind CSS · GSAP",
        detail: {
          context:
            "A portfolio piece with no client: an online store for a fictional coffee roaster, plus the owner's tools for orders, roast batches and stock.",
          did: [
            "Built the storefront and the owner's admin with Next.js server actions and Prisma on Postgres.",
            "Added roast-batch logging with the calculations roasters use (weight loss, development time).",
            "Masked customer emails and addresses on the server and rate-limited checkout.",
            "Wrote 47 tests across unit, component, integration and end-to-end levels.",
          ],
          result: ["Everything in it is mine, so it's the one project I can show in full.", "A public demo with a daily reset is next."],
          next: "Deploy the public demo and add screenshots here.",
        },
      },
    },
    toolbox: { heading: "Toolbox", groups: toolboxGroups },
    credentials: {
      heading: "Credentials",
      certsHeading: "Certifications",
      educationHeading: "Education",
      certs: [
        { name: "Software Engineer Certification", issuer: "HackerRank", date: "Nov 2026", id: "BCC66E825044" },
        { name: "JavaScript (Basic)", issuer: "HackerRank", date: "Dec 2026", id: "A882C0B560C7" },
        { name: "Junior Web Developer", issuer: "BNSP (Indonesian Professional Certification Authority)", date: "2025" },
        { name: "Generative AI for Software Development", issuer: "IBM SkillsBuild", date: "2025" },
      ],
      education: [
        "D3 (A.Md.) Information Technology",
        "Universitas Brawijaya, Faculty of Vocational Studies",
        "2022 – 2025 · GPA 3.58 / 4.00",
      ],
    },
    contact: {
      heading: "Next branch: yours.",
      body: "Building something like this? Get in touch.",
      copy: "Copy email",
      copied: "Copied",
      production: "4 systems I build or run in production",
      note: "Graph drawn from 11 repositories; dots ≈ 12 commits. Client and product names are left out on purpose.",
    },
    work: {
      back: "← All work",
      context: "Context",
      did: "What I did",
      result: "Result",
      next: "What I'd do next",
      stack: "Stack",
      read: "Read the case study →",
      commits: "commits",
      ops: "operations · no repository",
    },
  },

  // ---------------------------------------------------------------------------
  // Bahasa Indonesia
  // ---------------------------------------------------------------------------
  id: {
    meta: {
      title: "Muhamad Ramdhani · Full-Stack Developer",
      description:
        "Full-stack developer yang membangun platform web dan menjalankannya di production. Next.js, Node.js (Fastify), Laravel. Dua belas bulan riwayat git asli, digambar sebagai grafik.",
    },
    top: { cmd: "$ git log --graph --all", cv: "CV", lang: "English" },
    hero: {
      eyebrow: "full-stack developer · Bogor, Indonesia",
      lines: ["{total} commit.", "Setiap garis", "itu nyata."],
      lede:
        "Saya membangun platform web dan menjalankannya di production. Bentuk di samping adalah dua belas bulan kerja saya, digambar dari riwayat git setiap proyek.",
      stats: { commits: "commit", branches: "branch", months: "bulan" },
    },
    about: {
      heading: "Tentang",
      paragraphs: [
        "Saya full-stack developer di PT Viriya Teknologi Data. Saya membangun platform web dari ujung ke ujung: tampilan yang dipakai orang, API dan data di baliknya, deployment, sampai monitoring yang memberi tahu saya saat ada yang rusak.",
        "Dalam dua belas bulan terakhir, itu berarti SaaS multi-tenant yang sampai production dalam empat bulan, platform kreator yang terhubung ke TikTok dan Instagram, fitur untuk platform sebuah kementerian, dan menjaga middleware pembayaran sebuah bank tetap berjalan.",
        "Saya bekerja dengan Claude Code dalam alur kerja berbasis spec dengan TDD dan code review, jadi kecepatan tidak mengorbankan kualitas. Kalau Anda sedang membangun sesuatu yang serupa, silakan hubungi saya.",
      ],
    },
    story: {
      heading: "Dua belas bulan, commit demi commit",
      milestones: {
        diskominfo: "Frontend Developer Intern · Diskominfo Kabupaten Malang · Sep 2024 – Feb 2025",
        joined: "Bergabung dengan PT Viriya Teknologi Data sebagai full-stack intern",
        promoted: "Intern → Full-Stack Developer",
        hackerrank: "Sertifikasi HackerRank Software Engineer",
      },
      diskominfoDid: "Membangun antarmuka web sistem Single Sign-On, dari prototipe sampai integrasi dengan backend.",
      gapNote: "Waktu dipadatkan · Feb 2025 – Des 2025: menyelesaikan diploma",
      opsNote: "Garis putus-putus: pekerjaan ini ada di server, bukan di repository.",
    },
    lanes: {
      ticketing: {
        title: "Ticketing & knowledge base klien",
        branch: "feat/client-ticketing",
        status: "Dipakai · Fase 2",
        one: "Versi pertamanya saya bangun saat magang. Setahun kemudian klien masih memakainya, dan sekarang saya memimpin Fase 2.",
        facts: [["Fase 1", "Des 2025, saat magang"], ["Fase 2", "Sejak Des 2026, memimpin"], ["Kualitas", "CI, SonarQube, test otomatis"]],
        stack: "Laravel · Next.js · GitHub Actions · SonarQube",
        detail: {
          context:
            "Portal dukungan tempat staf perusahaan klien melaporkan masalah, memantau tiket, dan mencari jawaban di knowledge base sebelum meminta bantuan.",
          did: [
            "Membangun API Laravel dan client Next.js: tiket, penugasan, catatan internal, pengingat kontrak, dan export PDF.",
            "Menambahkan knowledge base yang menyarankan artikel saat tiket sedang ditulis.",
            "Menyiapkan CI, deployment, dan analisis SonarQube, serta menambah test otomatis.",
            "Sekarang memimpin Fase 2, yang dirilis bertahap.",
          ],
          result: [
            "Fase 1 rilis saat saya masih magang dan masih dipakai setiap hari setahun kemudian.",
            "Sekitar 75 route API, 16 model data, dan 36 halaman, semuanya saya rawat.",
          ],
          next: "Menyelesaikan Fase 2 dan mengukur seberapa sering knowledge base menjawab pertanyaan sebelum tiket dibuat.",
        },
      },
      "asset-saas": {
        title: "SaaS manajemen aset IT",
        branch: "feat/asset-saas",
        status: "Production",
        one: "Platform multi-tenant yang mengacu ke ISO/IEC 19770-1, dari repository kosong sampai production dalam empat bulan.",
        facts: [["Waktu", "4 bulan sampai production"], ["Cakupan", "31 modul · 9 role"], ["Test", "Coverage 86% API · 84% web"]],
        stack: "Fastify · PostgreSQL · Next.js · Playwright · SonarQube",
        detail: {
          context:
            "Perusahaan perlu tahu perangkat, lisensi software, dan kontrak apa yang mereka miliki, siapa yang memegangnya, dan apakah semuanya patuh aturan. Platform ini mencatat itu untuk beberapa perusahaan dalam satu instalasi, dengan data tiap perusahaan terpisah.",
          did: [
            "Merancang dan membangunnya sebagai developer utama: 31 modul backend dan front end Next.js.",
            "Menerapkan akses berbasis role dengan sembilan role dan data yang terisolasi per tenant.",
            "Memodelkan siklus hidup aset, hak lisensi software, kontrak, persetujuan, dan audit internal sesuai ISO/IEC 19770-1.",
            "Menambahkan pengingat email terjadwal untuk kontrak dan item yang lewat tenggat.",
            "Menaikkan coverage test otomatis ke 86% (API) dan 84% (web) dengan unit test dan test end-to-end Playwright, dijaga SonarQube.",
          ],
          result: [
            "Dari commit pertama sampai production dalam sekitar empat bulan, saat saya masih magang.",
            "Berjalan di production sebagai platform aset internal perusahaan.",
          ],
          next: "Menerima tenant eksternal pertama dan menambahkan laporan berbasis pemakaian.",
        },
      },
      "company-sites": {
        title: "Website company profile",
        branch: "feat/company-sites",
        status: "Live",
        one: "Redesign situs konsultan data & software dengan scene 3D yang digerakkan scroll, dan membangun halaman untuk perusahaan teknologi di atas headless CMS.",
        facts: [["Motion", "Scene WebGL, GSAP, Lenis"], ["SEO", "Audit, metadata, sitemap"], ["Keamanan", "Header dan CSP yang ditegakkan"]],
        stack: "Next.js · Three.js · GSAP · Headless CMS · SEO",
        detail: {
          context:
            "Dua website perusahaan: satu untuk konsultan data dan software, satu untuk perusahaan teknologi. Keduanya perlu terlihat modern, cepat dibuka, dan mudah ditemukan di mesin pencari.",
          did: [
            "Redesign situs konsultan dengan scene WebGL yang digerakkan scroll, animasi GSAP dan Lenis, plus test otomatis untuk komponennya.",
            "Menjalankan audit SEO on-page dan memperbaiki temuannya: metadata bahasa Inggris, halaman produk, kartu media sosial otomatis, dan sitemap.",
            "Membangun halaman proyek dan event untuk perusahaan teknologi, dirender dari headless CMS dengan revalidasi lewat webhook.",
            "Memperbaiki temuan konten tipis dari audit crawler dan menambahkan security header dengan Content-Security-Policy yang ditegakkan.",
            "Menyiapkan deployment otomatis dengan GitHub Actions.",
          ],
          result: ["Kedua situs sudah live.", "Situs konsultan berubah dari tampilan template menjadi pengalaman 3D yang khas."],
          next: "Menambahkan batas performa di CI supaya animasi tidak pernah memperlambat loading.",
        },
      },
      "creator-affiliate": {
        title: "Platform afiliasi kreator",
        branch: "feat/creator-affiliate",
        status: "Pra-rilis",
        one: "Brand mendanai kampanye, kreator memposting klip dan dibayar per view. Dibangun dari ujung ke ujung; TikTok dan Instagram berjalan di sandbox menjelang rilis.",
        facts: [["Integrasi", "API TikTok & Instagram"], ["Komisi", "Komisi per view otomatis"], ["Skala", "39 halaman · 32 model data"]],
        stack: "Fastify · Prisma · PostgreSQL · Next.js · Docker",
        detail: {
          context:
            "Platform tempat brand membayar jangkauan: mereka mendanai kampanye, kreator menerbitkan klip, dan setiap kreator mendapat penghasilan dari jumlah view klipnya. Penggunanya admin, brand, clipper, dan influencer berbayar.",
          did: [
            "Membangun backend (25 modul, sekitar 130 endpoint REST, 32 model data) dan front end Next.js (39 halaman).",
            "Mengintegrasikan TikTok Login Kit dan Content Posting API, plus Instagram Login dan publikasi Reels, lengkap dengan refresh token.",
            "Membangun job malam yang menyinkronkan jumlah view dan menghitung komisi per view.",
            "Menambahkan pemeriksaan kecurangan yang menandai akun ganda dan video yang diunggah ulang dengan perceptual image hashing.",
            "Membungkus kedua aplikasi dengan Docker dan menulis 102 file test backend.",
          ],
          result: [
            "Sudah di-deploy dan dites dari ujung ke ujung; rilis menunggu review aplikasi dari TikTok dan Meta. Hampir seluruh kodenya saya tulis lewat 125 pull request yang di-merge.",
            "Juga dipaketkan untuk deployment milik perusahaan partner.",
          ],
          next: "Menyelesaikan pembayaran otomatis ke bank dan menambahkan alur top-up mandiri.",
        },
      },
      "public-service": {
        title: "Platform layanan publik kementerian",
        branch: "feat/public-service",
        status: "Diserahkan",
        one: "Fitur inti pada platform microservices yang dibangun untuk layanan konsultasi publik sebuah kementerian.",
        facts: [["Jangkauan", "Fitur di 8 dari 10 aplikasi"], ["Jenis", "Microservices berbasis event"], ["Peran", "Kontributor terbesar kedua"]],
        stack: "Fastify · Next.js · RabbitMQ · Prisma",
        detail: {
          context:
            "Pembangunan ulang layanan konsultasi publik sebuah kementerian menjadi microservices: warga mengajukan pertanyaan lewat chat, dan staf menanganinya di back office.",
          did: [
            "Mengerjakan fitur di 8 dari 10 aplikasi platform, baik service maupun front end.",
            "Membangun modul back office dari ujung ke ujung (API, route gateway, dan UI): penjadwalan rapat, penyusunan surat dengan output PDF, survei kepuasan, dan tingkat layanan per divisi.",
            "Menambahkan dashboard staf untuk prioritas tiket dan kinerja respons.",
            "Menulis 124 dari 299 file test proyek.",
          ],
          result: [
            "566 commit dalam tiga bulan sebagai kontributor terbesar kedua di tim.",
            "Fitur dirilis di aplikasi untuk warga maupun aplikasi untuk staf.",
          ],
          next: "Menguji beban pipeline event sebelum menerima trafik nasional.",
        },
      },
      certification: {
        title: "Portal sertifikasi & lisensi",
        branch: "feat/certification",
        status: "Live",
        one: "Platform ujian online yang menerbitkan sertifikat PDF, dan portal publik untuk memverifikasi lisensi.",
        facts: [["Test", "222 test otomatis"], ["Pipeline", "CI dan build Docker"], ["Keamanan", "Menambal celah kritis framework"]],
        stack: "Fastify · Prisma · Next.js · GitHub Actions",
        detail: {
          context:
            "Peserta mengikuti ujian berwaktu tentang produk perusahaan dan menerima sertifikat; siapa pun bisa memverifikasi sertifikat atau lisensi software secara online.",
          did: [
            "Membangun platform ujian dari ujung ke ujung: bank soal, penjadwalan, ujian berwaktu, sertifikat PDF otomatis, dan laporan.",
            "Membangun portal verifikasi lisensi dengan registry terenkripsi dan konsol admin yang diperkuat (penguncian login, log audit, backup).",
            "Menyiapkan CI yang menjalankan test terhadap PostgreSQL, plus build Docker dan deployment otomatis.",
            "Menambal celah keamanan kritis Next.js serta menambahkan logout otomatis saat idle dan reset password yang aman.",
          ],
          result: ["Kedua portal sudah live.", "137 dan 85 test otomatis di kedua portal."],
          next: "Menambahkan sinyal pengawasan pada alur ujian.",
        },
      },
      "payment-middleware": {
        title: "Middleware pembayaran bank (ops)",
        branch: "ops/payment-middleware",
        status: "Production",
        one: "Menjalankan upgrade dan migrasi server middleware pembayaran sebuah bank nasional sampai production, lalu membangun alert-nya.",
        facts: [["Insiden", "Menemukan sumber gangguan tiap malam"], ["Alerting", "Probe → Loki → email Grafana"], ["Lingkungan", "Server air-gapped"]],
        stack: "Docker · Linux · Grafana · Loki",
        detail: {
          context:
            "Middleware ini menghubungkan sebuah bank nasional ke sistem pembayaran real-time Indonesia. Bukan saya yang menulisnya; tugas saya meng-upgrade, memindahkannya ke server baru, dan menjaganya tetap terpantau.",
          did: [
            "Meng-upgrade service dalam container dan memigrasikannya ke server baru sampai production, dengan transfer image offline karena server tidak punya akses internet.",
            "Menyiapkan server baru (Docker, Redis, konfigurasi, transfer sertifikat) sambil berkoordinasi dengan tim jaringan, modul keamanan, dan database bank.",
            "Menemukan akar gangguan yang berulang tiap malam lewat analisis log lintas server: jaringan putus 60 detik pukul 23:59 ditambah selisih jam 25 menit di modul keamanan.",
            "Membangun alert production setelah sebuah insiden: probe tiap menit yang masuk ke Loki dan alert email Grafana.",
            "Menulis runbook langkah demi langkah untuk migrasinya.",
          ],
          result: [
            "Upgrade dan migrasi selesai sampai production.",
            "Tim bank kini menerima email dalam hitungan menit saat koneksi ke core banking terputus.",
          ],
          next: "Bersama tim jaringan, menjadikan perbaikan gangguan malam itu permanen.",
        },
      },
      "coffee-store": {
        title: "Toko coffee roaster",
        branch: "side/coffee-store",
        status: "Proyek pribadi",
        one: "Toko online dan catatan roasting untuk brand kopi fiktif, saya bangun dari ujung ke ujung di waktu luang.",
        facts: [["Test", "47 dari unit sampai end-to-end"], ["Privasi", "Data pelanggan disamarkan di server"], ["Motion", "Scene scroll GSAP"]],
        stack: "Next.js · Prisma · PostgreSQL · Tailwind CSS · GSAP",
        detail: {
          context:
            "Karya portfolio tanpa klien: toko online untuk coffee roaster fiktif, plus alat pemilik untuk pesanan, batch roasting, dan stok.",
          did: [
            "Membangun toko dan admin pemilik dengan server action Next.js dan Prisma di Postgres.",
            "Menambahkan pencatatan batch roasting dengan perhitungan yang dipakai roaster (susut berat, development time).",
            "Menyamarkan email dan alamat pelanggan di server serta membatasi laju checkout.",
            "Menulis 47 test di level unit, komponen, integrasi, dan end-to-end.",
          ],
          result: ["Semua isinya milik saya, jadi ini satu-satunya proyek yang bisa saya tampilkan penuh.", "Demo publik dengan reset harian akan menyusul."],
          next: "Men-deploy demo publik dan menambahkan screenshot di sini.",
        },
      },
    },
    toolbox: { heading: "Perangkat", groups: toolboxGroups },
    credentials: {
      heading: "Kredensial",
      certsHeading: "Sertifikasi",
      educationHeading: "Pendidikan",
      certs: [
        { name: "Software Engineer Certification", issuer: "HackerRank", date: "Nov 2026", id: "BCC66E825044" },
        { name: "JavaScript (Basic)", issuer: "HackerRank", date: "Dec 2026", id: "A882C0B560C7" },
        { name: "Junior Web Developer", issuer: "BNSP (Badan Nasional Sertifikasi Profesi)", date: "2025" },
        { name: "Generative AI for Software Development", issuer: "IBM SkillsBuild", date: "2025" },
      ],
      education: [
        "D3 (A.Md.) Teknologi Informasi",
        "Universitas Brawijaya, Fakultas Vokasi",
        "2022 – 2025 · IPK 3,58 / 4,00",
      ],
    },
    contact: {
      heading: "Branch berikutnya: milik Anda.",
      body: "Sedang membangun sesuatu seperti ini? Silakan hubungi saya.",
      copy: "Salin email",
      copied: "Tersalin",
      production: "4 sistem yang saya bangun atau jalankan di production",
      note: "Grafik dari 11 repository; titik ≈ 12 commit. Nama klien dan produk sengaja tidak ditampilkan.",
    },
    work: {
      back: "← Semua proyek",
      context: "Konteks",
      did: "Yang saya kerjakan",
      result: "Hasil",
      next: "Langkah berikutnya",
      stack: "Stack",
      read: "Baca studi kasus →",
      commits: "commit",
      ops: "operasional · tanpa repository",
    },
  },
};
