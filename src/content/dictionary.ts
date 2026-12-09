export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

export const pages = ["home", "about", "projects", "contact"] as const;
export type Page = (typeof pages)[number];

export type Meta = { title: string; description: string };

export type PageHeader = { eyebrow: string; title: string; lead?: string };

export type ProjectCard = {
  title: string;
  blurb: string;
  tags: string[];
  meta: string;
};

export type ImpactMetric = {
  value: string;
  label: string;
  detail: string;
};

export type SkillGroup = { label: string; items: string[] };

export type Role = {
  title: string;
  company: string;
  period: string;
  points: string[];
  current?: boolean;
};

export type ContactMethod = { label: string; value: string; href: string };

export type SiteCopy = {
  meta: Record<Page, Meta>;
  nav: { about: string; projects: string; contact: string; cta: string };
  footer: {
    heading: string;
    cta: string;
    menu: string;
    social: string;
    locationLabel: string;
    location: string;
    copyright: string;
  };
  languageLabel: string;
  home: {
    hero: {
      eyebrow: string;
      name: string;
      tagline: string;
      intro: string;
      primaryCta: string;
      secondaryCta: string;
      meta: string[];
      terminal: { title: string; lines: { command: string; output: string }[] };
    };
    impact: { eyebrow: string; items: ImpactMetric[] };
    selectedWork: { eyebrow: string; items: ProjectCard[]; allProjects: string };
  };
  about: {
    header: PageHeader;
    opening: string;
    bio: string[];
    skills: { eyebrow: string; title: string; groups: SkillGroup[] };
    experience: { eyebrow: string; title: string; roles: Role[]; educationLabel: string; education: Role };
    beyondWork: {
      eyebrow: string;
      title: string;
      quote: { arabic: string; translation: string; source: string };
      paragraphs: string[];
    };
  };
  projects: { header: PageHeader; items: ProjectCard[]; moreOnGithub: string };
  contact: {
    header: PageHeader;
    methodsLabel: string;
    methods: ContactMethod[];
    copyEmail: { copy: string; copied: string };
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      note: string;
    };
    mailSubject: string;
  };
};

const githubUrl = "https://github.com/gunsky7";
const linkedinUrl = "https://linkedin.com/in/gunawan-saleh";
const email = "gunawansaleh17@gmail.com";

const projectsEn: ProjectCard[] = [
  {
    title: "Rewriting a telco's content gateway from Node.js to Go",
    blurb:
      "A stateless backend-for-frontend and aggregation gateway with no database of its own. Every request authenticates the caller, fans out to upstream services in parallel, applies profile and eligibility rules, and returns one standard JSON envelope.",
    tags: ["Go", "Node.js", "Tencent Cloud", "Telecom"],
    meta: "100+ endpoints",
  },
  {
    title: "Multi-bank payment integrations and SNAP rollout at Flip",
    blurb:
      "Integrated six banks onto Indonesia's national SNAP standard, consolidated three bank channels (virtual account and BI Fast) into one Payout Service with isolated per-bank workers, and migrated GoPay transactions from a payment aggregator to a direct bank channel, saving IDR 2.37 billion.",
    tags: ["Go", "PHP", "SNAP", "BI Fast", "Payments"],
    meta: "Flip · 6 years",
  },
  {
    title: "Toko Mm. Baron: a shop till that works without a server or internet",
    blurb:
      "A point-of-sale app for a neighbourhood shop serving about 100 households. The whole ledger sits in SQLite on the device. I built it end to end in React Native and Expo so sales, stock, and daily totals stay local. The counter keeps working when the network drops, and the shop has no backend to pay for.",
    tags: ["React Native", "SQLite", "Expo", "Offline-first"],
    meta: "Freelance · live and in daily use",
  },
  {
    title: "gunawansaleh.my.id: static export, rebuilt on every push",
    blurb:
      "Built with Next.js, TypeScript, and Tailwind CSS as a static export, with a custom dark-only design system and EN/ID language switching. The build output is uploaded as static assets to Cloudflare Workers, DNS and TLS live in the same zone, and a push to main redeploys it. No server process to keep alive or patch.",
    tags: ["Next.js", "Static export", "Cloudflare Workers"],
    meta: "Personal · live",
  },
];

