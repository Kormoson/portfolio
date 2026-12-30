/**
 * Portfolio Data Module (Bilingual: EN / TR)
 * ---------------------------------------------------------------------------
 * Synchronized with actual workspace files:
 *   - CV: CV/cv.pdf
 *   - Certificates: certificates/BTK Akademi/, certificates/İsmek/, certificates/Halk Eğitim/
 *
 * You can edit this file directly or use the dedicated `admin.html` bilingual
 * editor (or the built-in drawer) to make live changes and export an updated
 * copy of `js/data.js`.
 */

window.DEFAULT_PORTFOLIO_DATA = {
  en: {
    meta: {
      pageTitle: "Eren Şimşir — AI Agent Systems & Automation | Data, Business & ERP Analyst",
      langLabel: "TR",
      langName: "English"
    },
    nav: {
      overview: "Overview",
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      editBtn: "Edit Portfolio Data",
      adminPageBtn: "Open Full Editor",
      backToTop: "Back to Top",
      systemStatus: "Open to AI & Data Roles"
    },
    hero: {
      greeting: "AI Agent & Analytics Portfolio",
      availability: "Available · Istanbul / Remote",
      quickActions: {
        downloadCv: "Download CV",
        copyEmail: "Copy Email",
        editData: "Edit Portfolio Data",
        viewProjects: "Explore Projects"
      },
      visualLabel: "Executive Snapshot",
      visualHint: "Core Focus & Stack",
      visualStats: [
        { label: "Focus", value: "MIS · AI" },
        { label: "Schema", value: "12 Tables" },
        { label: "Stack", value: "ERP · SQL" }
      ],
      metrics: [
        { value: "12", label: "Relational Tables Modeled", sub: "ÇataltepeAuto24" },
        { value: "4", label: "Work & Internship Roles", sub: "E-Com, PM & Retail" },
        { value: "14", label: "Certificates & Credentials", sub: "13 Verified PDFs" },
        { value: "3.00", label: "MIS B.Sc. GPA", sub: "Karadeniz Tech. Univ." }
      ]
    },
    profile: {
      name: "Eren Şimşir",
      initials: "EŞ",
      role: "MIS (YBS) Graduate | AI Agent Systems, Data & Front-End Analyst",
      roleBadges: [
        "MIS (YBS) Graduate",
        "AI Agent Systems",
        "Front-End (HTML/CSS/JS)",
        "Excel & Power BI",
        "ERP & Data Modeling"
      ],
      tagline:
        "Bridging Management Information Systems (MIS/YBS), relational data modeling, front-end web development (HTML, CSS, JavaScript), Excel/Power BI reporting, and Akınsoft WOLVOX ERP with practical AI automation.",
      location: "Istanbul / Kartal, Türkiye",
      email: "eren_simsir_2001@outlook.com",
      phone: "+90 530 934 02 28",
      website: "https://erensimsir.tr",
      linkedin: "https://www.linkedin.com/in/eren-şimşir-474236215",
      github: "https://github.com/Ereniks",
      cvUrl: "./CV/cv.pdf",
      cvLabel: "cv.pdf"
    },
    about: {
      sectionTitle: "About Me",
      sectionSubtitle: "Bridging MIS, relational data architecture, ERP operations, and custom AI Agent workflows.",
      lead:
        "I am a Management Information Systems (MIS) graduate from Karadeniz Technical University currently pursuing an Associate Degree in Computer Programming at Istanbul University, focused on designing AI Agent systems, workflow automation, and data-driven enterprise solutions.",
      paragraphs: [
        "My core career objective is building intelligent multi-step AI agent workflows that connect directly with structured business data, eliminating repetitive operational bottlenecks and empowering faster, evidence-based decisions.",
        "By combining relational data modeling, SQL (MSSQL, MySQL), advanced Microsoft Excel, Power BI (DAX), and Akınsoft WOLVOX ERP with custom AI-assisted automation, I translate real-world operational requirements into reliable, scalable enterprise systems."
      ],
      highlights: [
        {
          icon: "spark",
          title: "AI Agent Systems & Automation",
          description: "Designing multi-step AI agent workflows for data cleaning, image matching, intelligent cataloging, and process orchestration."
        },
        {
          icon: "database",
          title: "Relational Data Architecture",
          description: "Modeling normalized multi-table schemas, standardized lookup structures, and fast OEM/product query pipelines."
        },
        {
          icon: "layers",
          title: "ERP & Enterprise Operations",
          description: "Mapping operational workflows, aligning inventory and sales processes, and integrating Akınsoft WOLVOX ERP."
        },
        {
          icon: "chart",
          title: "BI & Executive Analytics",
          description: "Delivering interactive PivotTable dashboards, DAX-powered Power BI reports, and real-time KPI tracking panels."
        }
      ]
    },
    experience: {
      sectionTitle: "Experience",
      sectionSubtitle: "Timeline of AI-assisted data operations, project management, and field retail experience.",
      items: [
        {
          id: "exp-1",
          role: "Digital Operations, E-Commerce & Data Specialist",
          company: "Ader Motors Automotive (ÇataltepeAuto24)",
          location: "Istanbul",
          period: "10.2026 – 12.2026",
          type: "E-Commerce & Marketing",
          summary:
            "Managed e-commerce catalog standardization, marketing/SEO workflows, and data operations: cleaned product/vehicle data in Google Sheets; designed a 12-table relational schema in draw.io; built AI-assisted modules for 4-step vehicle/part filtering, OEM search, and image matching; managed domain, hosting, Cloudflare, and Drive/Sheets pipelines.",
          highlights: [
            "Cleaned and standardized e-commerce product/vehicle catalogs in Google Sheets",
            "Designed a 12-table relational data architecture and process flows (draw.io)",
            "Built AI-assisted 4-step vehicle/part filtering, OEM search, and image matching",
            "Managed domain, hosting, Cloudflare, SEO/digital marketing, and Drive/Sheets pipelines"
          ],
          tags: ["E-Commerce", "Marketing & SEO", "Relational Data Model", "draw.io", "Google Sheets"]
        },
        {
          id: "exp-2",
          role: "Project Management Intern (23rd Term)",
          company: "SCA Social / TNC Group",
          location: "Remote",
          period: "05.2025 – 06.2025",
          type: "23rd Term Internship",
          summary:
            "Completed the 23rd Term Project Management Internship supporting process analysis, timeline/resource planning, and data-driven project delivery; completed trainings in AI, data science, project management, and IT law.",
          highlights: [
            "Supported process analysis, timeline/resource planning, and delivery tracking",
            "Completed structured trainings in AI, data science, and IT law"
          ],
          tags: ["Process Analysis", "Project Management", "Resource Planning", "AI & Data Science"]
        },
        {
          id: "exp-3",
          role: "Store Associate",
          company: "BİM Birleşik Mağazalar A.Ş.",
          location: "Istanbul",
          period: "05.2025 – 10.2025 · 07.2023 – 09.2023",
          type: "Retail Operations",
          summary:
            "Managed daily inventory tracking, stock rotation, shelf organization, and store operations.",
          highlights: [
            "Executed daily inventory tracking and disciplined stock rotation",
            "Maintained shelf organization and high-tempo store operations"
          ],
          tags: ["Inventory Tracking", "Stock Rotation", "Operations"]
        },
        {
          id: "exp-4",
          role: "Sales Advisor",
          company: "Karaca Züccaciye A.Ş.",
          location: "Istanbul",
          period: "03.2025 – 04.2025",
          type: "Customer & Sales",
          summary:
            "Analyzed customer needs, guided product selection, and supported sales targets.",
          highlights: [
            "Analyzed customer requirements to guide optimal product selection",
            "Contributed consistently toward branch sales targets"
          ],
          tags: ["Needs Analysis", "Customer Relations", "Sales Targets"]
        }
      ]
    },
    education: {
      sectionTitle: "Education",
      sectionSubtitle: "Academic foundation in management information systems and computer programming.",
      items: [
        {
          id: "edu-1",
          school: "Istanbul University",
          degree: "Associate Degree in Computer Programming",
          period: "2024 – Ongoing",
          badge: "Ongoing",
          details: "Deepening software engineering fundamentals, programming logic, algorithms, and database management."
        },
        {
          id: "edu-2",
          school: "Karadeniz Technical University",
          degree: "B.Sc. in Management Information Systems",
          period: "2020 – 2024",
          badge: "GPA: 3.00 / 4.00",
          details: "Core focus on enterprise systems, relational databases, business process modeling, statistics, and decision support."
        }
      ]
    },
    skills: {
      sectionTitle: "Skills & Competencies",
      sectionSubtitle: "AI automation, data & BI tools, ERP operations, and spoken languages.",
      categories: [
        {
          id: "skill-cat-1",
          title: "AI & Workflow Automation",
          icon: "spark",
          items: [
            { name: "AI Agent Workflows", level: "Multi-step Automation & Process Design" },
            { name: "AI-Assisted Data Ops", level: "Cleaning, Matching & Cataloging" },
            { name: "Business & Process Analysis", level: "Requirements & KPI Mapping" }
          ]
        },
        {
          id: "skill-cat-2",
          title: "Data & BI",
          icon: "chart",
          items: [
            { name: "Microsoft Excel", level: "Advanced: PivotTables, Dashboards, Dynamic Formulas" },
            { name: "Power BI", level: "Intermediate: DAX" },
            { name: "Relational Data Modeling", level: "Normalization, Schema Design & Keys" }
          ]
        },
        {
          id: "skill-cat-3",
          title: "Front-End, Database & ERP",
          icon: "layers",
          items: [
            { name: "HTML, CSS & JavaScript", level: "Responsive UI & Static Web Apps" },
            { name: "draw.io", level: "ER Diagrams & Business Process Flows" },
            { name: "SQL", level: "MSSQL, MySQL, Data Querying" },
            { name: "Akınsoft WOLVOX ERP", level: "Enterprise Modules & Workflows" },
            { name: "Python", level: "Basic" },
            { name: "WordPress & Google Sheets", level: "Catalogs, Standardization & Pipelines" }
          ]
        },
        {
          id: "skill-cat-4",
          title: "Languages",
          icon: "globe",
          items: [
            { name: "Turkish", level: "Native" },
            { name: "English", level: "A2 (Elementary — 120h Certified)" },
            { name: "German", level: "A1 (120h Certified)" }
          ]
        }
      ]
    },
    projects: {
      sectionTitle: "Projects",
      sectionSubtitle: "Filterable showcase of AI-assisted data architecture and reporting solutions.",
      allFilterLabel: "All",
      viewPdfLabel: "View PDF",
      downloadPdfLabel: "Download PDF",
      outputLabel: "Key Output",
      emptyState: "No projects match the selected tool filter.",
      items: [
        {
          id: "proj-1",
          title: "ÇataltepeAuto24 – Digital Catalog & Data Architecture (2026)",
          year: "2026",
          category: "AI & Data Architecture",
          summary:
            "End-to-end digital catalog architecture featuring a 12-table relational schema, standardized vehicle/product datasets, and an AI-assisted 4-step OEM & vehicle filtering flow deployed on WordPress.",
          keyOutput: "12-table normalized schema, OEM code search & 4-step interactive part lookup flow.",
          tools: ["WordPress", "Relational Data Model", "Google Sheets", "Cloudflare", "AI Automation"],
          pdfUrl: "./CV/cv.pdf"
        },
        {
          id: "proj-2",
          title: "Excel Income-Expense & Sales Reporting Dashboard",
          year: "2025",
          category: "BI & Reporting",
          summary:
            "Interactive financial and sales reporting workbook built with PivotTables, linked slicers, KPI summary cards, and dynamic lookup formulas for rapid executive review.",
          keyOutput: "Automated monthly income/expense variance tracking with real-time category filtering.",
          tools: ["Excel", "PivotTables", "Data Modeling"],
          pdfUrl: "docs/Excel_Income_Expense_Sales_Dashboard.pdf"
        },
        {
          id: "proj-3",
          title: "Excel Process & Work Tracking Dashboard",
          year: "2025",
          category: "Operations",
          summary:
            "Dynamic operational goal and task progress tracking panel enabling teams to monitor deadlines, completion ratios, workload distribution, and bottleneck statuses.",
          keyOutput: "Unified KPI task tracker with conditional status indicators and progress gauges.",
          tools: ["Excel", "Process Analysis", "Dashboards"],
          pdfUrl: "docs/Excel_Process_Work_Tracking_Dashboard.pdf"
        }
      ]
    },
    certificates: {
      sectionTitle: "Certificates",
      sectionSubtitle: "Verified credentials from BTK Akademi, İSMEK, MEB Halk Eğitimi, and TNC Group.",
      viewPdfLabel: "Certificate PDF",
      items: [
        {
          id: "cert-1",
          title: "Applied Microsoft Power BI",
          issuer: "BTK Akademi",
          year: "14.04.2026",
          category: "BI",
          pdfUrl: "certificates/BTK Akademi/Uygulamalı_Microsoft_Power_BI_Sertifika.pdf"
        },
        {
          id: "cert-2",
          title: "Learning SQL with Applications",
          issuer: "BTK Akademi",
          year: "20.02.2026",
          category: "SQL",
          pdfUrl: "certificates/BTK Akademi/Uygulamalarla_SQL_Öğreniyorum_Sertifika.pdf"
        },
        {
          id: "cert-3",
          title: "Data Analysis with Excel Pivot Tables",
          issuer: "BTK Akademi",
          year: "17.12.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Excel_Pivot_Tablolarla_Veri_Analizi_Sertifika.pdf"
        },
        {
          id: "cert-4",
          title: "Dashboard & Advanced Functions in Excel",
          issuer: "BTK Akademi",
          year: "07.12.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Excel'de_Dashboard_ve_İleri_Fonksiyonlar_Sertifika.pdf"
        },
        {
          id: "cert-5",
          title: "Introduction to Information Technologies",
          issuer: "BTK Akademi",
          year: "25.11.2025",
          category: "IT",
          pdfUrl: "certificates/BTK Akademi/Bilgi_Teknolojilerine_Giriş_Sertifika.pdf"
        },
        {
          id: "cert-6",
          title: "Building an Effective Profile on LinkedIn",
          issuer: "BTK Akademi",
          year: "11.11.2025",
          category: "Career",
          pdfUrl: "certificates/BTK Akademi/LinkedIn'de_Etkili_Profil_Oluşturma_Sertifika.pdf"
        },
        {
          id: "cert-7",
          title: "Project & Risk Management",
          issuer: "BTK Akademi",
          year: "31.08.2025",
          category: "PM",
          pdfUrl: "certificates/BTK Akademi/Proje_ve_Risk_Yönetimi_Sertifika.pdf"
        },
        {
          id: "cert-8",
          title: "Project Management & AI Internship",
          issuer: "Europäisches Bildungsinstitut & TNC Group",
          year: "2025",
          category: "PM & AI",
          pdfUrl: ""
        },
        {
          id: "cert-9",
          title: "Microsoft Excel Fundamentals",
          issuer: "BTK Akademi",
          year: "12.03.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Microsoft Excel Temelleri.pdf"
        },
        {
          id: "cert-10",
          title: "German A1 Level (120 Hours)",
          issuer: "İSMEK / Kartal Halk Eğitimi Merkezi",
          year: "09.02.2025",
          category: "Language",
          pdfUrl: "certificates/İsmek/Almanca A1 Seviyesi.pdf"
        },
        {
          id: "cert-11",
          title: "Web Front-End Development (120 Hours)",
          issuer: "Enstitü İstanbul İSMEK",
          year: "28.11.2024",
          category: "Web",
          pdfUrl: "certificates/İsmek/Web Önyüz Geliştirme (Front End Development) .pdf"
        },
        {
          id: "cert-12",
          title: "English A2 Level — Elementary (120 Hours)",
          issuer: "Enstitü İstanbul İSMEK",
          year: "31.05.2023",
          category: "Language",
          pdfUrl: "certificates/İsmek/İngilizce A2 Seviyesi (Elementary) .pdf"
        },
        {
          id: "cert-13",
          title: "Computer-Aided 2D Drawing (72 Hours)",
          issuer: "MEB Ortahisar Halk Eğitimi Merkezi",
          year: "17.11.2021",
          category: "CAD",
          pdfUrl: "certificates/Halk Eğitim/Bilgisayar Destekli 2 Boyutlu Çizim.pdf"
        },
        {
          id: "cert-14",
          title: "Hygiene Training for Food & Water Sector (8 Hours)",
          issuer: "MEB Kartal Halk Eğitimi Merkezi",
          year: "23.07.2020",
          category: "Compliance",
          pdfUrl: "certificates/Halk Eğitim/Gıda ve Su Sektöründe Çalışanlar İçin Hijyen Eğitimi.pdf"
        }
      ]
    },
    contact: {
      sectionTitle: "Get In Touch",
      sectionSubtitle: "Open to AI Agent Systems, Automation, Business/Data Analyst, and ERP roles.",
      cardTitle: "Let's build intelligent, data-driven workflows.",
      cardText:
        "Reach out directly via email, phone, or connect on LinkedIn and GitHub. You can also download my latest CV directly as a PDF.",
      copyBtn: "Copy Email",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      cvBtn: "Download CV",
      footerNote: "Executive AI & analytics portfolio with bilingual live CMS and standalone admin.html editor."
    },
    toasts: {
      emailCopied: "Email address copied to clipboard!",
      copyFailed: "Could not copy automatically. Please copy manually.",
      themeDark: "Switched to Dark Mode",
      themeLight: "Switched to Light Mode",
      langChanged: "Language switched to English"
    },
    pdfModal: {
      fallbackTitle: "PDF Document Preview",
      fallbackNote:
        "If the PDF does not display in the preview frame, use the Download PDF or Open in New Tab button below.",
      pathLabel: "File Path",
      closeBtn: "Close",
      openNewTab: "Open in New Tab"
    }
  },

  tr: {
    meta: {
      pageTitle: "Eren Şimşir — Yapay Zekâ Ajan Sistemleri & Otomasyon | Veri, İş & ERP Analisti",
      langLabel: "EN",
      langName: "Türkçe"
    },
    nav: {
      overview: "Genel Bakış",
      about: "Hakkımda",
      experience: "Deneyim",
      education: "Eğitim",
      skills: "Yetkinlikler",
      projects: "Projeler",
      certificates: "Sertifikalar",
      contact: "İletişim",
      editBtn: "Portfolyo Verisini Düzenle",
      adminPageBtn: "Tam Düzenleyici (admin.html)",
      backToTop: "Yukarı Çık",
      systemStatus: "AI & Veri Rollerine Açık"
    },
    hero: {
      greeting: "AI Ajan & Analitik Portfolyo",
      availability: "Uygun · İstanbul / Uzaktan",
      quickActions: {
        downloadCv: "CV İndir",
        copyEmail: "E-postayı Kopyala",
        editData: "Portfolyo Verisini Düzenle",
        viewProjects: "Projeleri İncele"
      },
      visualLabel: "Yönetici Özeti",
      visualHint: "Ana Odak & Araçlar",
      visualStats: [
        { label: "Odak", value: "YBS · AI" },
        { label: "Şema", value: "12 Tablo" },
        { label: "Araçlar", value: "ERP · SQL" }
      ],
      metrics: [
        { value: "12", label: "İlişkisel Tablo Modeli", sub: "ÇataltepeAuto24" },
        { value: "4", label: "İş & Staj Deneyimi", sub: "E-Ticaret, PM & Perakende" },
        { value: "14", label: "Sertifika & Belge", sub: "13 Doğrulanmış PDF" },
        { value: "3.00", label: "YBS Lisans GNO", sub: "KTÜ · 4.00 üzerinden" }
      ]
    },
    profile: {
      name: "Eren Şimşir",
      initials: "EŞ",
      role: "YBS (MIS) Mezunu | AI Ajan Sistemleri, Veri & Ön Yüz Analisti",
      roleBadges: [
        "YBS (MIS) Mezunu",
        "AI Ajan Sistemleri",
        "Ön Yüz (HTML/CSS/JS)",
        "Excel & Power BI",
        "ERP & Veri Modelleme"
      ],
      tagline:
        "Yönetim Bilişim Sistemleri (YBS), ilişkisel veri modelleme, ön yüz web geliştirme (HTML, CSS, JavaScript), Excel/Power BI raporlama ve Akınsoft WOLVOX ERP'yi pratik yapay zekâ otomasyonlarıyla birleştiriyorum.",
      location: "İstanbul / Kartal, Türkiye",
      email: "eren_simsir_2001@outlook.com",
      phone: "+90 530 934 02 28",
      website: "https://erensimsir.tr",
      linkedin: "https://www.linkedin.com/in/eren-şimşir-474236215",
      github: "https://github.com/Ereniks",
      cvUrl: "./CV/cv.pdf",
      cvLabel: "cv.pdf"
    },
    about: {
      sectionTitle: "Hakkımda",
      sectionSubtitle: "YBS, ilişkisel veri mimarisi, ERP operasyonları ve özel yapay zekâ ajan iş akışları arasında köprü.",
      lead:
        "Karadeniz Teknik Üniversitesi Yönetim Bilişim Sistemleri (YBS) mezunuyum ve İstanbul Üniversitesi'nde Bilgisayar Programcılığı ön lisans eğitimime devam ediyorum. Kariyer odağım yapay zekâ ajan sistemleri, iş akışı otomasyonu ve veri odaklı kurumsal çözümler geliştirmektir.",
      paragraphs: [
        "Temel hedefim; yapılandırılmış iş verileriyle doğrudan konuşan, tekrarlayan operasyonel darboğazları ortadan kaldıran ve kanıta dayalı karar almayı hızlandıran çok adımlı AI ajan iş akışları tasarlamaktır.",
        "İlişkisel veri modelleme, SQL (MSSQL, MySQL), ileri düzey Microsoft Excel, Power BI (DAX) ve Akınsoft WOLVOX ERP yetkinliklerimi özel yapay zekâ destekli otomasyonlarla birleştirerek operasyonel ihtiyaçları ölçeklenebilir kurumsal sistemlere dönüştürüyorum."
      ],
      highlights: [
        {
          icon: "spark",
          title: "AI Ajan Sistemleri & Otomasyon",
          description: "Veri temizleme, görsel eşleştirme, akıllı kataloglama ve süreç orkestrasyonu için çok adımlı AI ajan akışları."
        },
        {
          icon: "database",
          title: "İlişkisel Veri Mimarisi",
          description: "Normalize edilmiş çok tablolu şemalar, standart referans yapıları ve hızlı OEM/ürün sorgu hatları."
        },
        {
          icon: "layers",
          title: "ERP & Kurumsal Operasyonlar",
          description: "İş süreçlerini haritalama, stok ve satış operasyonlarını hizalama ve Akınsoft WOLVOX ERP entegrasyonu."
        },
        {
          icon: "chart",
          title: "BI & Yönetici Analitiği",
          description: "Etkileşimli PivotTable panoları, DAX destekli Power BI raporları ve gerçek zamanlı KPI takip ekranları."
        }
      ]
    },
    experience: {
      sectionTitle: "Deneyim",
      sectionSubtitle: "Yapay zekâ destekli veri operasyonları, proje yönetimi ve saha perakende deneyimi zaman çizelgesi.",
      items: [
        {
          id: "exp-1",
          role: "Dijital Operasyon, E-Ticaret ve Veri Uzmanı",
          company: "Ader Motors Otomotiv (ÇataltepeAuto24)",
          location: "İstanbul",
          period: "10.2026 – 12.2026",
          type: "E-Ticaret & Pazarlama",
          summary:
            "E-ticaret katalog standartlaştırma, pazarlama/SEO iş akışları ve veri operasyonlarını yönetti: Google Sheets üzerinde ürün/araç verilerini temizledi; draw.io ile 12 tablolu ilişkisel şema tasarladı; 4 adımlı araç/parça filtreleme, OEM arama ve görsel eşleştirme modülleri kurdu; domain, hosting, Cloudflare ve Drive/Sheets süreçlerini yönetti.",
          highlights: [
            "Google Sheets üzerinde e-ticaret ürün ve araç katalog verilerini standartlaştırdı",
            "draw.io ile 12 tablolu ilişkisel veri mimarisi ve süreç akışları tasarladı",
            "4 adımlı araç/parça filtreleme, OEM arama ve görsel eşleştirme modülleri kurdu",
            "Domain, hosting, Cloudflare, SEO/dijital pazarlama ve Drive/Sheets akışlarını yönetti"
          ],
          tags: ["E-Ticaret", "Pazarlama & SEO", "İlişkisel Veri Modeli", "draw.io", "Google Sheets"]
        },
        {
          id: "exp-2",
          role: "Proje Yönetimi Stajyeri (23. Dönem)",
          company: "SCA Social / TNC Group",
          location: "Uzaktan",
          period: "05.2025 – 06.2025",
          type: "23. Dönem Stajı",
          summary:
            "23. Dönem Proje Yönetimi Stajı kapsamında süreç analizi, zaman/kaynak planlaması ve veri odaklı proje teslimatına destek verdi; yapay zekâ, veri bilimi, proje yönetimi ve bilişim hukuku eğitimlerini tamamladı.",
          highlights: [
            "Süreç analizi, zaman/kaynak planlaması ve teslimat takibine destek oldu",
            "Yapay zekâ, veri bilimi ve bilişim hukuku eğitimlerini başarıyla tamamladı"
          ],
          tags: ["Süreç Analizi", "Proje Yönetimi", "Kaynak Planlama", "AI & Veri Bilimi"]
        },
        {
          id: "exp-3",
          role: "Mağaza Personeli",
          company: "BİM Birleşik Mağazalar A.Ş.",
          location: "İstanbul",
          period: "05.2025 – 10.2025 · 07.2023 – 09.2023",
          type: "Perakende Operasyonları",
          summary:
            "Günlük envanter takibi, stok rotasyonu, raf düzeni ve mağaza operasyonlarını yönetti.",
          highlights: [
            "Günlük envanter takibi ve düzenli stok rotasyonu uyguladı",
            "Raf düzenini ve yüksek tempolu mağaza operasyonlarını sürdürdü"
          ],
          tags: ["Envanter Takibi", "Stok Rotasyonu", "Operasyon"]
        },
        {
          id: "exp-4",
          role: "Satış Danışmanı",
          company: "Karaca Züccaciye A.Ş.",
          location: "İstanbul",
          period: "03.2025 – 04.2025",
          type: "Müşteri & Satış",
          summary:
            "Müşteri ihtiyaçlarını analiz etti, ürün seçimine rehberlik etti ve satış hedeflerini destekledi.",
          highlights: [
            "Müşteri ihtiyaçlarını analiz ederek doğru ürün seçimine yönlendirdi",
            "Şube satış hedeflerine düzenli katkı sağladı"
          ],
          tags: ["İhtiyaç Analizi", "Müşteri İlişkileri", "Satış Hedefleri"]
        }
      ]
    },
    education: {
      sectionTitle: "Eğitim",
      sectionSubtitle: "Yönetim bilişim sistemleri ve bilgisayar programcılığı akademik temeli.",
      items: [
        {
          id: "edu-1",
          school: "İstanbul Üniversitesi",
          degree: "Bilgisayar Programcılığı Ön Lisans",
          period: "2024 – Devam Ediyor",
          badge: "Devam Ediyor",
          details: "Yazılım geliştirme temelleri, programlama mantığı, algoritmalar ve veritabanı yönetimi."
        },
        {
          id: "edu-2",
          school: "Karadeniz Teknik Üniversitesi",
          degree: "Yönetim Bilişim Sistemleri Lisans (YBS)",
          period: "2020 – 2024",
          badge: "GNO: 3.00 / 4.00",
          details: "Kurumsal sistemler, ilişkisel veritabanları, iş süreci modelleme, istatistik ve karar destek odaklı eğitim."
        }
      ]
    },
    skills: {
      sectionTitle: "Yetkinlikler",
      sectionSubtitle: "Yapay zekâ otomasyonu, veri & BI araçları, ERP operasyonları ve yabancı diller.",
      categories: [
        {
          id: "skill-cat-1",
          title: "AI & İş Akışı Otomasyonu",
          icon: "spark",
          items: [
            { name: "AI Ajan İş Akışları", level: "Çok Adımlı Otomasyon & Süreç Tasarımı" },
            { name: "AI Destekli Veri Operasyonları", level: "Temizleme, Eşleştirme & Kataloglama" },
            { name: "İş ve Süreç Analizi", level: "Gereksinim & KPI Haritalama" }
          ]
        },
        {
          id: "skill-cat-2",
          title: "Veri & BI",
          icon: "chart",
          items: [
            { name: "Microsoft Excel", level: "İleri: PivotTable, Dashboard, Dinamik Formüller" },
            { name: "Power BI", level: "Orta: DAX" },
            { name: "İlişkisel Veri Modelleme", level: "Normalizasyon, Şema Tasarımı & Anahtarlar" }
          ]
        },
        {
          id: "skill-cat-3",
          title: "Ön Yüz, Veritabanı & ERP",
          icon: "layers",
          items: [
            { name: "HTML, CSS & JavaScript", level: "Duyarlı Arayüz & Statik Web Uygulamaları" },
            { name: "draw.io", level: "ER Diyagramları & İş Süreci Akışları" },
            { name: "SQL", level: "MSSQL, MySQL, Veri Sorgulama" },
            { name: "Akınsoft WOLVOX ERP", level: "Kurumsal Modüller & İş Akışları" },
            { name: "Python", level: "Temel" },
            { name: "WordPress & Google Sheets", level: "Katalog, Standartlaştırma & Veri Akışları" }
          ]
        },
        {
          id: "skill-cat-4",
          title: "Yabancı Diller",
          icon: "globe",
          items: [
            { name: "Türkçe", level: "Ana Dil" },
            { name: "İngilizce", level: "A2 (Elementary — 120 Saat Sertifikalı)" },
            { name: "Almanca", level: "A1 (120 Saat Sertifikalı)" }
          ]
        }
      ]
    },
    projects: {
      sectionTitle: "Projeler",
      sectionSubtitle: "Araçlara göre filtrelenebilen yapay zekâ destekli veri mimarisi ve raporlama çalışmaları.",
      allFilterLabel: "Tümü",
      viewPdfLabel: "PDF Görüntüle",
      downloadPdfLabel: "PDF İndir",
      outputLabel: "Temel Çıktı",
      emptyState: "Seçili araç filtresine uygun proje bulunamadı.",
      items: [
        {
          id: "proj-1",
          title: "ÇataltepeAuto24 – Dijital Katalog ve Veri Mimarisi (2026)",
          year: "2026",
          category: "AI & Veri Mimarisi",
          summary:
            "12 tablolu ilişkisel şema, standartlaştırılmış araç/ürün veri setleri ve WordPress üzerinde yapay zekâ destekli 4 adımlı OEM & araç filtreleme akışı sunan uçtan uca dijital katalog mimarisi.",
          keyOutput: "12 tablolu normalize şema, OEM kod arama ve 4 adımlı etkileşimli parça bulma akışı.",
          tools: ["WordPress", "İlişkisel Veri Modeli", "Google Sheets", "Cloudflare", "AI Otomasyon"],
          pdfUrl: "CV/cv.pdf"
        },
        {
          id: "proj-2",
          title: "Excel Gelir-Gider ve Satış Raporlama Dashboard'u",
          year: "2025",
          category: "BI & Raporlama",
          summary:
            "PivotTable, bağlantılı dilimleyiciler (slicers), KPI özet kartları ve dinamik formüllerle oluşturulan etkileşimli finansal ve satış raporlama çalışma kitabı.",
          keyOutput: "Gerçek zamanlı kategori filtreli aylık gelir/gider sapma takibi.",
          tools: ["Excel", "PivotTables", "Veri Modelleme"],
          pdfUrl: "docs/Excel_Income_Expense_Sales_Dashboard.pdf"
        },
        {
          id: "proj-3",
          title: "Excel Süreç ve İş Takip Dashboard'u",
          year: "2025",
          category: "Operasyon",
          summary:
            "Ekiplerin teslim tarihlerini, tamamlanma oranlarını, iş yükü dağılımını ve darboğaz durumlarını izlemesini sağlayan dinamik hedef ve görev takip paneli.",
          keyOutput: "Koşullu durum göstergeleri ve ilerleme çubuklarıyla birleşik KPI görev takipçisi.",
          tools: ["Excel", "Süreç Analizi", "Dashboard"],
          pdfUrl: "docs/Excel_Process_Work_Tracking_Dashboard.pdf"
        }
      ]
    },
    certificates: {
      sectionTitle: "Sertifikalar",
      sectionSubtitle: "BTK Akademi, İSMEK, MEB Halk Eğitimi ve TNC Group onaylı belgeler.",
      viewPdfLabel: "Sertifika PDF",
      items: [
        {
          id: "cert-1",
          title: "Uygulamalı Microsoft Power BI",
          issuer: "BTK Akademi",
          year: "14.04.2026",
          category: "BI",
          pdfUrl: "certificates/BTK Akademi/Uygulamalı_Microsoft_Power_BI_Sertifika.pdf"
        },
        {
          id: "cert-2",
          title: "Uygulamalarla SQL Öğreniyorum",
          issuer: "BTK Akademi",
          year: "20.02.2026",
          category: "SQL",
          pdfUrl: "certificates/BTK Akademi/Uygulamalarla_SQL_Öğreniyorum_Sertifika.pdf"
        },
        {
          id: "cert-3",
          title: "Excel Pivot Tablolarla Veri Analizi",
          issuer: "BTK Akademi",
          year: "17.12.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Excel_Pivot_Tablolarla_Veri_Analizi_Sertifika.pdf"
        },
        {
          id: "cert-4",
          title: "Excel'de Dashboard ve İleri Fonksiyonlar",
          issuer: "BTK Akademi",
          year: "07.12.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Excel'de_Dashboard_ve_İleri_Fonksiyonlar_Sertifika.pdf"
        },
        {
          id: "cert-5",
          title: "Bilgi Teknolojilerine Giriş",
          issuer: "BTK Akademi",
          year: "25.11.2025",
          category: "BT",
          pdfUrl: "certificates/BTK Akademi/Bilgi_Teknolojilerine_Giriş_Sertifika.pdf"
        },
        {
          id: "cert-6",
          title: "LinkedIn'de Etkili Profil Oluşturma",
          issuer: "BTK Akademi",
          year: "11.11.2025",
          category: "Kariyer",
          pdfUrl: "certificates/BTK Akademi/LinkedIn'de_Etkili_Profil_Oluşturma_Sertifika.pdf"
        },
        {
          id: "cert-7",
          title: "Proje ve Risk Yönetimi",
          issuer: "BTK Akademi",
          year: "31.08.2025",
          category: "PM",
          pdfUrl: "certificates/BTK Akademi/Proje_ve_Risk_Yönetimi_Sertifika.pdf"
        },
        {
          id: "cert-8",
          title: "Proje Yönetimi ve Yapay Zekâ Stajı",
          issuer: "Europäisches Bildungsinstitut & TNC Group",
          year: "2025",
          category: "PM & AI",
          pdfUrl: ""
        },
        {
          id: "cert-9",
          title: "Microsoft Excel Temelleri",
          issuer: "BTK Akademi",
          year: "12.03.2025",
          category: "Excel",
          pdfUrl: "certificates/BTK Akademi/Microsoft Excel Temelleri.pdf"
        },
        {
          id: "cert-10",
          title: "Almanca A1 Seviyesi (120 Saat)",
          issuer: "İSMEK / Kartal Halk Eğitimi Merkezi",
          year: "09.02.2025",
          category: "Dil",
          pdfUrl: "certificates/İsmek/Almanca A1 Seviyesi.pdf"
        },
        {
          id: "cert-11",
          title: "Web Önyüz Geliştirme (Front End Development) (120 Saat)",
          issuer: "Enstitü İstanbul İSMEK",
          year: "28.11.2024",
          category: "Web",
          pdfUrl: "certificates/İsmek/Web Önyüz Geliştirme (Front End Development) .pdf"
        },
        {
          id: "cert-12",
          title: "İngilizce A2 Seviyesi — Elementary (120 Saat)",
          issuer: "Enstitü İstanbul İSMEK",
          year: "31.05.2023",
          category: "Dil",
          pdfUrl: "certificates/İsmek/İngilizce A2 Seviyesi (Elementary) .pdf"
        },
        {
          id: "cert-13",
          title: "Bilgisayar Destekli 2 Boyutlu Çizim (72 Saat)",
          issuer: "MEB Ortahisar Halk Eğitimi Merkezi",
          year: "17.11.2021",
          category: "CAD",
          pdfUrl: "certificates/Halk Eğitim/Bilgisayar Destekli 2 Boyutlu Çizim.pdf"
        },
        {
          id: "cert-14",
          title: "Gıda ve Su Sektöründe Çalışanlar İçin Hijyen Eğitimi (8 Saat)",
          issuer: "MEB Kartal Halk Eğitimi Merkezi",
          year: "23.07.2020",
          category: "Uyum",
          pdfUrl: "certificates/Halk Eğitim/Gıda ve Su Sektöründe Çalışanlar İçin Hijyen Eğitimi.pdf"
        }
      ]
    },
    contact: {
      sectionTitle: "İletişim",
      sectionSubtitle: "Yapay Zekâ Ajan Sistemleri, Otomasyon, İş/Veri Analisti ve ERP rollerine açığım.",
      cardTitle: "Akıllı ve veri odaklı iş akışları kuralım.",
      cardText:
        "E-posta veya telefon üzerinden doğrudan ulaşabilir, LinkedIn ve GitHub profillerimden bağlantı kurabilirsiniz. Güncel CV'mi PDF olarak doğrudan indirebilirsiniz.",
      copyBtn: "E-postayı Kopyala",
      emailLabel: "E-posta",
      phoneLabel: "Telefon",
      locationLabel: "Konum",
      cvBtn: "CV İndir",
      footerNote: "Çift dilli canlı içerik yöneticisi ve bağımsız admin.html düzenleyiciye sahip AI & analitik portfolyosu."
    },
    toasts: {
      emailCopied: "E-posta adresi panoya kopyalandı!",
      copyFailed: "Otomatik kopyalanamadı. Lütfen manuel olarak kopyalayın.",
      themeDark: "Koyu Tema aktif edildi",
      themeLight: "Açık Tema aktif edildi",
      langChanged: "Dil Türkçe olarak değiştirildi"
    },
    pdfModal: {
      fallbackTitle: "PDF Belge Önizleme",
      fallbackNote:
        "PDF önizleme çerçevesinde görüntülenemezse aşağıdaki PDF İndir veya Yeni Sekmede Aç düğmelerini kullanın.",
      pathLabel: "Dosya Yolu",
      closeBtn: "Kapat",
      openNewTab: "Yeni Sekmede Aç"
    }
  }
};
