/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MEN3EM PORTFOLIO ENGINE — ZERO-DEPENDENCY VANILLA JS
   Translations, Preloader, Pixel Grid, Services, Scroll Engines & Project Hub
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.documentElement.classList.add('js-active');

// Set to 'assets/cv.pdf' once your CV PDF is added to automatically show the Download CV button.
const CV_URL = null;

let currentLang = localStorage.getItem('lang') || 'en';

const translations = {
    en: {
        logo: "men3em",
        nav_home: "HOME",
        nav_about: "ABOUT",
        nav_work: "WORK",
        nav_services: "SERVICES",
        nav_contact: "CONTACT",

        hero_availability: "Available for Backend & DevOps Roles",
        hero_title_1: "CODE",
        hero_title_2: "INTEGRATE",
        hero_title_3: "SCALE",
        hero_desc: "Software & DevOps Engineer building production-grade backend systems, AWS & Linux infrastructure, full-stack platforms, and real-time automation engines.",
        hero_cta_work: "VIEW PROJECTS",
        hero_cta: "LET'S CONTACT",
        hero_cta_cv: "DOWNLOAD CV",
        scroll_hint: "SCROLL",

        about_label: "{ABOUT ME}",
        about_text: "I'm Abdelmoneim Khaled (Men3em), a Software and DevOps Engineer focused on turning complex ideas into resilient production systems — from Next.js & mobile platforms and FastAPI backends to Linux eBPF/QoS networking, AWS cloud infrastructure, and real-time automation bots.",
        about_cta: "LET'S CONTACT",

        stat_proj: "PRODUCTION PROJECTS",
        stat_users: "ACTIVE USERS",
        stat_alerts: "ALERTS DELIVERED",
        stat_tech: "CORE TECHNOLOGIES",

        tools_label: "{TECHNICAL STACK}",
        skills_title: "Tech Ecosystem",
        skills_subtitle: "A battle-tested ecosystem of backend frameworks, cloud infrastructure, Linux networking tools, and modern web/mobile stacks powering production systems.",
        stack_backend: "Backend & Data",
        stack_devops: "DevOps & Cloud",
        stack_frontend: "Web & Mobile",
        stack_automation: "Automation & Systems",

        work_title: "Latest works",
        work_subtitle: "Real-world production platforms, cloud architectures, and automation engines engineered for reliability and speed.",
        work_more_cases: "ALL 7 CASE STUDIES",
        work_see_all: "SEE ALL 7 PROJECTS",

        work_dao_title: "DAO SCANS — Manga Platform & Android App",
        work_dao_desc: "Production Arabic manga platform (Next.js + Expo Android app) running on a self-hosted VPS with SQLite WAL, Litestream S3 replication, AWS CloudFront signed media, and Caddy.",
        work_dao_m1_lbl: "Platforms",
        work_dao_m1_val: "Web + Android",
        work_dao_m2_lbl: "DB Replication",
        work_dao_m2_val: "10s S3 Sync",
        work_dao_m3_lbl: "Media Delivery",
        work_dao_m3_val: "CloudFront",
        work_dao_m4_lbl: "Services",
        work_dao_m4_val: "5 systemd",

        work_proj2_title: "Tazkarti Monitor — 1s Ticket Alert Engine",
        work_proj2_desc: "Event-driven match monitor on AWS EC2 with 1-second scan cadence, zero idle Neon PostgreSQL queries, owner delay/queue controls, and instant dual-channel Telegram delivery.",
        work_proj2_m1_lbl: "Active Fans Alerted",
        work_proj2_m1_val: "7,000+",
        work_proj2_m2_lbl: "Scan Cadence",
        work_proj2_m2_val: "1.0s",
        work_proj2_m3_lbl: "Alerts Delivered",
        work_proj2_m3_val: "250K+",
        work_proj2_m4_lbl: "Idle DB Queries",
        work_proj2_m4_val: "0 / hr",
        work_proj2_msg1: "Scanning matches every 1.0s (0 idle DB)...",
        work_proj2_msg2: "Alert! Booking open — Sent to VIP & queued for Public",

        work_qos_title: "IntelliQoS — AI Smart Router & QoS Gateway",
        work_qos_desc: "Privacy-first network gateway using Linux eBPF/TC and Zero-DPI PPS traffic analysis to detect gaming & real-time flows, paired with FastAPI, Flutter, Prometheus, Grafana, and Loki.",
        work_qos_m1_lbl: "Kernel Layer",
        work_qos_m1_val: "eBPF / TC",
        work_qos_m2_lbl: "Privacy Model",
        work_qos_m2_val: "Zero-DPI",
        work_qos_m3_lbl: "Observability",
        work_qos_m3_val: "Grafana",
        work_qos_m4_lbl: "IPC Daemon",
        work_qos_m4_val: "Unix Sock",

        work_broost_title: "Broost POS — Restaurant Cashier & Cloud Store",
        work_broost_desc: "Offline-first Python/SQLite desktop POS with 80mm thermal receipt printing, synced in real time with a FastAPI/Neon cloud API and Vercel online ordering storefront.",
        work_broost_m1_lbl: "Receipt Engine",
        work_broost_m1_val: "80mm Thermal",
        work_broost_m2_lbl: "Architecture",
        work_broost_m2_val: "Offline-First",
        work_broost_m3_lbl: "Cloud Sync",
        work_broost_m3_val: "FastAPI",
        work_broost_m4_lbl: "Database",
        work_broost_m4_val: "SQLite+Neon",

        services_label: "{SERVICES}",
        services_title_main: "SERVICE EXPERTISE",
        services_desc_main: "Combining deep backend and Linux infrastructure experience with modern full-stack practices to deliver fast, observable, and scalable systems.",
        services_cta: "LET'S TALK",
        services_discover: "DISCOVER",

        service1_title: "Full-Stack & Mobile",
        service1_desc: "Building fast, resilient web platforms (Next.js, FastAPI, Node.js) and cross-platform mobile apps (React Native / Expo, Flutter).",
        service2_title: "DevOps, Cloud & Linux",
        service2_desc: "Architecting AWS & self-hosted VPS stacks with Docker, Caddy, systemd, Litestream backups, CloudFront CDN, and Prometheus/Grafana observability.",
        service3_title: "Real-Time Automation & Bots",
        service3_desc: "Engineering high-frequency monitoring bots, Telegram alert pipelines, VS Code developer extensions, and custom background workers.",

        collab_sub_label: "Let's Get Started",
        collab_title_main: "LET'S COLLABORATE",
        gate_ready: "Are You Ready?",

        footer_brand_desc: "I design, build, and operate production backend systems, cloud infrastructure, and real-time automation with a focus on reliability and speed.",
        footer_copy_btn: "Copy",
        footer_sub_btn: "Email",
        footer_col_pages: "Pages",
        footer_col_projects: "Projects",
        footer_col_socials: "Socials",
        footer_copy: "© Copyright 2026 | Abdelmoneim Khaled (Men3em) | All rights reserved",
        toast_email_copied: "Email copied to clipboard!"
    },
    ar: {
        logo: "منعم",
        nav_home: "الرئيسية",
        nav_about: "من أنا",
        nav_work: "مشاريعي",
        nav_services: "خدماتي",
        nav_contact: "اتصل بي",

        hero_availability: "متاح لفرص Backend و DevOps والمشاريع الحرة",
        hero_title_1: "برمجة",
        hero_title_2: "تكامل",
        hero_title_3: "توسع",
        hero_desc: "مهندس برمجيات و DevOps أبني أنظمة Backend قوية، بنية سحابية وخوادم Linux، منصات ويب وموبايل متكاملة، ومحركات أتمتة فورية جاهزة للتشغيل الفعلي.",
        hero_cta_work: "استعرض المشاريع",
        hero_cta: "تواصل معي",
        hero_cta_cv: "تحميل السيرة الذاتية",
        scroll_hint: "اسحب للأسفل",

        about_label: "{من أنا}",
        about_text: "أنا عبدالمنعم خالد (منعم)، مهندس برمجيات و DevOps متخصص في تحويل الأفكار المعقدة إلى أنظمة إنتاج حقيقية ومستقرة — من منصات Next.js وتطبيقات الموبايل وخلفيات FastAPI إلى شبكات Linux eBPF/QoS والبنية السحابية على AWS وبوتات الأتمتة الفورية.",
        about_cta: "تواصل معي",

        stat_proj: "مشاريع إنتاج حقيقية",
        stat_users: "مستخدم نشط",
        stat_alerts: "تنبيه فوري مُرسل",
        stat_tech: "تقنية وأداة أساسية",

        tools_label: "{القدرات والتقنيات}",
        skills_title: "المنظومة التقنية",
        skills_subtitle: "منظومة متكاملة من أطر العمل الخلفية، البنية السحابية، أدوات شبكات Linux، وتقنيات الويب والموبايل المجربة في بيئات التشغيل الفعلية.",
        stack_backend: "الخلفية وقواعد البيانات",
        stack_devops: "الـ DevOps والسحابة",
        stack_frontend: "الويب والموبايل",
        stack_automation: "الأتمتة والأنظمة",

        work_title: "أبرز الأعمال",
        work_subtitle: "منصات فعلية، بنية سحابية، ومحركات أتمتة مصممة للسرعة والاعتمادية في التشغيل الحقيقي.",
        work_more_cases: "كل الـ 7 مشاريع",
        work_see_all: "عرض جميع الـ 7 مشاريع",

        work_dao_title: "DAO SCANS — منصة مانجا وتطبيق أندرويد",
        work_dao_desc: "منصة مانجا عربية متكاملة (Next.js + تطبيق أندرويد Expo) تعمل على VPS بقاعدة SQLite WAL ونسخ لحظي Litestream إلى AWS S3 وتوزيع وسائط موقّع عبر CloudFront و Caddy.",
        work_dao_m1_lbl: "المنصات",
        work_dao_m1_val: "ويب + أندرويد",
        work_dao_m2_lbl: "النسخ الاحتياطي",
        work_dao_m2_val: "كل 10 ثوانٍ",
        work_dao_m3_lbl: "توزيع الوسائط",
        work_dao_m3_val: "CloudFront",
        work_dao_m4_lbl: "الخدمات",
        work_dao_m4_val: "5 systemd",

        work_proj2_title: "مراقب تذكرتي — محرك تنبيهات كل ثانية",
        work_proj2_desc: "نظام مراقبة فوري على AWS EC2 يفحص المباريات كل ثانية بدون استعلامات داتابيز وقت الخمول على Neon PostgreSQL، مع لوحة تحكم مالك وإرسال مزدوج فوري ومؤجّل على تيليجرام.",
        work_proj2_m1_lbl: "المشجعين النشطين",
        work_proj2_m1_val: "7,000+",
        work_proj2_m2_lbl: "معدل الفحص",
        work_proj2_m2_val: "1.0 ثانية",
        work_proj2_m3_lbl: "التنبيهات المرسلة",
        work_proj2_m3_val: "+250 ألف",
        work_proj2_m4_lbl: "استعلامات الخمول",
        work_proj2_m4_val: "0 / ساعة",
        work_proj2_msg1: "فحص المباريات كل ثانية (0 استعلامات خمول)...",
        work_proj2_msg2: "تنبيه! فتح الحجز — أُرسل للخاص وجُدول للعام",

        work_qos_title: "IntelliQoS — راوتر ذكي وبوابة جودة شبكة",
        work_qos_desc: "بوابة شبكية تحترم الخصوصية تستخدم Linux eBPF/TC وتحليل Zero-DPI لاكتشاف حزم الألعاب والبث المباشر وإعطائها أولوية تلقائية، مع FastAPI و Flutter و Prometheus و Grafana و Loki.",
        work_qos_m1_lbl: "طبقة النواة",
        work_qos_m1_val: "eBPF / TC",
        work_qos_m2_lbl: "الخصوصية",
        work_qos_m2_val: "Zero-DPI",
        work_qos_m3_lbl: "المراقبة",
        work_qos_m3_val: "Grafana",
        work_qos_m4_lbl: "اتصال الخدمة",
        work_qos_m4_val: "Unix Sock",

        work_broost_title: "Broost POS — نظام كاشير مطعم وطلب أونلاين",
        work_broost_desc: "نظام كاشير سطح مكتب يعمل بدون إنترنت (Python/SQLite) مع طباعة حرارية 80mm، متزامن لحظياً مع خلفية FastAPI/Neon وواجهة طلب وإدارة على Vercel.",
        work_broost_m1_lbl: "الطباعة",
        work_broost_m1_val: "حراري 80mm",
        work_broost_m2_lbl: "المعمارية",
        work_broost_m2_val: "Offline-First",
        work_broost_m3_lbl: "المزامنة",
        work_broost_m3_val: "FastAPI",
        work_broost_m4_lbl: "قواعد البيانات",
        work_broost_m4_val: "SQLite+Neon",

        services_label: "{خدماتي}",
        services_title_main: "خبراتي المهنية",
        services_desc_main: "دمج الخبرة العميقة في الأنظمة الخلفية وبنية Linux والسحابة مع التطوير الشامل لتسليم منتجات سريعة، قابلة للمراقبة، ومستعدة للتوسع.",
        services_cta: "دعنا نتحدث",
        services_discover: "اكتشف",

        service1_title: "تطوير الويب والموبايل",
        service1_desc: "بناء منصات ويب سريعة ومستقرة (Next.js, FastAPI, Node.js) وتطبيقات موبايل متعددة المنصات (React Native / Expo, Flutter).",
        service2_title: "DevOps والسحابة و Linux",
        service2_desc: "تصميم وتشغيل البنية السحابية على AWS و VPS باستخدام Docker و Caddy و systemd و Litestream و CloudFront ومراقبة Prometheus/Grafana.",
        service3_title: "الأتمتة الفورية والبوتات",
        service3_desc: "تطوير بوتات مراقبة فائقة السرعة، خطوط تنبيه تيليجرام، إضافات VS Code للمطورين، وخدمات خلفية مؤتمتة.",

        collab_sub_label: "دعنا نبدأ",
        collab_title_main: "دعنا نتعاون",
        gate_ready: "هل أنت مستعد؟",

        footer_brand_desc: "أقوم بتصميم وبناء وإدارة الأنظمة الخلفية والبنية السحابية ومحركات الأتمتة الفورية مع التركيز على الاعتمادية والسرعة.",
        footer_copy_btn: "نسخ",
        footer_sub_btn: "راسلني",
        footer_col_pages: "الصفحات",
        footer_col_projects: "المشاريع",
        footer_col_socials: "الحسابات",
        footer_copy: "© حقوق النشر 2026 | عبدالمنعم خالد (منعم) | جميع الحقوق محفوظة",
        toast_email_copied: "تم نسخ البريد الإلكتروني!"
    }
};

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const header = document.getElementById('header');
    if (header) header.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
    }

    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

