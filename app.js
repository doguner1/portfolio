(() => {
  "use strict";

  const I18N = {
    tr: {
      pageTitle: "Doğukan Güner — Bilgisayar Mühendisi & Yazılım Geliştirici",
      metaDescription:
        "Doğukan Güner — Yerel iOS (SwiftUI), Full-Stack Web, AI Ağ Geçitleri ve endüstriyel telemetri sistemleri geliştiren Bilgisayar Mühendisi portföyü.",
      aria: {
        langSwitch: "Dil seçimi",
        menuToggle: "Navigasyon menüsünü aç veya kapat",
        primaryNav: "Ana menü",
        mobileNav: "Mobil menü",
        avatar: "Doğukan Güner profil fotoğrafı",
        projectFilter: "Proje kategori filtreleri",
        heroStats: "Özet metrikler",
        processBand: "Mühendislik süreci",
      },
      nav: {
        about: "Hakkımda",
        projects: "Projeler",
        experience: "Deneyim",
        skills: "Yetkinlikler",
        contact: "İletişim",
      },
      hero: {
        badge: "Bilgisayar Mühendisi • Yazılım Geliştirici",
        headline:
          "Yerel iOS uygulamaları, yapay zeka ağ geçitleri ve yüksek ölçekli web sistemleri geliştiren mühendis.",
        bio:
          "İnönü Üniversitesi Bilgisayar Mühendisliği mezunuyum. Web teknolojileri, veri görselleştirme panelleri, SwiftUI tabanlı yerel iOS uygulamaları ve kurumsal OT/IT altyapı sistemleri geliştiriyorum. Mühendislik disiplinini modern yazılım araçlarıyla birleştirerek temiz, sürdürülebilir ve üretime hazır çözümler üretmeye odaklanıyorum.",
        statProjects: "Öne Çıkan Proje",
        statIos: "Yerel iOS Uygulaması",
        statGpa: "Lisans GNO / 4.00",
        metaLocationLabel: "Konum",
        metaLocationValue: "Ankara, Türkiye",
        metaEduLabel: "Eğitim",
        metaEduValue: "Bilgisayar Müh. • 240 AKTS",
        metaFocusLabel: "Odak",
        metaFocusValue: "iOS • Web • AI (Vibe Coding, LLM Ağ Geçitleri, AI Ajanları, Vision OCR)",
        ctaProjects: "Projeleri İncele",
        ctaContact: "İletişime Geç",
        cardRole: "Yazılım & Sistem Mühendisi",
        cardLoc: "Ankara, TR",
      },
      projects: {
        eyebrow: "SEÇİLİ ÇALIŞMALAR",
        title: "Öne Çıkan Projeler",
        subtitle:
          "Üretime alınmış iOS uygulamaları, bulut tabanlı yapay zeka ağ geçitleri ve gerçek protokollerle çalışan endüstriyel sistemler.",
        featuredBadge: "Öne Çıkan",
      },
      filters: {
        all: "Tümü",
        ios: "Mobil (iOS)",
        cloudAi: "Bulut & Yapay Zeka",
        webIndustrial: "Endüstriyel & Web",
      },
      experience: {
        eyebrow: "KARİYER & SÜREÇ",
        title: "Deneyim ve Eğitim",
        subtitle:
          "Kurumsal ERP yazılımlarından saha OT/IT altyapılarına ve modern ürün geliştirmeye uzanan mühendislik yolculuğu.",
        workHeading: "İş ve Staj Deneyimi",
        eduHeading: "Eğitim",
        highlightsHeading: "Mühendislik Yaklaşımı",
        highlightsBody:
          "Sadece arayüz kodlamayla sınırlı kalmayıp fiziksel ağ katmanından (Fiber, SNMP, Modbus) bulut API'lerine (Cloudflare Workers, PostgreSQL, Supabase) ve yerel mobil deneyimlere (SwiftUI, Vision OCR) kadar tüm yığını bütünsel olarak ele alıyorum.",
      },
      processData: [
        {
          step: "1",
          icon: "arch",
          title: "Mimari ve Veri Modelleme",
          desc: "Modüler katmanlar, tip güvenli veri sözleşmeleri ve ölçeklenebilir sistem şemaları.",
        },
        {
          step: "2",
          icon: "code",
          title: "AI ve Hızlı Ürün Geliştirme",
          desc: "SwiftUI, TypeScript ve çoklu LLM ağ geçitleriyle temiz, üretime hazır kodlama.",
        },
        {
          step: "3",
          icon: "pulse",
          title: "Dağıtım ve Canlı İzleme",
          desc: "Gerçek zamanlı senkronizasyon, Edge güvenliği ve kesintisiz telemetri takibi.",
        },
      ],
      skills: {
        eyebrow: "TEKNOLOJİ YIĞINI",
        title: "Teknik Yetkinlikler",
        subtitle:
          "Aktif projelerde ve kurumsal sistemlerde doğrudan uygulanan araçlar, protokoller ve mimariler.",
      },
      contact: {
        eyebrow: "BAĞLANTI KUR",
        title: "Birlikte Çalışalım",
        desc:
          "Yazılım mühendisliği pozisyonları, iOS / Full-Stack ürün geliştirme süreçleri veya teknik iş birlikleri için bana doğrudan ulaşabilirsiniz.",
        emailLabel: "E-posta",
        phoneLabel: "Telefon",
        copyBtn: "Kopyala",
        copiedBtn: "Kopyalandı",
      },
      footer: {
        copy: "© 2026 Doğukan Güner. Tüm hakları saklıdır.",
        built: "Sade ve yüksek performanslı mühendislik odağıyla hazırlandı.",
      },
      projectsData: [
        {
          category: "ios",
          categoryLabel: "Mobil (iOS)",
          status: "Açık Kaynak",
          featured: true,
          isLive: false,
          title: "BillSplitr — Akıllı Grup Harcama ve Fiş Tarama",
          description:
            "Çoklu para birimi desteği ve algoritmik borç dengeleme mantığı sunan yerel iOS uygulaması.",
          highlights: [
            "Apple Vision OCR ile kamera üzerinden fatura/fiş tarama ve harcama kalemlerini otomatik ayrıştırma akışı",
            "Supabase (PostgreSQL) üzerinde gerçek zamanlı kimlik doğrulama ve bulut veri senkronizasyonu",
          ],
          tech: ["Swift", "SwiftUI", "Apple Vision OCR", "Supabase", "PostgreSQL"],
          linkUrl: "https://github.com/doguner1/BillSplitr",
          linkLabel: "GitHub Deposunu Aç ↗",
          scopeLabel: "Açık Kaynak iOS",
        },
        {
          category: "cloud-ai",
          categoryLabel: "Bulut & Yapay Zeka",
          status: "Sunucusuz Mimari",
          featured: true,
          isLive: true,
          title: "Cloudflare AI Hub — Çoklu Sağlayıcılı AI Ağ Geçidi",
          description:
            "Birden fazla LLM sağlayıcısını OpenAI uyumlu tek uç noktada birleştiren, güvenlik katmanlı kişisel AI ağ geçidi.",
          highlights: [
            "Groq, Gemini, NVIDIA, OpenRouter ve Workers AI arasında görsel ve uzun bağlam kapasitesine göre otomatik yönlendirme",
            "Yetkisiz istekleri sahte 404 ile engelleyen Ghost Shield koruması ve Map-Reduce uzun metin analiz motoru",
          ],
          tech: ["Cloudflare Workers", "TypeScript", "Workers AI", "OpenAI API", "Wrangler"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Edge Yapay Zeka Ağ Geçidi",
        },
        {
          category: "ios",
          categoryLabel: "Mobil (iOS)",
          status: "Aktif Ürün • 2026",
          featured: false,
          isLive: true,
          title: "HomeHUB — Akıllı Ev ve Ortak Yaşam Yönetimi",
          description:
            "Ortak evlerde görev dağılımı, dinamik alışveriş envanteri ve gider paylaşımını yöneten yerel iOS uygulaması.",
          highlights: [
            "Gerçek zamanlı Firebase senkronizasyonu, çoklu ev değiştirme ve davet koduyla katılım akışları",
            "Özel etkileşimli rehber (Spotlight Onboarding) ve abonelik/paywall mimarisi",
          ],
          tech: ["Swift", "SwiftUI", "Firebase", "Paywall Mimarisi", "Xcode"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Yerel iOS Uygulaması",
        },
        {
          category: "ios",
          categoryLabel: "Mobil (iOS)",
          status: "iOS Uygulaması",
          featured: false,
          isLive: false,
          title: "TwoHomes — Modüler Aile Koordinasyon Platformu",
          description:
            "Ortak yaşam ve aile planlamasını tek merkezde toplayan, çok modüllü yerel iOS uygulaması.",
          highlights: [
            "Kimlik doğrulama, Sohbet, Takvim/Nöbet, Harcama, Anılar ve ProtocolVault modüllerinden oluşan ölçeklenebilir mimari",
            "Özel tasarım sistemi katmanı, bildirim yöneticisi ve abonelik/satın alma altyapısı",
          ],
          tech: ["Swift", "SwiftUI", "Firebase", "Modüler Mimari", "Tasarım Sistemi"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Özel iOS Projesi",
        },
        {
          category: "ios",
          categoryLabel: "Mobil (iOS)",
          status: "Birim Testli",
          featured: false,
          isLive: false,
          title: "FocusOrFck — Oyunlaştırılmış Odaklanma ve Rutin Motoru",
          description:
            "Kural tabanlı planlama motoru, seri takibi ve yapay zeka koç akışlarıyla üretkenlik sağlayan iOS uygulaması.",
          highlights: [
            "PlanMotoru, Kalıcı Saklama ve Bildirim Planlayıcı katmanlarıyla ayrıştırılmış MVVM yapısı",
            "Özel tema bileşenleri, seri kutlama animasyonları ve FocusOrFckTests birim test paketi",
          ],
          tech: ["Swift", "SwiftUI", "MVVM", "XCTest", "Oyunlaştırma"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Yerel iOS Projesi",
        },
        {
          category: "web-industrial",
          categoryLabel: "Endüstriyel & Web",
          status: "Monorepo",
          featured: false,
          isLive: false,
          title: "Digital Twin Lab — Veri Merkezi Altyapı Simülatörü",
          description:
            "Gerçek SNMPv3 ve Modbus TCP paketleriyle çalışan DCIM / BMS / PMS veri merkezi simülatörü ve 3D izleme paneli.",
          highlights: [
            "Simüle cihazlardan gerçek UDP/TCP protokol çerçeveleri üreten toplayıcı ve zaman serisi veritabanı hattı",
            "Arıza senaryolarını (UPS, chiller, faz dengesi) canlı görselleştiren 3D salon ve dashboard arayüzü",
          ],
          tech: ["TypeScript", "Monorepo", "SNMPv3", "Modbus TCP", "3D Dashboard"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "DCIM / BMS Laboratuvarı",
        },
        {
          category: "web-industrial",
          categoryLabel: "Endüstriyel & Web",
          status: "Üretim Sistemi • 2026",
          featured: false,
          isLive: true,
          title: "B2B Barkod ve Aydınlı Destekli Koli Etiket Otomasyonu",
          description:
            "Donanım barkod okuyucu sinyallerini web ve masaüstü köprüleriyle birleştiren uçtan uca lojistik etiket otomasyonu.",
          highlights: [
            "C# barkod sinyal takibi, Electron masaüstü istemcisi ve Chrome eklentisi arasında WebSockets ile anlık veri akışı",
            "React, TypeScript, Node.js, Express, PDF.js ve Supabase (PostgreSQL) tabanlı kurumsal yönetim paneli",
          ],
          tech: ["React", "TypeScript", "Node.js", "WebSockets", "Electron", "C#", "Supabase"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Kurumsal B2B Otomasyon",
        },
        {
          category: "web-industrial",
          categoryLabel: "Endüstriyel & Web",
          status: "Canlıda",
          featured: false,
          isLive: true,
          title: "GunerAV — Canlı Ticari Web Platformu",
          description:
            "Çok dilli ürün kataloğu, doğrulama akışları ve yüksek SEO performansı sunan canlı ticari web platformu.",
          highlights: [
            "Next.js ve TypeScript üzerinde next-intl çoklu dil desteği ve Zod şema doğrulama altyapısı",
            "Supabase entegrasyonu, otomatik görsel senkronizasyonu ve üretim ortamı dağıtımı",
          ],
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "next-intl"],
          linkUrl: "https://gunerav.site/tr",
          linkLabel: "Canlı Siteyi Ziyaret Et ↗",
          scopeLabel: "Canlı Üretim",
        },
      ],
      experienceData: [
        {
          role: "Web Tasarımcı / Arayüz ve Altyapı Geliştirici",
          company: "Serbest Çalışma (Freelance)",
          period: "2025",
          bullets: [
            "Veri merkezi ve bina yönetim sistemlerinden (BMS / PMS) gelen telemetri verilerini Node.js, Java ve HTML tabanlı kullanıcı dostu dashboard arayüzlerine dönüştürdüm.",
            "SNMP, Modbus, BACnet, PLC ve TCP/IP protokolleri ile OT-IT ekipmanlarının saha entegrasyonunda görev aldım.",
            "Sunucu, depolama birimi ve switch fiziksel kurulumları ile LAN, Cat6/Cat6a ve Fiber (OS1, OS2, OM3, OM4) kablolama altyapılarını kurdum.",
          ],
        },
        {
          role: "SAP ABAP Yazılım Geliştirici",
          company: "DEKATRE — Sivas",
          period: "2023 – 2024",
          bullets: [
            "Kurumsal E-Fatura ve E-İrsaliye süreçleri için SAP ABAP modülleri geliştirdim ve bakımını üstlendim.",
            "İlişkisel SQL sorguları, veri tutarlılığı kontrolleri ve sistem hata ayıklama (debugging) süreçlerini yürüttüm.",
          ],
        },
        {
          role: "Bilgi İşlem Stajyeri",
          company: "MASKİ",
          period: "Staj",
          bullets: [
            "LDAP, Active Directory, Microsoft platformları ve Ubuntu Linux sunucu/istemci bakım süreçlerinde çalıştım.",
            "Kurumsal BT varlık ve destek takibi için GLPI kurulumu ve yönetiminde görev aldım.",
          ],
        },
      ],
      educationData: {
        school: "İnönü Üniversitesi",
        degree: "Bilgisayar Mühendisliği (Lisans)",
        gpa: "GNO: 3.15 / 4.00",
        ects: "240 AKTS",
      },
      skillsData: [
        {
          title: "Mobil Geliştirme",
          items: [
            "Swift",
            "SwiftUI",
            "Xcode",
            "Apple Vision OCR",
            "Firebase",
            "Supabase",
            "Push Bildirimleri",
            "Paywall ve Abonelik Mimarisi",
          ],
        },
        {
          title: "Web ve Full-Stack",
          items: [
            "TypeScript",
            "React",
            "Next.js",
            "Node.js",
            "Express",
            "Tailwind CSS",
            "Vite",
            "Electron",
            "Chrome Eklentileri",
            "WebSockets & REST API",
          ],
        },
        {
          title: "Bulut, Yapay Zeka ve Veri",
          items: [
            "Cloudflare Workers",
            "Çoklu LLM Ağ Geçitleri",
            "Vibe Coding ve AI Ajanları",
            "PostgreSQL",
            "İlişkisel SQL",
            "Python",
            "FastAPI",
            "Docker",
            ".NET Web API",
          ],
        },
        {
          title: "OT/IT, Altyapı ve Kurumsal Sistemler",
          items: [
            "DCIM / BMS / PMS",
            "SNMP & Modbus",
            "BACnet & PLC",
            "SAP ABAP",
            "SAP Data Services",
            "Linux (Ubuntu)",
            "Active Directory / LDAP",
            "GLPI",
          ],
        },
      ],
    },

    en: {
      pageTitle: "Doğukan Güner — Computer Engineer & Software Developer",
      metaDescription:
        "Doğukan Güner — Computer Engineer portfolio featuring Native iOS (SwiftUI) apps, Full-Stack Web platforms, AI Gateways, and industrial telemetry systems.",
      aria: {
        langSwitch: "Language selector",
        menuToggle: "Toggle navigation menu",
        primaryNav: "Primary navigation",
        mobileNav: "Mobile navigation",
        avatar: "Doğukan Güner profile portrait",
        projectFilter: "Project category filters",
        heroStats: "Summary metrics",
        processBand: "Engineering workflow",
      },
      nav: {
        about: "About",
        projects: "Projects",
        experience: "Experience",
        skills: "Skills",
        contact: "Contact",
      },
      hero: {
        badge: "Computer Engineer • Software Developer",
        headline:
          "Engineering native iOS applications, AI gateways, and production-grade web systems.",
        bio:
          "Computer Engineering graduate from Inonu University with hands-on experience across web technologies, data visualization dashboards, SwiftUI native iOS apps, and enterprise OT/IT infrastructure. Focused on combining solid engineering fundamentals with modern tooling to ship clean, maintainable, production-ready software.",
        statProjects: "Featured Projects",
        statIos: "Native iOS Apps",
        statGpa: "B.Sc. GPA / 4.00",
        metaLocationLabel: "Location",
        metaLocationValue: "Ankara, Turkey",
        metaEduLabel: "Education",
        metaEduValue: "B.Sc. Comp. Eng. • 240 ECTS",
        metaFocusLabel: "Focus",
        metaFocusValue: "iOS • Web • AI (Vibe Coding, LLM Gateways, AI Agents, Vision OCR)",
        ctaProjects: "Explore Projects",
        ctaContact: "Get in Touch",
        cardRole: "Software & Systems Engineer",
        cardLoc: "Ankara, TR",
      },
      projects: {
        eyebrow: "SELECTED WORK",
        title: "Featured Projects",
        subtitle:
          "Production iOS applications, serverless multi-provider AI gateways, and real-protocol industrial monitoring systems.",
        featuredBadge: "Featured",
      },
      filters: {
        all: "All",
        ios: "Mobile (iOS)",
        cloudAi: "Cloud & AI",
        webIndustrial: "Industrial & Web",
      },
      experience: {
        eyebrow: "BACKGROUND & WORKFLOW",
        title: "Experience & Education",
        subtitle:
          "An engineering trajectory spanning enterprise ERP software, field OT/IT infrastructure, and modern product development.",
        workHeading: "Work & Internship Experience",
        eduHeading: "Education",
        highlightsHeading: "Engineering Approach",
        highlightsBody:
          "Beyond building user interfaces, I work comfortably across the entire stack—from physical network layers (Fiber, SNMP, Modbus) to cloud APIs (Cloudflare Workers, PostgreSQL, Supabase) and native mobile experiences (SwiftUI, Vision OCR).",
      },
      processData: [
        {
          step: "1",
          icon: "arch",
          title: "Architecture & Modeling",
          desc: "Modular boundaries, type-safe data contracts, and scalable system schemas.",
        },
        {
          step: "2",
          icon: "code",
          title: "AI & Rapid Engineering",
          desc: "Clean, production-ready shipping powered by SwiftUI, TypeScript, and LLM gateways.",
        },
        {
          step: "3",
          icon: "pulse",
          title: "Deployment & Telemetry",
          desc: "Real-time synchronization, edge security layers, and live operational monitoring.",
        },
      ],
      skills: {
        eyebrow: "TECH STACK",
        title: "Technical Capabilities",
        subtitle:
          "Frameworks, protocols, and architectures actively applied across production builds and enterprise systems.",
      },
      contact: {
        eyebrow: "CONNECT",
        title: "Let's Work Together",
        desc:
          "Available for software engineering roles, iOS or Full-Stack product development, and technical collaborations.",
        emailLabel: "Email",
        phoneLabel: "Phone",
        copyBtn: "Copy",
        copiedBtn: "Copied",
      },
      footer: {
        copy: "© 2026 Doğukan Güner. All rights reserved.",
        built: "Crafted with clean engineering and high-performance standards.",
      },
      projectsData: [
        {
          category: "ios",
          categoryLabel: "Mobile (iOS)",
          status: "Open Source",
          featured: true,
          isLive: false,
          title: "BillSplitr — Smart Group Expense & Receipt Splitter",
          description:
            "Native iOS application offering multi-currency support and algorithmic group debt settlement.",
          highlights: [
            "Built camera-based receipt scanning and automated line-item parsing powered by Apple Vision OCR",
            "Implemented real-time authentication and cloud database synchronization with Supabase (PostgreSQL)",
          ],
          tech: ["Swift", "SwiftUI", "Apple Vision OCR", "Supabase", "PostgreSQL"],
          linkUrl: "https://github.com/doguner1/BillSplitr",
          linkLabel: "View on GitHub ↗",
          scopeLabel: "Open Source iOS",
        },
        {
          category: "cloud-ai",
          categoryLabel: "Cloud & AI",
          status: "Serverless Edge",
          featured: true,
          isLive: true,
          title: "Cloudflare AI Hub — Multi-Provider AI Gateway",
          description:
            "Personal serverless AI gateway unifying multiple LLM providers behind a single OpenAI-compatible API endpoint.",
          highlights: [
            "Capability-aware routing across Groq, Gemini, NVIDIA, OpenRouter, and Workers AI for vision and long-context workloads",
            "Ghost Shield security layer returning deceptive 404 responses on unauthorized requests plus Map-Reduce transcript extraction",
          ],
          tech: ["Cloudflare Workers", "TypeScript", "Workers AI", "OpenAI API", "Wrangler"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Edge AI Gateway",
        },
        {
          category: "ios",
          categoryLabel: "Mobile (iOS)",
          status: "Active Product • 2026",
          featured: false,
          isLive: true,
          title: "HomeHUB — Smart Home & Shared Living Manager",
          description:
            "Native iOS application streamlining household chore distribution, dynamic shopping inventory, and shared expenses.",
          highlights: [
            "Real-time Firebase synchronization, multi-house switching, and invite-code onboarding flows",
            "Custom interactive spotlight guidance overlay and subscription paywall architecture",
          ],
          tech: ["Swift", "SwiftUI", "Firebase", "Paywall Architecture", "Xcode"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Native iOS App",
        },
        {
          category: "ios",
          categoryLabel: "Mobile (iOS)",
          status: "iOS Application",
          featured: false,
          isLive: false,
          title: "TwoHomes — Modular Family Coordination Platform",
          description:
            "Multi-module native iOS application centralizing shared family scheduling, communication, and expense tracking.",
          highlights: [
            "Scalable feature modules covering Auth, Chat, Custody Scheduling, Expenses, Memories, and ProtocolVault",
            "Dedicated DesignSystem layer, notification manager, and subscription billing integration",
          ],
          tech: ["Swift", "SwiftUI", "Firebase", "Modular Architecture", "Design System"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Private iOS Project",
        },
        {
          category: "ios",
          categoryLabel: "Mobile (iOS)",
          status: "Unit Tested",
          featured: false,
          isLive: false,
          title: "FocusOrFck — Gamified Focus & Routine Engine",
          description:
            "Productivity iOS app driven by a rule-based planning engine, streak mechanics, and AI coaching workflows.",
          highlights: [
            "Cleanly decoupled MVVM architecture with dedicated planning engine, persistence, and notification scheduler layers",
            "Custom theme tokens, streak celebration animations, and XCTest suite (FocusOrFckTests)",
          ],
          tech: ["Swift", "SwiftUI", "MVVM", "XCTest", "Gamification"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Native iOS Project",
        },
        {
          category: "web-industrial",
          categoryLabel: "Industrial & Web",
          status: "Monorepo",
          featured: false,
          isLive: false,
          title: "Digital Twin Lab — Data Center Infrastructure Simulator",
          description:
            "DCIM / BMS / PMS infrastructure simulator communicating over authentic SNMPv3 and Modbus TCP protocols with a 3D dashboard.",
          highlights: [
            "Simulated hardware nodes emitting genuine UDP/TCP frames into a real-time collector and time-series database",
            "Interactive 3D server hall and telemetry dashboard visualizing live fault scenarios (UPS, chiller, phase imbalance)",
          ],
          tech: ["TypeScript", "Monorepo", "SNMPv3", "Modbus TCP", "3D Dashboard"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "DCIM / BMS Lab",
        },
        {
          category: "web-industrial",
          categoryLabel: "Industrial & Web",
          status: "Production • 2026",
          featured: false,
          isLive: true,
          title: "B2B Barcode & Aydinli Carton Label Automation",
          description:
            "End-to-end logistics labeling platform bridging hardware barcode scanner signals with desktop and web workflows.",
          highlights: [
            "Real-time WebSocket pipeline connecting C# barcode signal tracking, an Electron client, and a Chrome Extension",
            "Full-stack management dashboard powered by React, TypeScript, Node.js, Express, PDF.js, and Supabase (PostgreSQL)",
          ],
          tech: ["React", "TypeScript", "Node.js", "WebSockets", "Electron", "C#", "Supabase"],
          linkUrl: null,
          linkLabel: null,
          scopeLabel: "Enterprise B2B Automation",
        },
        {
          category: "web-industrial",
          categoryLabel: "Industrial & Web",
          status: "Live",
          featured: false,
          isLive: true,
          title: "GunerAV — Live Commercial Web Platform",
          description:
            "Production bilingual commercial web platform engineered for fast rendering, schema validation, and technical SEO.",
          highlights: [
            "Built with Next.js, TypeScript, next-intl localization, and Zod schema validation pipelines",
            "Supabase backend integration, automated static asset syncing, and live production deployment",
          ],
          tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "next-intl"],
          linkUrl: "https://gunerav.site/tr",
          linkLabel: "Visit Live Site ↗",
          scopeLabel: "Live Production",
        },
      ],
      experienceData: [
        {
          role: "Web Designer / Interface & Infrastructure Developer",
          company: "Freelance",
          period: "2025",
          bullets: [
            "Transformed raw telemetry streams from data center and building monitoring systems (BMS / PMS) into intuitive dashboards using Node.js, Java, and HTML.",
            "Worked on OT-IT equipment integration across SNMP, Modbus, BACnet, PLC, and TCP/IP industrial protocols.",
            "Handled physical server, storage, and switch installations alongside LAN, Cat6/Cat6a, and Fiber (OS1, OS2, OM3, OM4) structured cabling.",
          ],
        },
        {
          role: "SAP ABAP Software Developer",
          company: "DEKATRE — Sivas",
          period: "2023 – 2024",
          bullets: [
            "Developed and maintained SAP ABAP solutions for enterprise E-Invoice and E-Despatch workflows.",
            "Performed relational SQL querying, data consistency validation, and production system debugging.",
          ],
        },
        {
          role: "IT Infrastructure Intern",
          company: "MASKI",
          period: "Internship",
          bullets: [
            "Assisted with LDAP, Active Directory, Microsoft platforms, and Ubuntu Linux system maintenance.",
            "Participated in deploying and administering GLPI for corporate IT asset and helpdesk management.",
          ],
        },
      ],
      educationData: {
        school: "Inonu University",
        degree: "B.Sc. in Computer Engineering",
        gpa: "GPA: 3.15 / 4.00",
        ects: "240 ECTS",
      },
      skillsData: [
        {
          title: "Mobile Development",
          items: [
            "Swift",
            "SwiftUI",
            "Xcode",
            "Apple Vision OCR",
            "Firebase",
            "Supabase",
            "Push Notifications",
            "Paywall & IAP Architecture",
          ],
        },
        {
          title: "Web & Full-Stack",
          items: [
            "TypeScript",
            "React",
            "Next.js",
            "Node.js",
            "Express",
            "Tailwind CSS",
            "Vite",
            "Electron",
            "Chrome Extensions",
            "WebSockets & REST API",
          ],
        },
        {
          title: "Cloud, AI & Data",
          items: [
            "Cloudflare Workers",
            "Multi-LLM Gateways",
            "Vibe Coding & AI Agents",
            "PostgreSQL",
            "Relational SQL",
            "Python",
            "FastAPI",
            "Docker",
            ".NET Web API",
          ],
        },
        {
          title: "OT/IT, Infrastructure & Enterprise",
          items: [
            "DCIM / BMS / PMS",
            "SNMP & Modbus",
            "BACnet & PLC",
            "SAP ABAP",
            "SAP Data Services",
            "Linux (Ubuntu)",
            "Active Directory / LDAP",
            "GLPI",
          ],
        },
      ],
    },
  };

  const PROCESS_ICONS = {
    arch: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/></svg>',
    code: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  };

  let currentLang = "tr";
  let currentFilter = "all";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "tr" || urlLang === "en") {
      return urlLang;
    }

    try {
      const saved = window.localStorage.getItem("dg_lang");
      if (saved === "tr" || saved === "en") {
        return saved;
      }
    } catch (_) {
      // Ignore storage access restrictions
    }

    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || "en"];

    const primary = String(candidates[0] || "en").toLowerCase();
    return primary.startsWith("tr") ? "tr" : "en";
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProjects(dict) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filtered = dict.projectsData.filter(
      (item) => currentFilter === "all" || item.category === currentFilter
    );

    grid.innerHTML = filtered
      .map((project, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const highlights = project.highlights
          .map(
            (bullet) =>
              `<li><span class="check-mark" aria-hidden="true">✓</span><span>${escapeHtml(bullet)}</span></li>`
          )
          .join("");
        const techTags = project.tech
          .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
          .join("");

        let actionHtml = "";
        if (project.linkUrl) {
          const btnClass = project.featured ? "card-cta-primary" : "card-cta-outline";
          actionHtml = `<a href="${escapeHtml(project.linkUrl)}" target="_blank" rel="noopener noreferrer" class="card-cta-btn ${btnClass}">${escapeHtml(project.linkLabel)}</a>`;
        } else {
          actionHtml = `<div class="card-cta-btn card-cta-muted">${escapeHtml(project.scopeLabel)}</div>`;
        }

        const badgeHtml = project.featured
          ? `<span class="featured-pill">${escapeHtml(dict.projects.featuredBadge)}</span>`
          : "";

        return `
          <div class="project-card-wrap ${project.featured ? "is-featured" : ""}">
            ${badgeHtml}
            <article class="project-card">
              <div>
                <div class="project-top">
                  <div class="project-top-left">
                    <span class="project-index">${num}</span>
                    <span class="project-cat">${escapeHtml(project.categoryLabel)}</span>
                  </div>
                  <span class="project-status ${project.isLive ? "is-live" : ""}">${escapeHtml(project.status)}</span>
                </div>
                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                <p class="project-desc">${escapeHtml(project.description)}</p>
                <ul class="project-highlights">${highlights}</ul>
              </div>
              <div class="project-bottom">
                <div class="tech-list">${techTags}</div>
                ${actionHtml}
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  function renderProcess(dict) {
    const el = document.getElementById("processSteps");
    if (!el) return;

    el.innerHTML = dict.processData
      .map((item) => {
        const iconSvg = PROCESS_ICONS[item.icon] || PROCESS_ICONS.code;
        return `
          <div class="process-step">
            <div class="process-icon-box">
              ${iconSvg}
              <span class="process-badge">${escapeHtml(item.step)}</span>
            </div>
            <h3 class="process-title">${escapeHtml(item.title)}</h3>
            <p class="process-desc">${escapeHtml(item.desc)}</p>
          </div>
        `;
      })
      .join("");
  }

  function renderExperience(dict) {
    const expEl = document.getElementById("experienceList");
    if (expEl) {
      expEl.innerHTML = dict.experienceData
        .map((exp) => {
          const bullets = exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
          return `
            <article class="exp-card">
              <div class="exp-head">
                <div>
                  <h4 class="exp-role">${escapeHtml(exp.role)}</h4>
                  <div class="exp-company">${escapeHtml(exp.company)}</div>
                </div>
                <span class="exp-period">${escapeHtml(exp.period)}</span>
              </div>
              <ul class="exp-bullets">${bullets}</ul>
            </article>
          `;
        })
        .join("");
    }

    const eduEl = document.getElementById("educationCard");
    if (eduEl) {
      const edu = dict.educationData;
      eduEl.innerHTML = `
        <article class="edu-card">
          <h4 class="edu-school">${escapeHtml(edu.school)}</h4>
          <p class="edu-degree">${escapeHtml(edu.degree)}</p>
          <div class="edu-metrics">
            <span class="tech-tag">${escapeHtml(edu.gpa)}</span>
            <span class="tech-tag">${escapeHtml(edu.ects)}</span>
          </div>
        </article>
      `;
    }
  }

  function renderSkills(dict) {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = dict.skillsData
      .map((group) => {
        const chips = group.items
          .map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`)
          .join("");
        return `
          <article class="skill-card">
            <h3 class="skill-title">${escapeHtml(group.title)}</h3>
            <div class="skill-chips">${chips}</div>
          </article>
        `;
      })
      .join("");
  }

  function applyLanguage(lang, persist = false) {
    currentLang = lang === "tr" ? "tr" : "en";
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = getNestedValue(dict, key);
      if (typeof text === "string") {
        el.textContent = text;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const text = getNestedValue(dict, key);
      if (typeof text === "string") {
        el.setAttribute("aria-label", text);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    renderProjects(dict);
    renderProcess(dict);
    renderExperience(dict);
    renderSkills(dict);
    setupRevealAnimations();

    if (persist) {
      try {
        window.localStorage.setItem("dg_lang", currentLang);
      } catch (_) {
        // Ignore storage access restrictions
      }
    }
  }

  function setupProtectedAvatar() {
    const frame = document.getElementById("avatarFrame");
    const canvas = document.getElementById("avatarCanvas");
    if (!frame || !canvas) return;

    const blockEvent = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    ["contextmenu", "dragstart", "selectstart", "dblclick", "copy"].forEach((evt) => {
      frame.addEventListener(evt, blockEvent);
    });

    const img = new Image();
    img.decoding = "async";
    img.src = "./assets/pp.jpg";

    const drawPortrait = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = frame.getBoundingClientRect();
      const width = Math.max(150, Math.round(rect.width || 200));
      const height = Math.max(166, Math.round(rect.height || 222));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = width / height;

      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > boxRatio) {
        drawH = height;
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
      } else {
        drawW = width;
        drawH = width / imgRatio;
        offsetY = (height - drawH) * 0.18;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    img.addEventListener("load", drawPortrait);
    window.addEventListener("resize", drawPortrait);
    if (img.complete) {
      drawPortrait();
    }
  }

  function setupRevealAnimations() {
    const targets = document.querySelectorAll(
      ".section-header, .process-step, .project-card-wrap, .exp-card, .edu-card, .highlight-box, .skill-card, .contact-card"
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el, idx) => {
      if (!el.classList.contains("is-visible")) {
        el.classList.add("reveal-target");
        el.style.transitionDelay = `${Math.min((idx % 4) * 60, 180)}ms`;
        observer.observe(el);
      }
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      if (card.dataset.glowBound) return;
      card.dataset.glowBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function setupStatCountUp() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    document.querySelectorAll("[data-count-target]").forEach((el) => {
      const target = Number(el.getAttribute("data-count-target"));
      const suffix = el.getAttribute("data-count-suffix") || "";
      if (!Number.isFinite(target) || target <= 0) return;

      const start = Math.max(0, Math.floor(target * 0.25));
      const duration = 650;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(start + (target - start) * eased);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    });
  }

  function setupInteractions() {
    const header = document.querySelector(".site-header");
    if (header) {
      const updateHeaderScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      updateHeaderScroll();
      window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang-btn");
        if (chosen && chosen !== currentLang) {
          applyLanguage(chosen, true);
        }
      });
    });

    const filterBar = document.getElementById("projectFilters");
    if (filterBar) {
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        const nextFilter = btn.getAttribute("data-filter") || "all";
        if (nextFilter === currentFilter) return;

        currentFilter = nextFilter;
        filterBar.querySelectorAll(".filter-btn").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        renderProjects(I18N[currentLang]);
        setupRevealAnimations();
      });
    }

    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        mobileNav.hidden = isOpen;
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        });
      });

      const desktopMq = window.matchMedia("(min-width: 769px)");
      desktopMq.addEventListener("change", (evt) => {
        if (evt.matches) {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = "dogukangunr@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }

        copyBtn.textContent = I18N[currentLang].contact.copiedBtn;
        window.setTimeout(() => {
          copyBtn.textContent = I18N[currentLang].contact.copyBtn;
        }, 1800);
      });
    }
  }

  function setupMotionEffects() {
    const ctaBtn = document.getElementById("primaryCtaBtn");
    if (ctaBtn) {
      let angle = 145;
      let lastTime = performance.now();
      const spin = (now) => {
        const dt = Math.min(50, now - lastTime);
        lastTime = now;
        angle = (angle + dt * 0.11) % 360;
        ctaBtn.style.setProperty("--gradient-angle", `${angle.toFixed(1)}deg`);
        window.requestAnimationFrame(spin);
      };
      window.requestAnimationFrame(spin);
    }

    const track = document.getElementById("marqueeTrack");
    const source = document.getElementById("marqueeSource");
    if (track && source && track.children.length === 1) {
      const clone = source.cloneNode(true);
      clone.removeAttribute("id");
      track.appendChild(clone);
    }
  }

  applyLanguage(detectInitialLang(), false);
  setupProtectedAvatar();
  setupStatCountUp();
  setupMotionEffects();
  setupInteractions();
})();