const projectsId: ProjectCard[] = [
  {
    title: "Menulis ulang content gateway telco dari Node.js ke Go",
    blurb:
      "Gateway BFF dan agregasi yang stateless, tanpa database sendiri. Tiap request diverifikasi autentikasinya, di-fan-out paralel ke service upstream, dicek aturan profil dan eligibility-nya, lalu dikembalikan dalam satu format JSON standar.",
    tags: ["Go", "Node.js", "Tencent Cloud", "Telecom"],
    meta: "100+ endpoint",
  },
  {
    title: "Integrasi multi-bank dan adopsi standar SNAP di Flip",
    blurb:
      "Mengintegrasikan enam bank ke standar nasional SNAP, menyatukan tiga kanal bank (virtual account dan BI Fast) ke satu Payout Service dengan worker terpisah per bank, serta memigrasikan transaksi GoPay dari payment aggregator ke kanal bank langsung yang menghemat IDR 2,37 miliar.",
    tags: ["Go", "PHP", "SNAP", "BI Fast", "Payments"],
    meta: "Flip · 6 tahun",
  },
  {
    title: "Toko Mm. Baron: kasir toko offline tanpa server",
    blurb:
      "Aplikasi kasir untuk toko kelontong yang melayani sekitar 100 rumah di kompleks perumahan. Semua catatan transaksi tersimpan di SQLite langsung di perangkat. Saya bangun dari awal sampai jalan dengan React Native dan Expo: penjualan, stok, dan rekap harian masuk database lokal, jadi kasir tetap jalan waktu internet mati dan toko tidak perlu bayar biaya server.",
    tags: ["React Native", "SQLite", "Expo", "Offline-first"],
    meta: "Freelance · aktif dipakai harian",
  },
  {
    title: "gunawansaleh.my.id: static export, deploy ulang tiap push",
    blurb:
      "Situs ini dibangun dengan Next.js, TypeScript, dan Tailwind CSS sebagai static export, pakai desain dark-only buatan sendiri dan dukungan bahasa EN/ID. Hasil build-nya di-upload sebagai static asset ke Cloudflare Workers, DNS dan TLS ada di zone yang sama, dan tiap push ke main otomatis deploy ulang. Tidak ada proses server yang harus dijaga tetap hidup.",
    tags: ["Next.js", "Static export", "Cloudflare Workers"],
    meta: "Personal · live",
  },
];