document.addEventListener('DOMContentLoaded', () => {
    applyTranslations(currentLang);

    // Optional CV download button hook
    if (CV_URL) {
        const cvBtn = document.getElementById('cv-download-btn');
        if (cvBtn) {
            cvBtn.href = CV_URL;
            cvBtn.hidden = false;
        }
    }

    // Fast preloader dismiss (never blocks the user for 2s)
    const preloader = document.getElementById('preloader');
    if (preloader) {
        let dismissed = false;
        const dismiss = () => {
            if (dismissed) return;
            dismissed = true;
            document.body.classList.remove('loading');
            setTimeout(() => preloader.remove(), 550);
        };
        if (document.readyState === 'complete') {
            setTimeout(dismiss, 220);
        } else {
            window.addEventListener('load', () => setTimeout(dismiss, 220), { once: true });
            setTimeout(dismiss, 700);
        }
    }

    // Language switch
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            localStorage.setItem('lang', currentLang);
            applyTranslations(currentLang);
        });
    }

    // Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    const emailInput = document.getElementById('contact-email-input');
    if (copyBtn && emailInput) {
        copyBtn.addEventListener('click', async () => {
            const email = emailInput.value;
            try {
                await navigator.clipboard.writeText(email);
            } catch {
                emailInput.select();
                document.execCommand('copy');
            }
            showToast(translations[currentLang].toast_email_copied);
        });
    }

    // Keyboard & click bindings for featured project cards
    document.querySelectorAll('.project-card-premium[data-project-id]').forEach(card => {
        const id = card.getAttribute('data-project-id');
        card.addEventListener('click', () => window.openProjectDetails(id));
        card.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                window.openProjectDetails(id);
            }
        });
    });
});


/* ── 1. FIXED GLASS NAVBAR SCROLL & MOBILE DRAWER ── */
(function() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 40);
        }
    }, { passive: true });

    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        const closeMenu = () => {
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('modal-open');
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            mobileMenu.classList.toggle('active', isOpen);
            document.body.classList.toggle('modal-open', isOpen);
        });

        mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        window.addEventListener('keydown', (ev) => {
            if (ev.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }
})();


/* ── 2. INTERACTIVE PIXEL GRID BACKGROUND ENGINE ── */
(function() {
    const gridContainer = document.getElementById('pixel-grid-container');
    if (!gridContainer) return;

    const columns = gridContainer.querySelectorAll('.pixel-column');
    if (!columns.length) return;

    const pastelColors = ['#dcffe4', '#b0e3ff', '#ffe5f9', '#ffd9a8', '#eadfff', 'transparent'];

    columns.forEach(col => {
        const cellCount = Math.floor(Math.random() * 4) + 6;
        for (let i = 0; i < cellCount; i++) {
            const cellHeight = Math.floor(Math.random() * 15) + 10;
            const cell = document.createElement('div');
            cell.className = 'pixel-cell';
            cell.style.height = `${cellHeight}%`;

            const inner = document.createElement('div');
            inner.className = 'pixel-cell-inner';
            inner.style.backgroundColor = 'transparent';

            cell.appendChild(inner);
            col.appendChild(cell);
        }
    });

    const cellsInner = gridContainer.querySelectorAll('.pixel-cell-inner');
    function triggerColorShift() {
        cellsInner.forEach(cell => {
            if (Math.random() > 0.72) {
                const color = pastelColors[Math.floor(Math.random() * pastelColors.length)];
                cell.style.backgroundColor = color;
                cell.style.transform = `scale(${Math.random() * 0.2 + 0.8})`;
                cell.parentElement.style.opacity = Math.random() * 0.15 + 0.05;
            } else {
                cell.style.backgroundColor = 'transparent';
                cell.style.transform = 'scale(0.9)';
                cell.parentElement.style.opacity = '0';
            }
        });
    }

    triggerColorShift();
    setInterval(triggerColorShift, 2500);
})();


/* ── 3. SCROLL ACTIVE LINK HIGHLIGHT ── */
(function() {
    const links = document.querySelectorAll('.nav-link');
    document.querySelectorAll('section[id]').forEach(sec => {
        new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id));
            }
        }, { threshold: 0.3 }).observe(sec);
    });
})();


/* ── 4. SERVICES ACCORDION & 3D HOLOGRAM STAGE MORPH ENGINE ── */
(function() {
    const srvRows = document.querySelectorAll('.srv-row');
    const holograms = document.querySelectorAll('.stage-hologram');
    const servicesSection = document.getElementById('services');
    if (!srvRows.length || !servicesSection) return;

    let activationTimer = null;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                clearTimeout(activationTimer);
                const target = entry.target;
                activationTimer = setTimeout(() => activateRow(target), 600);
            }
        });
    }, { root: null, rootMargin: '-15% 0px -15% 0px', threshold: 0.4 });

    srvRows.forEach(row => {
        observer.observe(row);
        row.addEventListener('click', () => {
            clearTimeout(activationTimer);
            activateRow(row);
        });
    });

    function activateRow(row) {
        srvRows.forEach(r => r.classList.remove('active'));
        row.classList.add('active');

        const serviceId = row.getAttribute('data-service');
        holograms.forEach(holo => {
            holo.classList.toggle('active', holo.id === `holo-${serviceId}`);
        });
    }
})();