const en: SiteCopy = {
  meta: {
    home: {
      title: "Gunawan Saleh — Senior Backend Engineer",
      description:
        "Senior backend engineer in Bogor. Go and PHP services that move money, frontend in TypeScript and React, mobile in React Native, Java and Kotlin.",
    },
    about: {
      title: "About — Gunawan Saleh",
      description:
        "Ten years building backend systems for payments. Stack, experience and education.",
    },
    projects: {
      title: "Projects — Gunawan Saleh",
      description:
        "A telco gateway rewritten from Node.js to Go, multi-bank and SNAP integrations at Flip, an offline-first shop till, and this site.",
    },
    contact: {
      title: "Contact — Gunawan Saleh",
      description: "Email, GitHub, LinkedIn, or send a message.",
    },
  },
  nav: {
    about: "About",
    projects: "Projects",
    contact: "Contact",
    cta: "Let's talk",
  },
  footer: {
    heading: "Let's work together",
    cta: "Get in touch",
    menu: "Menu",
    social: "Social",
    locationLabel: "Location",
    location: "Bogor, Indonesia",
    copyright: "© 2026 Gunawan Saleh",
  },
  languageLabel: "Language",
  home: {
    hero: {
      eyebrow: "Senior software engineer",
      name: "Gunawan Saleh",
      tagline: "Ten years building systems, API gateways, and full-stack products.",
      intro:
        "Go and PHP for backend services; TypeScript, React, and Next.js on the web; React Native, Java, and Kotlin on mobile.",
      primaryCta: "View projects",
      secondaryCta: "Get in touch",
      meta: ["Bogor, Indonesia", "UTC+7", "Open to remote · full-time & consulting"],
      terminal: {
        title: "gunsky7@dev — zsh",
        lines: [
          { command: "now", output: "XLSmart — migrating Node.js services to Go" },
          { command: "prev", output: "Flip — 6 banks on SNAP, IDR 2.37B saved" },
          { command: "focus", output: "Distributed systems · high-throughput APIs" },
        ],
      },
    },
    impact: {
      eyebrow: "Track record",
      items: [
        {
          value: "IDR 2.37B",
          label: "Migration savings",
          detail: "~USD 146K saved over 4 months at Flip",
        },
        {
          value: "12% → 98%",
          label: "Money-in SLA lift",
          detail: "Direct bank integration at Flip",
        },
        {
          value: "100+",
          label: "Endpoints moved to Go",
          detail: "Stateless telco gateway at XLSmart",
        },
        {
          value: "6 banks",
          label: "National SNAP rollout",
          detail: "95% coverage from one codebase",
        },
      ],
    },
    selectedWork: {
      eyebrow: "Selected work",
      allProjects: "All projects →",
      items: projectsEn.slice(0, 2),
    },
  },
  about: {
    header: {
      eyebrow: "About",
      title: "Gunawan Saleh",
      lead: "Senior backend engineer in Bogor, Indonesia. Open to remote.",
    },
    opening: "Bismillāh.",
    bio: [
      "I build backend systems. Over the past ten years, mostly at Flip, I've integrated banks and payment partners into one platform: six banks onto Indonesia's national SNAP standard, a payout service consolidating three sender banks, and a partner migration that saved IDR 2.37 billion.",
      "Since September 2026 I've been at an Indonesian telco (XLSmart), rewriting a large legacy Node.js service in Go across over a hundred endpoints.",
      "I work across the full stack (Go, PHP, Node.js, Next.js, React, React Native). I care about how data moves through a system.",
    ],
    skills: {
      eyebrow: "Stack",
      title: "What I work with",
      groups: [
        { label: "Backend", items: ["Go (primary)", "PHP/Yii2", "Node.js"] },
        {
          label: "Architecture",
          items: [
            "Stateless BFF and aggregation gateways",
            "Parallel fan-out with partial failure",
            "Offline-first mobile",
          ],
        },
        { label: "Frontend", items: ["JavaScript", "TypeScript", "Next.js", "React"] },
        { label: "Mobile", items: ["Kotlin", "Java (Android)", "React Native / Expo"] },
        {
          label: "Integration",
          items: [
            "SNAP",
            "BI Fast",
            "Virtual accounts",
            "PPATK/AML data flows",
            "Partner API standardisation",
          ],
        },
        {
          label: "Data",
          items: ["PostgreSQL", "MySQL", "BigQuery", "Redis / Memorystore", "SQLite"],
        },
        {
          label: "Platform",
          items: ["GCP", "Tencent Cloud", "Docker", "Kong Gateway", "Airflow", "CI/CD"],
        },
        {
          label: "Observability",
          items: [
            "OpenTelemetry",
            "Datadog",
            "Grafana",
            "Redash",
            "Structured logging",
            "Custom metrics",
            "End-to-end transaction tracing",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      title: "Where I've worked",
      educationLabel: "Education",
      roles: [
        {
          title: "Senior Software Engineer",
          company: "XLSmart (contract via Vlink Consultant)",
          period: "September 2026 – present",
          current: true,
          points: [
            "Rewriting a large legacy telco service from Node.js to Go across over a hundred endpoints, cut over route by route. The gateway is stateless with no database of its own: it handles per-request auth, parallel fan-out to upstream services, profile and eligibility rules, and one standard response envelope (Redis, OpenTelemetry, Tencent Cloud).",
            "Starting the same migration on a second service (120 APIs).",
            "Chose a one-to-one port over opportunistic refactoring, so any regression stays attributable to a specific endpoint.",
            "Built the verification harness (Postman collection plus mock server) that QA runs as the acceptance gate.",
            "Packaged dependencies not yet available in Go as shared libraries, so the next service doesn't re-solve them.",
          ],
        },
        {
          title: "Software Engineer (Backend)",
          company: "Flip",
          period: "Jun 2020 – Apr 2026",
          points: [
            "Migrated GoPay transactions from a payment aggregator to a direct bank channel: IDR 2.37 billion (~USD 146,000) saved over four months.",
            "Took money-in SLA on a partner bank channel from 12% to 98% with a direct integration.",
            "Consolidated three bank channels (virtual accounts and BI Fast) onto one Payout Service; separated per-bank workers so one bank's retries couldn't degrade the others.",
            "Rolled out the SNAP standard across major partner banks: 95% coverage from one codebase across six partners at different stages of compliance.",
            "Migrated ~90% of the platform's Redis to GCP Memorystore and decommissioned self-managed Redis.",
            "Cut bank statement cost from ~IDR 240mn to ~180mn a month, and saved up to USD 138,000 a year on a new money-out channel.",
            "Built the observability layer (structured logging, custom metrics, balance alerts, transaction traceability) so the team caught issues before they became incidents.",
          ],
        },
        {
          title: "Freelance client work",
          company: "Own clients",
          period: "Completed",
          points: [
            "Built and still run an offline-first point-of-sale app for a neighbourhood shop; it's live and used daily. See projects.",
          ],
        },
        {
          title: "Software Engineer (Android)",
          company: "Pegipegi",
          period: "Mar 2019 – Apr 2020",
          points: [
            "Worked on app stability and user experience in Java and Kotlin for a travel booking product.",
          ],
        },
        {
          title: "Software Engineer (Fullstack)",
          company: "PT Oriana Prima Persada",
          period: "Oct 2016 – Feb 2019",
          points: [
            "Launched an Android TV product from zero.",
            "Built a PHP/JavaScript billing system that automated company invoicing.",
          ],
        },
      ],
      education: {
        title: "B.Eng Computer Engineering",
        company: "Çukurova University, Turkey",
        period: "2012–2016",
        points: [],
      },
    },
    beyondWork: {
      eyebrow: "Personal",
      title: "Beyond work",
      quote: {
        arabic: "إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ",
        translation:
          "Indeed, the best one you can hire is the strong and the trustworthy.",
        source: "Al-Qasas 28:26",
      },
      paragraphs: [
        "I'm a Muslim professional. That verse sets the standard I try to live up to at work - capable in my craft, honest, faithful to the trust, and true to my word.",
        "In practice, that also means respecting how others live, stepping out for Friday prayer, keeping weekends for family, and avoiding work whose business model depends on interest.",
      ],
    },
  },
  projects: {
    header: {
      eyebrow: "Projects",
      title: "Selected work",
      lead: "Systems I've built end to end, and one still being cut over route by route.",
    },
    moreOnGithub: "More on GitHub →",
    items: projectsEn,
  },
  contact: {
    header: {
      eyebrow: "Contact",
      title: "Let's work together",
      lead: "Senior software engineer in Bogor, Indonesia. Open to remote.",
    },
    methodsLabel: "Direct",
    methods: [
      { label: "Email", value: email, href: `mailto:${email}` },
      { label: "GitHub", value: "github.com/gunsky7", href: githubUrl },
      { label: "LinkedIn", value: "linkedin.com/in/gunawan-saleh", href: linkedinUrl },
    ],
    copyEmail: { copy: "Copy email", copied: "Copied" },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "What are you working on?",
      note: "Opens your email client with the message filled in.",
    },
    mailSubject: "Hello from gunawansaleh.my.id",
  },
};

const id: SiteCopy = {
  meta: {
    home: {
      title: "Gunawan Saleh — Senior Backend Engineer",
      description:
        "Senior backend engineer di Bogor. Membangun service Go dan PHP untuk sistem pembayaran, web dengan TypeScript dan React, serta mobile dengan React Native, Java, dan Kotlin.",
    },
    about: {
      title: "Tentang — Gunawan Saleh",
      description:
        "Sepuluh tahun membangun sistem backend pembayaran. Stack, pengalaman, dan pendidikan.",
    },
    projects: {
      title: "Proyek — Gunawan Saleh",
      description:
        "Content gateway telco dari Node.js ke Go, integrasi multi-bank dan SNAP di Flip, aplikasi kasir offline-first, dan situs ini.",
    },
    contact: {
      title: "Kontak — Gunawan Saleh",
      description: "Email, GitHub, LinkedIn, atau kirim pesan.",
    },
  },
  nav: {
    about: "Tentang",
    projects: "Proyek",
    contact: "Kontak",
    cta: "Hubungi saya",
  },
  footer: {
    heading: "Mari bekerja sama",
    cta: "Hubungi saya",
    menu: "Menu",
    social: "Sosial",
    locationLabel: "Lokasi",
    location: "Bogor, Indonesia",
    copyright: "© 2026 Gunawan Saleh"
  },
  languageLabel: "Bahasa",
  home: {
    hero: {
      eyebrow: "Senior software engineer",
      name: "Gunawan Saleh",
      tagline: "Sepuluh tahun membangun sistem, API gateway, dan produk full-stack.",
      intro:
        "Go dan PHP untuk backend, TypeScript, React, dan Next.js di web, serta React Native, Java, dan Kotlin di mobile.",
      primaryCta: "Lihat proyek",
      secondaryCta: "Hubungi saya",
      meta: ["Bogor, Indonesia", "UTC+7", "Terbuka untuk remote · full-time & konsultasi"],
      terminal: {
        title: "gunsky7@dev — zsh",
        lines: [
          { command: "now", output: "XLSmart — migrasi service Node.js ke Go" },
          { command: "prev", output: "Flip — 6 bank SNAP, hemat IDR 2,37 miliar" },
          { command: "focus", output: "Sistem terdistribusi · high-throughput API" },
        ],
      },
    },
    impact: {
      eyebrow: "Rekam jejak",
      items: [
        {
          value: "IDR 2,37M",
          label: "Hemat migrasi partner",
          detail: "~USD 146 ribu dalam 4 bulan di Flip",
        },
        {
          value: "12% → 98%",
          label: "Kenaikan SLA money-in",
          detail: "Integrasi bank langsung di Flip",
        },
        {
          value: "100+",
          label: "Endpoint dimigrasi ke Go",
          detail: "Gateway telco stateless di XLSmart",
        },
        {
          value: "6 bank",
          label: "Adopsi standar SNAP",
          detail: "Cakupan 95% dari satu codebase",
        },
      ],
    },
    selectedWork: {
      eyebrow: "Proyek pilihan",
      allProjects: "Semua proyek →",
      items: projectsId.slice(0, 2),
    },
  },
  about: {
    header: {
      eyebrow: "Tentang",
      title: "Gunawan Saleh",
      lead: "Senior software engineer di Bogor, Indonesia. Terbuka untuk kerja remote atau konsultasi pembuatan produk.",
    },
    opening: "Bismillāh.",
    bio: [
      "Sepuluh tahun terakhir saya fokus membangun sistem backend, sebagian besar di Flip. Di sana saya mengintegrasikan berbagai bank dan partner pembayaran ke dalam satu platform: enam bank ke standar nasional SNAP, satu payout service yang menyatukan tiga bank pengirim, dan migrasi partner yang menghemat IDR 2,37 miliar.",
      "Sejak September 2026 saya bekerja di XLSmart, menulis ulang service Node.js lama ke Go lebih dari seratus endpoint.",
      "Saya juga terbiasa mengerjakan full stack (Go, PHP, Node.js, Next.js, React, React Native). Saya selalu memperhatikan alur data di dalam sistem.",
    ],
    skills: {
      eyebrow: "Stack",
      title: "Yang biasa saya pakai",
      groups: [
        { label: "Backend", items: ["Go (utama)", "PHP/Yii2", "Node.js"] },
        {
          label: "Arsitektur",
          items: [
            "BFF stateless dan gateway agregasi",
            "Fan-out paralel dengan partial failure",
            "Mobile offline-first",
          ],
        },
        { label: "Frontend", items: ["JavaScript", "TypeScript", "Next.js", "React"] },
        { label: "Mobile", items: ["Kotlin", "Java (Android)", "React Native / Expo"] },
        {
          label: "Integrasi",
          items: [
            "SNAP",
            "BI Fast",
            "Virtual account",
            "Alur data PPATK/AML",
            "Standardisasi API partner",
          ],
        },
        {
          label: "Data",
          items: ["PostgreSQL", "MySQL", "BigQuery", "Redis / Memorystore", "SQLite"],
        },
        {
          label: "Platform",
          items: ["GCP", "Tencent Cloud", "Docker", "Kong Gateway", "Airflow", "CI/CD"],
        },
        {
          label: "Observability",
          items: [
            "OpenTelemetry",
            "Datadog",
            "Grafana",
            "Redash",
            "Structured logging",
            "Custom metric",
            "Tracing transaksi end-to-end",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Pengalaman",
      title: "Riwayat kerja",
      educationLabel: "Pendidikan",
      roles: [
        {
          title: "Senior Software Engineer",
          company: "XLSmart (kontrak via Vlink Consultant)",
          period: "September 2026 – sekarang",
          current: true,
          points: [
            "Menulis ulang service lama di ekosistem telco dari Node.js ke Go untuk lebih dari seratus endpoint dengan cutover per route. Gateway ini stateless tanpa database sendiri: menangani autentikasi per request, fan-out paralel ke service upstream, aturan profil dan eligibility, lalu mengembalikan satu format respons JSON standar (Redis, OpenTelemetry, Tencent Cloud).",
            "Memulai migrasi yang sama pada service kedua (120 API).",
            "Memilih migrasi 1:1 ketimbang langsung refactor, supaya kalau ada regresi sumbernya langsung ketahuan di endpoint mana.",
            "Membangun suite verifikasi (koleksi Postman dan mock server) yang dipakai QA sebagai acuan lolos rilis.",
            "Membungkus dependensi yang belum ada di Go jadi shared library, supaya service berikutnya tidak perlu membuat ulang.",
          ],
        },
        {
          title: "Software Engineer (Backend)",
          company: "Flip",
          period: "Jun 2020 – Apr 2026",
          points: [
            "Memigrasikan transaksi GoPay dari payment aggregator ke kanal bank langsung: hemat IDR 2,37 miliar (~USD 146.000) dalam empat bulan.",
            "Menaikkan SLA money-in salah satu kanal bank dari 12% menjadi 98% lewat integrasi langsung.",
            "Menyatukan tiga kanal bank (virtual account dan BI Fast) ke satu Payout Service. Worker tiap bank dipisah supaya retry satu bank tidak mengganggu bank lain.",
            "Meluncurkan standar SNAP di beberapa bank partner utama: cakupan 95% dari satu codebase untuk enam partner dengan tingkat kesiapan compliance yang berbeda.",
            "Memigrasikan ~90% Redis platform ke GCP Memorystore dan menonaktifkan Redis self-managed.",
            "Menurunkan biaya statement bank dari ~IDR 240 juta ke ~180 juta per bulan, dan menghemat hingga USD 138.000 per tahun pada kanal money-out baru.",
            "Membangun sistem observability (structured logging, custom metric, alert saldo, tracing transaksi) supaya masalah terdeteksi sebelum keburu jadi insiden.",
          ],
        },
        {
          title: "Proyek freelance",
          company: "Klien langsung",
          period: "Selesai",
          points: [
            "Membangun dan memelihara aplikasi kasir offline-first untuk toko kelontong yang aktif dipakai harian. Detailnya ada di halaman proyek.",
          ],
        },
        {
          title: "Software Engineer (Android)",
          company: "Pegipegi",
          period: "Mar 2019 – Apr 2020",
          points: [
            "Meningkatkan stabilitas dan pengalaman pengguna aplikasi travel booking dengan Java dan Kotlin.",
          ],
        },
        {
          title: "Software Engineer (Fullstack)",
          company: "PT Oriana Prima Persada",
          period: "Okt 2016 – Feb 2019",
          points: [
            "Membangun dan meluncurkan produk Android TV dari nol.",
            "Membangun sistem billing PHP/JavaScript yang mengotomatiskan invoicing perusahaan.",
          ],
        },
      ],
      education: {
        title: "S1 Teknik Komputer",
        company: "Çukurova University, Turki",
        period: "2012–2016",
        points: [],
      },
    },
    beyondWork: {
      eyebrow: "Pribadi",
      title: "Di luar kerja",
      quote: {
        arabic: "إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ",
        translation:
          "Sesungguhnya sebaik-baik orang yang engkau pekerjakan adalah orang yang kuat lagi dapat dipercaya.",
        source: "QS. Al-Qasas 28:26",
      },
      paragraphs: [
        "Saya seorang profesional Muslim. Ayat itu jadi pegangan saya dalam bekerja: kompeten di bidangnya, jujur, amanah, dan menepati janji.",
        "Dalam keseharian kerja, itu berarti menghormati pilihan hidup orang lain, menyempatkan waktu untuk shalat Jumat, menjaga akhir pekan tetap untuk keluarga, dan menghindari pekerjaan yang model bisnisnya bergantung pada bunga.",
      ],
    },
  },
  projects: {
    header: {
      eyebrow: "Proyek",
      title: "Proyek pilihan",
      lead: "Sistem yang saya bangun dari awal sampai jalan.",
    },
    moreOnGithub: "Selengkapnya di GitHub →",
    items: projectsId,
  },
  contact: {
    header: {
      eyebrow: "Kontak",
      title: "Mari bekerja sama",
      lead: "Senior software engineer di Bogor, Indonesia. Terbuka untuk kerja remote atau konsultasi pembuatan produk.",
    },
    methodsLabel: "Kontak langsung",
    methods: [
      { label: "Email", value: email, href: `mailto:${email}` },
      { label: "GitHub", value: "github.com/gunsky7", href: githubUrl },
      { label: "LinkedIn", value: "linkedin.com/in/gunawan-saleh", href: linkedinUrl },
    ],
    copyEmail: { copy: "Salin email", copied: "Tersalin" },
    form: {
      name: "Nama",
      email: "Email",
      message: "Pesan",
      submit: "Kirim pesan",
      namePlaceholder: "Nama Anda",
      emailPlaceholder: "anda@contoh.com",
      messagePlaceholder: "Sedang mengerjakan proyek apa?",
      note: "Akan membuka aplikasi email Anda dengan isi pesan yang sudah terisi.",
    },
    mailSubject: "Halo dari gunawansaleh.my.id",
  },
};

export const dictionary: Record<Locale, SiteCopy> = { en, id };