/* ── 5. VANILLA JS PROJECT SHOWCASE DRAWER & ARCHIVE MODAL ── */
(function() {
    const projectsData = [
        {
            id: "dao-scans",
            title: { en: "DAO SCANS", ar: "منصة وتطبيق DAO SCANS" },
            category: { en: "Full-Stack Arabic Manga Platform & Android App", ar: "منصة مانجا عربية متكاملة وتطبيق أندرويد" },
            year: "2026",
            categories: ["Web", "Mobile", "DevOps"],
            tags: ["Next.js", "TypeScript", "SQLite WAL", "Litestream", "AWS S3", "CloudFront", "Caddy", "systemd", "Expo / React Native", "Kotlin"],
            description: {
                en: "A full-scale production Arabic manga reading platform and native Android app. Engineered to run on a dedicated NVMe VPS using SQLite in WAL mode with continuous 10-second Litestream replication to AWS S3, CloudFront signed URLs for protected chapter pages, Caddy automatic HTTPS, and 5 isolated systemd services (web, importer worker, cron, ad-frame, and Litestream).",
                ar: "منصة مانجا عربية متكاملة للإنتاج الفعلي مع تطبيق أندرويد أصلي. مبنية لتعمل على خادم VPS بقرص NVMe باستخدام SQLite WAL مع نسخ احتياطي مستمر كل 10 ثوانٍ عبر Litestream إلى AWS S3، وروابط CloudFront موقّعة لحماية صفحات الفصول، وخادم Caddy بشهادات HTTPS تلقائية، و5 خدمات systemd معزولة."
            },
            features: {
                en: [
                    "Next.js App Router web platform with VIP memberships, Ad-Pass, community discussions, and automated popular manga importer worker.",
                    "Expo / React Native Android app with custom Kotlin native modules (offline chapter downloads, immersive display, and in-app APK updater).",
                    "Zero-downtime VPS architecture: Caddy reverse proxy + NVMe APK streaming + Litestream continuous SQLite-to-S3 backup & restore.",
                    "AWS S3 + CloudFront Origin Access Control (OAC) with RSA signed URLs protecting private chapter assets."
                ],
                ar: [
                    "منصة ويب Next.js App Router متكاملة تشمل عضويات VIP، نظام Ad-Pass، مجتمع قراء، وعامل استيراد تلقائي للمانجا.",
                    "تطبيق أندرويد بـ Expo / React Native مع وحدات Kotlin أصلية (تحميل فصول بدون إنترنت، عرض كامل للشاشة، وتحديث تلقائي للتطبيق).",
                    "معمارية VPS مستقرة: Caddy reverse proxy + بث مباشر للـ APK من NVMe + نسخ مستمر Litestream إلى AWS S3.",
                    "حماية الفصول والوسائط عبر AWS S3 و CloudFront OAC بروابط موقّعة رقمياً."
                ]
            },
            demoUrl: "https://daoscans.com",
            demoLabel: { en: "Visit Live Site", ar: "زيارة الموقع" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال فعلياً" }
        },
        {
            id: "tazkarti",
            title: { en: "TAZKARTI MONITOR", ar: "بوت مراقبة تذكرتي" },
            category: { en: "1-Second Real-Time Ticket Monitor on AWS EC2", ar: "نظام مراقبة فتح حجز التذاكر كل ثانية على AWS EC2" },
            year: "2026",
            categories: ["Automation", "DevOps"],
            tags: ["Python", "PostgreSQL (Neon)", "AWS EC2", "systemd", "Telegram Bot API", "Multi-Threading", "Unit Tests"],
            description: {
                en: "A high-frequency ticket-opening monitor deployed as a hardened systemd service on AWS EC2, targeting Al Ahly, Zamalek, and Egypt national team matches (with automatic exclusion of unrelated fixtures). Built around an event-driven architecture that scans every 1.0s while making zero PostgreSQL queries during idle periods so Neon compute can suspend automatically.",
                ar: "نظام مراقبة فائق السرعة يعمل كخدمة systemd مؤمّنة على AWS EC2 لمتابعة فتح حجز مباريات الأهلي والزمالك ومنتخب مصر. مبني بمعمارية event-driven تفحص كل ثانية بدون أي استعلام على قاعدة بيانات Neon وقت الخمول، مع فصل كامل بين الإرسال الفوري للقناة الخاصة والطابور المؤجّل للقناة العامة."
            },
            features: {
                en: [
                    "1.0s non-overlapping scan loop with adaptive Retry-After backoff and 0 idle database connections across 3,600+ unchanged scans.",
                    "Dual-channel delivery: instant VIP notifications first, followed by a PostgreSQL-backed public queue with configurable 1–10 minute global delay.",
                    "Private owner control panel in Telegram: /delay, /queue (Send Now & Delete buttons), /reschedule, /template preview & save, and automatic health/recovery alerts.",
                    "91 automated unit & live PostgreSQL integration tests verifying concurrency, crash recovery, deduplication, and zero-DB economy."
                ],
                ar: [
                    "فحص كل ثانية بدون تداخل مع backoff ذكي عند الأعطال وصفر استعلامات لقاعدة البيانات في أوقات الخمول.",
                    "إرسال مزدوج: تنبيه فوري للقناة الخاصة أولاً، وجدولة للقناة العامة بتأخير قابل للتعديل من 1 إلى 10 دقائق.",
                    "لوحة تحكم كاملة للمالك عبر تيليجرام: /delay، /queue (أزرار إرسال فوري وحذف)، /reschedule، تعديل القالب، وتنبيهات صحة تلقائية.",
                    "91 اختباراً مؤتمتاً (Unit + PostgreSQL Integration) تضمن عدم تكرار الإشعارات والتعافي الآمن بعد أي توقف."
                ]
            },
            demoUrl: "https://t.me/tazkaarti",
            demoLabel: { en: "Telegram Channel", ar: "قناة تيليجرام" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال فعلياً" }
        },
        {
            id: "intelliqos",
            title: { en: "INTELLIQOS", ar: "بوابة IntelliQoS الذكية" },
            category: { en: "AI Smart Router & Linux eBPF/TC QoS Gateway", ar: "راوتر ذكي وبوابة جودة شبكة بـ Linux eBPF/TC" },
            year: "2026",
            categories: ["DevOps", "Mobile", "AI & Tools"],
            tags: ["Linux eBPF", "TC", "Python", "FastAPI", "PostgreSQL", "Flutter / Dart", "Docker", "Prometheus", "Grafana", "Loki"],
            description: {
                en: "An intelligent network QoS gateway combining a privileged Linux systemd daemon (eBPF, Traffic Control, raw sockets, DNS filtering) with a containerized FastAPI control plane, Flutter client, and full Prometheus/Grafana/Loki observability stack. Classifies gaming and real-time traffic via Zero-DPI packet-rate (PPS) analysis without inspecting user payloads.",
                ar: "بوابة شبكية ذكية لإدارة جودة الخدمة (QoS) تجمع بين خدمة Linux تعمل بـ eBPF و Traffic Control مع خلفية FastAPI داخل Docker وتطبيق Flutter ومنظومة مراقبة كاملة بـ Prometheus و Grafana و Loki. تصنّف حركة الألعاب والبث الحي عبر تحليل معدل الحزم (Zero-DPI) بدون فك تشفير محتوى المستخدم."
            },
            features: {
                en: [
                    "Zero-DPI Traffic Classification: Detects gaming and low-latency streams purely from packet sizes and PPS rates for 100% privacy.",
                    "Split Production Architecture: Host systemd eBPF/TC daemon communicating with the containerized FastAPI API over a read-only Unix socket.",
                    "Full Observability Stack: Docker Compose deployment with PostgreSQL, Nginx, Prometheus metrics, Grafana dashboards, Loki logs, and Alertmanager.",
                    "Cross-platform Flutter/Dart dashboard for device prioritization, bandwidth rules, and live latency telemetry."
                ],
                ar: [
                    "تصنيف Zero-DPI: اكتشاف الألعاب والمكالمات من أحجام الحزم ومعدل PPS فقط لضمان خصوصية 100%.",
                    "معمارية إنتاج مفصولة: Daemon يعمل في host network namespace ويتواصل مع FastAPI عبر Unix Socket آمن.",
                    "منظومة مراقبة متكاملة بـ Docker Compose تشمل PostgreSQL و Nginx و Prometheus و Grafana و Loki و Alertmanager.",
                    "لوحة تحكم Flutter/Dart لتحديد أولوية الأجهزة وقواعد السرعة ومراقبة زمن الاستجابة لحظياً."
                ]
            },
            demoUrl: null,
            githubUrl: null,
            visibilityNote: { en: "Private Architecture Case Study", ar: "دراسة حالة · كود خاص" }
        },
        {
            id: "broost",
            title: { en: "BROOST POS", ar: "نظام كاشير ومتجر Broost POS" },
            category: { en: "Hybrid Restaurant Cashier & Cloud Ordering Platform", ar: "نظام كاشير مطعم هجين ومنصة طلب أونلاين" },
            year: "2026",
            categories: ["Web", "DevOps"],
            tags: ["Python", "FastAPI", "SQLite", "PostgreSQL (Neon)", "Docker", "Railway", "Vercel", "Cloudinary", "80mm Thermal"],
            description: {
                en: "A hybrid restaurant Point-of-Sale and online ordering ecosystem. The cashier desktop app runs offline-first on local SQLite with custom 80mm thermal receipt layouts (Rongta RP350), while automatically syncing menus, order lifecycles, and transfer receipts with a Dockerized FastAPI backend on Railway/Neon and a web storefront/admin on Vercel.",
                ar: "منظومة كاشير وطلب أونلاين هجينة للمطاعم. يعمل برنامج الكاشير محلياً بدون إنترنت على SQLite مع تنسيق مخصص لطابعات الفواتير الحرارية 80mm، ويتزامن تلقائياً مع سيرفر FastAPI على Railway/Neon وواجهة طلب وإدارة على Vercel."
            },
            features: {
                en: [
                    "Offline-First Desktop Cashier: Local SQLite persistence with Windows installer packaging and automatic cloud synchronization.",
                    "Optimized 80mm Thermal Receipt Printing: Clean invoice layouts tailored for Rongta RP350 kitchen and customer receipts.",
                    "Split Cloud Deployment: Vercel storefront/admin, Railway Dockerized FastAPI backend, Neon PostgreSQL, and Cloudinary receipt proofs.",
                    "Complete Order Lifecycle: Live status progression (PREPARING → COMPLETED) with history invoice print-only guardrails."
                ],
                ar: [
                    "كاشير يعمل بدون إنترنت بقاعدة SQLite محلية مع حزمة تثبيت Windows ومزامنة سحابية تلقائية.",
                    "طباعة حرارية 80mm محسّنة لفواتير العملاء والمطبخ على طابعات Rongta RP350.",
                    "نشر سحابي مقسّم: واجهة Vercel، خلفية FastAPI داخل Docker على Railway، قاعدة Neon، وصور تحويلات على Cloudinary.",
                    "دورة حياة كاملة للطلبات مع حماية الفواتير المكتملة وتقييد التعديل بعد الإنهاء."
                ]
            },
            demoUrl: "https://broost-three.vercel.app",
            demoLabel: { en: "Live Storefront", ar: "الموقع المباشر" },
            githubUrl: "https://github.com/men3emkhaled/broost"
        },
        {
            id: "znu",
            title: { en: "ZNU ACADEMIC PORTAL", ar: "البوابة الأكاديمية لجامعة الزقازيق الأهلية" },
            category: { en: "Containerized Full-Stack University Ecosystem", ar: "منصة جامعية متكاملة داخل حاويات Docker" },
            year: "2026",
            categories: ["Web", "Mobile", "DevOps"],
            tags: ["JavaScript", "Node.js", "React", "PostgreSQL", "Docker Compose", "JWT / OAuth", "Mobile App"],
            description: {
                en: "A containerized academic portal built for Zagazig National University serving three distinct role hubs (Admin, Lecturer, and Student) alongside course registration, timetables, quizzes, internship workflows, and localized error handling. The live university deployment is currently private; full source is available on GitHub.",
                ar: "بوابة أكاديمية متكاملة داخل حاويات Docker تخدم ثلاث بوابات رئيسية (الإدارة، أعضاء هيئة التدريس، والطلاب) لإدارة المقررات والجداول والاختبارات وواجهات التدريب. النشر الجامعي المباشر خاص حالياً والكود متاح على GitHub."
            },
            features: {
                en: [
                    "Fully containerized Docker & Docker Compose environments for dev, staging, and production.",
                    "Three role-based portals (Admin, Faculty, Student) with dark-mode polish and user-friendly localized auth handling.",
                    "Automated PostgreSQL schema setup, timetable scheduling, quizzes, and internship management module.",
                    "Accompanied by web and mobile client modules under a single cohesive repository."
                ],
                ar: [
                    "بيئات Docker و Docker Compose كاملة للتطوير والاختبار والإنتاج.",
                    "ثلاث لوحات تحكم حسب الصلاحية (إدارة، محاضر، طالب) مع دعم الوضع الليلي ورسائل خطأ واضحة.",
                    "تهيئة تلقائية لقاعدة PostgreSQL وإدارة الجداول الدراسية والاختبارات والتدريب الصيفي.",
                    "تطبيقات ويب وموبايل متكاملة ضمن منظومة واحدة."
                ]
            },
            demoUrl: null,
            githubUrl: "https://github.com/men3emkhaled/academic-portal",
            visibilityNote: { en: "Private University Deployment · Open Source", ar: "النشر الجامعي خاص · الكود مفتوح" }
        },
        {
            id: "agent-assistant",
            title: { en: "AGENT ASSISTANT", ar: "إضافة Agent Assistant لـ VS Code" },
            category: { en: "AI Expert Personas & Quota Management VS Code Extension", ar: "إضافة VS Code لإدارة حسابات ومهارات الذكاء الاصطناعي" },
            year: "2026",
            categories: ["AI & Tools", "Automation"],
            tags: ["TypeScript", "VS Code API", "Open VSX", "AI Agents", "Prompt Skills", "Developer Tools"],
            description: {
                en: "A published Open VSX extension built for AI-assisted engineering workflows. Manages multiple AI accounts and balances directly from the VS Code sidebar and injects persistent expert skills across GEMINI.md, CLAUDE.md, and .cursorrules.",
                ar: "إضافة منشورة على متجر Open VSX لتنظيم وتسريع التطوير بمساعدة الذكاء الاصطناعي. تدير الحسابات والأرصدة من الشريط الجانبي لـ VS Code وتحقن مهارات الخبراء تلقائياً في GEMINI.md و CLAUDE.md و .cursorrules."
            },
            features: {
                en: [
                    "Published on Open VSX with a built-in skills marketplace and custom project skills manager.",
                    "Persistent instruction injection into GEMINI.md, CLAUDE.md, .cursorrules, and workspace settings.",
                    "Real-time multi-account status tracking and one-click switching inside VS Code.",
                    "Automatic skill restoration on editor startup with sub-50ms file updates."
                ],
                ar: [
                    "منشورة رسمياً على Open VSX مع متجر مهارات ومدير مهارات مخصص لكل مشروع.",
                    "حقن تلقائي ومستمر للتعليمات في GEMINI.md و CLAUDE.md و .cursorrules.",
                    "متابعة فورية لعدة حسابات والتبديل بينها بنقرة واحدة داخل VS Code.",
                    "استعادة تلقائية للمهارات عند فتح المحرر بدون تدخل يدوي."
                ]
            },
            demoUrl: "https://open-vsx.org/extension/Men3emkhaled/agent-assistant",
            demoLabel: { en: "Open VSX Marketplace", ar: "متجر Open VSX" },
            githubUrl: "https://github.com/men3emkhaled/agent-assistant-extension"
        },
        {
            id: "socialdownloader",
            title: { en: "SOCIAL DOWNLOADER BOT", ar: "بوت تحميل فيديوهات السوشيال ميديا" },
            category: { en: "High-Speed yt-dlp Telegram Media Bot", ar: "بوت تيليجرام سريع لتحميل الوسائط بـ yt-dlp" },
            year: "2026",
            categories: ["Automation", "DevOps"],
            tags: ["Python", "Telegram Bot", "yt-dlp", "Docker", "PostgreSQL (Neon)", "Railway"],
            description: {
                en: "A lightweight, containerized Telegram bot for downloading videos across Facebook, TikTok, Instagram, and 1,000+ yt-dlp supported sites, featuring automatic post-send file cleanup and Neon PostgreSQL user tracking.",
                ar: "بوت تيليجرام خفيف داخل Docker لتحميل الفيديوهات من فيسبوك وتيك توك وإنستجرام وأكثر من 1000 موقع عبر yt-dlp، مع حذف تلقائي فوري للملفات بعد الإرسال وحفظ المستخدمين في Neon PostgreSQL."
            },
            features: {
                en: [
                    "Broad platform coverage powered by yt-dlp with clean Docker packaging.",
                    "Automatic post-delivery file cleanup keeping container disk usage near zero.",
                    "Neon PostgreSQL persistence for user management and usage statistics.",
                    "Optimized for low-memory Railway & VPS container deployments."
                ],
                ar: [
                    "دعم واسع للمنصات بفضل yt-dlp مع تغليف Docker جاهز للنشر.",
                    "مسح تلقائي للملفات بعد الإرسال مباشرة للحفاظ على مساحة الخادم.",
                    "تخزين بيانات المستخدمين والإحصائيات في قاعدة Neon PostgreSQL.",
                    "خفيف جداً ومهيأ للتشغيل على Railway أو أي VPS."
                ]
            },
            demoUrl: null,
            githubUrl: "https://github.com/men3emkhaled/socialdownloader"
        }
    ];

    const filterTabs = [
        { id: "All", en: "All", ar: "الكل" },
        { id: "Web", en: "Web", ar: "مواقع" },
        { id: "Mobile", en: "Mobile", ar: "تطبيقات" },
        { id: "DevOps", en: "DevOps & Cloud", ar: "سحابة و DevOps" },
        { id: "Automation", en: "Automation", ar: "أتمتة وبوتات" },
        { id: "AI & Tools", en: "AI & Tools", ar: "ذكاء وأدوات" }
    ];

    const rootEl = document.getElementById('project-hub-root');
    if (!rootEl) return;

    const state = {
        activeProject: null,
        showArchive: false,
        searchQuery: "",
        activeFilter: "All"
    };

    function closeAll() {
        history.pushState("", document.title, window.location.pathname + window.location.search);
        state.activeProject = null;
        state.showArchive = false;
        document.body.classList.remove('modal-open');
        render();
    }

    function getFilteredProjects() {
        const q = state.searchQuery.trim().toLowerCase();
        return projectsData.filter(p => {
            const matchesFilter = state.activeFilter === "All" || p.categories.includes(state.activeFilter);
            if (!matchesFilter) return false;
            if (!q) return true;
            return (
                p.title.en.toLowerCase().includes(q) ||
                p.title.ar.toLowerCase().includes(q) ||
                p.category.en.toLowerCase().includes(q) ||
                p.category.ar.toLowerCase().includes(q) ||
                p.tags.some(t => t.toLowerCase().includes(q))
            );
        });
    }

    function countForTab(tabId) {
        if (tabId === "All") return projectsData.length;
        return projectsData.filter(p => p.categories.includes(tabId)).length;
    }

    function render() {
        const lang = currentLang;

        if (state.activeProject) {
            const proj = state.activeProject;
            const actionsHtml = [];
            if (proj.demoUrl) {
                const demoText = (proj.demoLabel && proj.demoLabel[lang]) || (lang === 'ar' ? 'رابط العرض' : 'Live Demo');
                actionsHtml.push(
                    `<a href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="pixel-btn">${escapeHtml(demoText)}<span class="btn-arrow"> ↗</span></a>`
                );
            }
            if (proj.githubUrl) {
                actionsHtml.push(
                    `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="pixel-btn btn-outline">GitHub<span class="btn-arrow"> ↗</span></a>`
                );
            }
            if (proj.visibilityNote) {
                actionsHtml.push(
                    `<span class="drawer-visibility-badge">${escapeHtml(proj.visibilityNote[lang])}</span>`
                );
            }

            rootEl.innerHTML = `
                <div class="hub-overlay active" role="dialog" aria-modal="true" aria-label="${escapeHtml(proj.title[lang])}">
                    <div class="hub-bg" data-close-hub></div>
                    <div class="drawer-container">
                        <div class="drawer-header">
                            <div>
                                <h2 class="drawer-title">${escapeHtml(proj.title[lang])}</h2>
                                <p class="drawer-subtitle">${escapeHtml(proj.category[lang])}</p>
                            </div>
                            <button type="button" class="drawer-close" data-close-hub aria-label="Close">✕</button>
                        </div>
                        <div class="drawer-body">
                            <div class="drawer-tags">
                                ${proj.tags.map(t => `<span class="drawer-tag">${escapeHtml(t)}</span>`).join('')}
                            </div>
                            <p class="drawer-desc">${escapeHtml(proj.description[lang])}</p>
                            <h3 class="drawer-features-title">${lang === 'ar' ? 'الميزات والمعمارية' : 'Key Architecture & Capabilities'}</h3>
                            <ul class="drawer-features-list">
                                ${proj.features[lang].map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                            </ul>
                            <div class="drawer-actions">
                                ${actionsHtml.join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            bindCommonHandlers();
            return;
        }

        if (state.showArchive) {
            const filtered = getFilteredProjects();
            const listHtml = filtered.length
                ? filtered.map(p => `
                    <button type="button" class="archive-row-item" data-open-project="${escapeHtml(p.id)}">
                        <span class="archive-row-left">
                            <span class="archive-row-title">${escapeHtml(p.title[lang])}</span>
                            <span class="archive-row-subtitle">${escapeHtml(p.category[lang])}</span>
                        </span>
                        <span class="archive-row-right">${p.demoUrl ? '● LIVE · ' : '● '}${escapeHtml(p.year)}</span>
                    </button>
                `).join('')
                : `<div class="archive-empty">${lang === 'ar' ? 'لا توجد مشاريع مطابقة للبحث.' : 'No matching projects found.'}</div>`;

            rootEl.innerHTML = `
                <div class="hub-overlay active" role="dialog" aria-modal="true" aria-label="${lang === 'ar' ? 'أرشيف المشاريع' : 'Project Archive'}">
                    <div class="hub-bg" data-close-hub></div>
                    <div class="archive-modal">
                        <div class="archive-header">
                            <h2 class="drawer-title">${lang === 'ar' ? 'أرشيف المشاريع' : 'Project Archive'} (${filtered.length})</h2>
                            <button type="button" class="drawer-close" data-close-hub aria-label="Close">✕</button>
                        </div>
                        <div class="archive-search-container">
                            <input type="text" id="archive-search-input" class="archive-search-input"
                                placeholder="${lang === 'ar' ? 'ابحث عن مشروع أو تقنية...' : 'Search project, tech or tool...'}"
                                value="${escapeHtml(state.searchQuery)}">
                            <div class="drawer-tags archive-filter-tabs">
                                ${filterTabs.map(tab => `
                                    <button type="button" class="drawer-tag filter-tab-btn ${state.activeFilter === tab.id ? 'active' : ''}" data-filter-tab="${escapeHtml(tab.id)}">
                                        ${escapeHtml(tab[lang])} <span class="tab-count">${countForTab(tab.id)}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                        <div class="archive-body">
                            <div class="archive-list">${listHtml}</div>
                        </div>
                    </div>
                </div>
            `;

            bindCommonHandlers();
            const searchInput = document.getElementById('archive-search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (ev) => {
                    const pos = ev.target.selectionStart;
                    state.searchQuery = ev.target.value;
                    render();
                    const fresh = document.getElementById('archive-search-input');
                    if (fresh) {
                        fresh.focus();
                        fresh.setSelectionRange(pos, pos);
                    }
                });
            }
            rootEl.querySelectorAll('[data-filter-tab]').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.activeFilter = btn.getAttribute('data-filter-tab');
                    window.location.hash = `#/works?filter=${encodeURIComponent(state.activeFilter)}`;
                });
            });
            rootEl.querySelectorAll('[data-open-project]').forEach(row => {
                row.addEventListener('click', () => {
                    window.location.hash = `#/project/${row.getAttribute('data-open-project')}`;
                });
            });
            return;
        }

        rootEl.innerHTML = '';
    }

    function bindCommonHandlers() {
        rootEl.querySelectorAll('[data-close-hub]').forEach(el => {
            el.addEventListener('click', closeAll);
        });
    }

    function handleHash() {
        const hash = window.location.hash;
        if (hash.startsWith("#/project/")) {
            const id = hash.replace("#/project/", "");
            const found = projectsData.find(p => p.id === id);
            if (found) {
                state.activeProject = found;
                state.showArchive = false;
                document.body.classList.add('modal-open');
                render();
                return;
            }
        } else if (hash.startsWith("#/works")) {
            state.showArchive = true;
            state.activeProject = null;
            const parts = hash.split("?filter=");
            const requested = parts.length > 1 ? decodeURIComponent(parts[1]) : "All";
            state.activeFilter = filterTabs.some(t => t.id === requested) ? requested : "All";
            document.body.classList.add('modal-open');
            render();
            return;
        }
        state.activeProject = null;
        state.showArchive = false;
        document.body.classList.remove('modal-open');
        render();
    }

    window.addEventListener('hashchange', handleHash);
    window.addEventListener('langchange', () => {
        if (state.activeProject || state.showArchive) render();
    });
    window.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && (state.activeProject || state.showArchive)) {
            closeAll();
        }
    });

    window.openProjectDetails = (id) => {
        window.location.hash = `#/project/${id}`;
    };
    window.openAllWorks = () => {
        window.location.hash = `#/works`;
    };
    window.openWorksWithFilter = (filter) => {
        window.location.hash = `#/works?filter=${encodeURIComponent(filter)}`;
    };

    handleHash();
})();


/* ── 6. SCROLL REVEAL COLLAB GATE ENGINE ── */
(function() {
    const wrapper = document.querySelector('.contact-scroll-wrapper');
    const gateLeft = document.querySelector('.gate-left');
    const gateRight = document.querySelector('.gate-right');
    const gateContent = document.querySelector('.gate-content');
    if (!wrapper || !gateLeft || !gateRight || !gateContent) return;

    function updateGate() {
        if (window.innerWidth <= 991) {
            gateContent.style.opacity = '';
            gateContent.style.transform = '';
            gateLeft.style.transform = '';
            gateRight.style.transform = '';
            gateLeft.style.opacity = '';
            gateRight.style.opacity = '';
            return;
        }

        const totalHeight = wrapper.getBoundingClientRect().height;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollRange = totalHeight - window.innerHeight;
        if (scrollRange <= 0) return;

        const progress = Math.max(0, Math.min(1, (scrollTop - wrapper.offsetTop) / scrollRange));

        if (progress < 0.45) {
            gateContent.style.opacity = '1';
            gateContent.style.transform = 'scale(1)';
            gateLeft.style.transform = 'translateX(0)';
            gateRight.style.transform = 'translateX(0)';
            gateLeft.style.opacity = '1';
            gateRight.style.opacity = '1';
        } else if (progress < 0.95) {
            const textProg = Math.max(0, Math.min(1, (progress - 0.45) / 0.2));
            gateContent.style.opacity = (1 - textProg).toString();
            gateContent.style.transform = `scale(${1 - textProg * 0.1})`;

            const splitProg = Math.max(0, Math.min(1, (progress - 0.55) / 0.4));
            gateLeft.style.transform = `translateX(${-splitProg * 101}%)`;
            gateRight.style.transform = `translateX(${splitProg * 101}%)`;

            const fadeOut = Math.max(0, Math.min(1, (progress - 0.75) / 0.2));
            gateLeft.style.opacity = (1 - fadeOut * 0.5).toString();
            gateRight.style.opacity = (1 - fadeOut * 0.5).toString();
        } else {
            gateContent.style.opacity = '0';
            gateLeft.style.transform = 'translateX(-101%)';
            gateRight.style.transform = 'translateX(101%)';
            gateLeft.style.opacity = '0';
            gateRight.style.opacity = '0';
        }
    }

    window.addEventListener('scroll', updateGate, { passive: true });
    window.addEventListener('resize', updateGate);
    setTimeout(updateGate, 100);
})();


/* ── 7. SCROLL REVEAL CATEGORY CAROUSEL ENGINE ── */
(function() {
    const wrapper = document.querySelector('.skills-scroll-wrapper');
    const slides = document.querySelectorAll('.skills-section .stack-slide');
    if (!wrapper || !slides.length) return;

    function updateSkillsAnimation() {
        if (window.innerWidth <= 991) {
            slides.forEach(slide => slide.classList.add('active'));
            return;
        }

        const totalHeight = wrapper.getBoundingClientRect().height;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollRange = totalHeight - window.innerHeight;
        if (scrollRange <= 0) return;

        const progress = Math.max(0, Math.min(1, (scrollTop - wrapper.offsetTop) / scrollRange));
        const activeIndex = Math.min(slides.length - 1, Math.floor(progress * slides.length));

        slides.forEach((slide, i) => slide.classList.toggle('active', i === activeIndex));
    }

    window.addEventListener('scroll', updateSkillsAnimation, { passive: true });
    window.addEventListener('resize', updateSkillsAnimation);
    setTimeout(updateSkillsAnimation, 100);
})();


/* ── 8. SCROLL REVEAL SEQUENTIAL STAT CARDS ENGINE ── */
(function() {
    const wrapper = document.querySelector('.about-scroll-wrapper');
    const cards = document.querySelectorAll('.about-section .stat-card');
    if (!wrapper || !cards.length) return;

    const ranges = [
        { start: 0.1, end: 0.3 },
        { start: 0.3, end: 0.5 },
        { start: 0.5, end: 0.7 },
        { start: 0.7, end: 0.9 }
    ];
    const animatedCards = Array(cards.length).fill(false);

    function formatStat(el, value) {
        const suffix = el.getAttribute('data-suffix') || '+';
        return `${value}${suffix}`;
    }

    function updateStatsAnimation() {
        if (window.innerWidth <= 991) {
            cards.forEach((card, i) => {
                card.style.opacity = '';
                card.style.transform = '';
                const numEl = card.querySelector('.stat-number');
                if (numEl && !animatedCards[i]) {
                    animatedCards[i] = true;
                    numEl.textContent = formatStat(numEl, numEl.getAttribute('data-t'));
                }
            });
            return;
        }

        const totalHeight = wrapper.getBoundingClientRect().height;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollRange = totalHeight - window.innerHeight;
        if (scrollRange <= 0) return;

        const progress = Math.max(0, Math.min(1, (scrollTop - wrapper.offsetTop) / scrollRange));

        cards.forEach((card, i) => {
            const range = ranges[i];
            const cardProg = Math.max(0, Math.min(1, (progress - range.start) / (range.end - range.start)));
            const eased = cardProg * cardProg * (3 - 2 * cardProg);

            card.style.opacity = eased.toString();
            card.style.transform = `translateY(${(1 - eased) * 45}px)`;

            if (cardProg > 0.05 && !animatedCards[i]) {
                animatedCards[i] = true;
                const numEl = card.querySelector('.stat-number');
                if (numEl) {
                    const target = parseInt(numEl.getAttribute('data-t'), 10);
                    const startTime = performance.now();
                    const duration = 1100;

                    function tick(now) {
                        const prog = Math.min((now - startTime) / duration, 1);
                        const easeNum = prog * (2 - prog);
                        numEl.textContent = formatStat(numEl, Math.floor(easeNum * target));
                        if (prog < 1) {
                            requestAnimationFrame(tick);
                        } else {
                            numEl.textContent = formatStat(numEl, target);
                        }
                    }
                    requestAnimationFrame(tick);
                }
            }
        });
    }

    window.addEventListener('scroll', updateStatsAnimation, { passive: true });
    window.addEventListener('resize', updateStatsAnimation);
    setTimeout(updateStatsAnimation, 100);
})();
