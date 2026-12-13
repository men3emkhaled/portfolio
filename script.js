// Set to 'assets/cv.pdf' once your CV PDF is added to automatically show the Download CV button.
const CV_URL = null;

let currentLang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';

const translations = {
    en: {
        logo: "men3em",
        nav_home: "Home",
        nav_about: "About me",
        nav_work: "Projects",
        nav_services: "Services",
        nav_contact: "Contact",
        hero_availability: "Available for work",
        given_name: "Abdelmoneim",
        family_name: "Khaled",
        hero_role: "Cloud & DevOps Engineer",
        hero_desc: "I architect hybrid cloud & Linux production systems — combining AWS (EC2, S3, CloudFront), containerized backends, and kernel-level networking for speed and lean infrastructure costs.",
        hero_cta_work: "View projects",
        hero_cta: "Get in touch",
        hero_cta_cv: "DOWNLOAD CV",
        figure_caption: "DAO SCANS hybrid-cloud architecture",
        about_text: "I’m Men3em, a Cloud & DevOps Engineer based in Egypt. I don’t just write backend services — I architect the entire production stack behind them: hybrid VPS + AWS S3/CloudFront delivery for DAO SCANS, Linux eBPF/TC traffic shaping in IntelliQoS, and event-driven AWS EC2 engines engineered for high speed and low cloud cost.",
        tools_label: "Tools I use",
        stack_cloud: "Infrastructure",
        stack_deploy: "Deployment",
        stack_observe: "Monitoring",
        stack_backend: "Backend & data",
        stack_frontend: "Web & mobile",
        work_title: "Selected projects",
        work_more_cases: "All 7 projects",
        work_dao_cat: "Hybrid Cloud & Full-Stack",
        work_dao_title: "DAO SCANS",
        work_dao_desc: "Hybrid-cloud Arabic manga platform & native Android app combining an NVMe Linux VPS (Next.js, Caddy, 5 systemd services) with AWS S3, CloudFront OAC signed media delivery, and continuous WAL streaming replication.",
        work_dao_m1_lbl: "Architecture",
        work_dao_m1_val: "Hybrid Cloud",
        work_dao_m2_lbl: "Edge & Storage",
        work_dao_m2_val: "S3 + CloudFront",
        work_dao_m3_lbl: "Clients",
        work_dao_m3_val: "Web + Android",
        work_dao_m4_lbl: "Runtime",
        work_dao_m4_val: "5 systemd",
        read_project: "View architecture",
        work_proj2_cat: "AWS & Real-Time Engine",
        work_proj2_title: "Tazkarti Monitor",
        work_proj2_desc: "Event-driven ticket monitoring engine on AWS EC2 scanning every second for 7,000+ fans — decoupled from Neon PostgreSQL so serverless compute scales to zero between events.",
        work_proj2_m1_lbl: "Fans alerted",
        work_proj2_m1_val: "7,000+",
        work_proj2_m2_lbl: "Scan interval",
        work_proj2_m2_val: "1 second",
        work_proj2_m3_lbl: "Alerts delivered",
        work_proj2_m3_val: "250K+",
        work_proj2_m4_lbl: "Idle queries",
        work_proj2_m4_val: "0 / hr",
        monitor_scan: "Python worker · systemd",
        instant_alert: "Immediate alerts",
        queued_alert: "Delayed alerts",
        work_qos_cat: "Linux networking & monitoring",
        work_qos_title: "IntelliQoS",
        work_qos_desc: "I split traffic control between a Linux daemon and a Docker service. The daemon sets traffic priorities using packet sizes and rates. The API reads its data over a Unix socket.",
        work_qos_m1_lbl: "Kernel layer",
        work_qos_m1_val: "eBPF / TC",
        work_qos_m2_lbl: "Packet analysis",
        work_qos_m2_val: "Size and rate",
        work_qos_m3_lbl: "Observability",
        work_qos_m3_val: "Grafana",
        work_qos_m4_lbl: "Log storage",
        work_qos_m4_val: "Loki",
        linux_packets: "Packet classification",
        unix_socket: "Read-only Unix socket",
        qos_observe: "Metrics and dashboards",
        work_broost_cat: "Offline sync & cloud hosting",
        work_broost_title: "Broost POS",
        work_broost_desc: "The restaurant can keep taking orders when the internet drops. I store sales locally in SQLite and sync them with PostgreSQL through a Dockerized FastAPI service on Railway.",
        work_broost_m1_lbl: "Storefront",
        work_broost_m1_val: "Vercel",
        work_broost_m2_lbl: "Local storage",
        work_broost_m2_val: "SQLite",
        work_broost_m3_lbl: "API hosting",
        work_broost_m3_val: "Railway",
        work_broost_m4_lbl: "Cloud database",
        work_broost_m4_val: "Neon",
        offline: "Local register",
        storefront: "Web storefront",
        sync_orders: "Order sync",
        shared_orders: "Cloud database",
        services_title_main: "What I do",
        service2_title: "Hybrid Cloud & DevOps",
        service2_desc: "Architecting production stacks across AWS (EC2, S3, CloudFront) and Linux VPS hosts with Docker, Caddy, systemd, and cost-efficient high availability.",
        service_monitor_title: "Monitoring & alerts",
        service_monitor_desc: "I collect metrics with Prometheus and logs with Loki, then bring them together in Grafana to investigate failures.",
        service3_title: "Automation & background jobs",
        service3_desc: "I build Python workers that schedule notifications, retry failed requests and avoid duplicate messages.",
        service1_title: "Web & mobile backends",
        service1_desc: "I build APIs for web and mobile apps, including offline clients that need to sync when they reconnect.",
        collab_title_main: "Get in touch",
        footer_brand_desc: "Cloud & DevOps Engineer based in Egypt.",
        footer_copy_btn: "Copy",
        footer_sub_btn: "Email",
        footer_col_pages: "Pages",
        footer_col_projects: "Projects",
        footer_col_socials: "Socials",
        footer_copy: "© 2026 Abdelmoneim Khaled",
        toast_email_copied: "Email copied to clipboard!"
    },
    ar: {
        logo: "منعم",
        nav_home: "الرئيسية",
        nav_about: "عنّي",
        nav_work: "شغلي",
        nav_services: "خدماتي",
        nav_contact: "تواصل معايا",
        hero_availability: "متاح لشغل جديد أو مشاريع",
        given_name: "عبدالمنعم",
        family_name: "خالد",
        hero_role: "مهندس Cloud و DevOps",
        hero_desc: "بصمّم وبشغّل أنظمة إنتاج Hybrid Cloud على AWS وسيرفرات Linux — بجمع بين سرعة السيرفر المحلي وقوة الـ Cloud والـ CDN عشان أعلى أداء وأقل تكلفة تشغيل.",
        hero_cta_work: "شوف المشاريع",
        hero_cta: "كلّمني",
        hero_cta_cv: "حمّل الـ CV",
        figure_caption: "معمارية Hybrid Cloud لمنصة DAO SCANS",
        about_text: "أنا منعم، مهندس Cloud و DevOps من مصر. مش بس بكتب Backend — ببني المنظومة كلها من أول السيرفر والـ Hybrid Cloud لحد الـ CDN والمراقبة. زي دمج NVMe VPS مع AWS S3 و CloudFront في DAO SCANS، وتنظيم ترافيك الشبكة على مستوى الكيرنل بـ eBPF في IntelliQoS، ومحرك تنبيهات كل ثانية على EC2 بأقل تكلفة حوسبة في تذكرتي.",
        tools_label: "الأدوات اللي بشتغل بيها",
        stack_cloud: "البنية التحتية",
        stack_deploy: "النشر والتشغيل",
        stack_observe: "المراقبة",
        stack_backend: "الباك إند والداتا",
        stack_frontend: "الويب والموبايل",
        work_title: "مشاريع مختارة",
        work_more_cases: "كل المشاريع (7)",
        work_dao_cat: "Hybrid Cloud ومنصة كاملة",
        work_dao_title: "DAO SCANS",
        work_dao_desc: "منصة مانجا وتطبيق أندرويد بمعمارية Hybrid Cloud: سيرفر NVMe Linux VPS مشغّل Next.js و Caddy و5 خدمات systemd، متكامل مع AWS S3 و CloudFront OAC لتوزيع الفصول بروابط موقّعة مع replication لحظي.",
        work_dao_m1_lbl: "المعمارية",
        work_dao_m1_val: "Hybrid Cloud",
        work_dao_m2_lbl: "التخزين والـ CDN",
        work_dao_m2_val: "S3 + CloudFront",
        work_dao_m3_lbl: "المنصات",
        work_dao_m3_val: "ويب + أندرويد",
        work_dao_m4_lbl: "التشغيل",
        work_dao_m4_val: "5 خدمات systemd",
        read_project: "شوف المعمارية",
        work_proj2_cat: "AWS ومحرك فوري",
        work_proj2_title: "مراقب تذكرتي",
        work_proj2_desc: "محرك Event-Driven على AWS EC2 بيفحص فتح التذاكر كل ثانية لأكتر من 7,000 مشجع — مفصول تماماً عن Neon PostgreSQL عشان تكلفة الداتابيز تنزل لصفر وقت الخمول.",
        work_proj2_m1_lbl: "مشجّع بيوصله تنبيه",
        work_proj2_m1_val: "7,000+",
        work_proj2_m2_lbl: "سرعة الفحص",
        work_proj2_m2_val: "كل ثانية",
        work_proj2_m3_lbl: "إشعار اتبعت",
        work_proj2_m3_val: "+250 ألف",
        work_proj2_m4_lbl: "استعلامات وقت الخمول",
        work_proj2_m4_val: "0 / ساعة",
        monitor_scan: "خدمة Python على systemd",
        instant_alert: "تنبيه فوري للخاص",
        queued_alert: "طابور مؤجّل للعام",
        work_qos_cat: "شبكات Linux ومراقبة",
        work_qos_title: "IntelliQoS",
        work_qos_desc: "قسّمت الشغل بين خدمة على Linux وواجهة جوا Docker. الخدمة بتدي أولوية للألعاب والمكالمات من حجم ومعدل الحزم من غير ما تفتح محتوى التصفح، والـ API بتقرا الإحصائيات عن طريق Unix socket.",
        work_qos_m1_lbl: "طبقة الكيرنل",
        work_qos_m1_val: "eBPF / TC",
        work_qos_m2_lbl: "تحليل الترافيك",
        work_qos_m2_val: "حجم ومعدّل",
        work_qos_m3_lbl: "المراقبة",
        work_qos_m3_val: "Grafana",
        work_qos_m4_lbl: "تخزين اللوجز",
        work_qos_m4_val: "Loki",
        linux_packets: "تصنيف الحزم لايف",
        unix_socket: "Unix socket للقراءة بس",
        qos_observe: "مقاييس ولوحات متابعة",
        work_broost_cat: "مزامنة أوفلاين وسحابة",
        work_broost_title: "Broost POS",
        work_broost_desc: "المطعم يفضل شغال ويسجل أوردرات ويطبع فواتير حتى لو النت قطع. بخزّن المبيعات محلياً في SQLite، وأول ما النت يرجع بتتزامن أوتوماتيك مع PostgreSQL عبر FastAPI على Railway.",
        work_broost_m1_lbl: "المتجر",
        work_broost_m1_val: "Vercel",
        work_broost_m2_lbl: "الداتا المحلية",
        work_broost_m2_val: "SQLite",
        work_broost_m3_lbl: "استضافة الـ API",
        work_broost_m3_val: "Railway",
        work_broost_m4_lbl: "الداتابيز السحابية",
        work_broost_m4_val: "Neon",
        offline: "الكاشير المحلي",
        storefront: "موقع الطلبات",
        sync_orders: "مزامنة الأوردرات",
        shared_orders: "الداتابيز السحابية",
        services_title_main: "بعمل إيه؟",
        service2_title: "Hybrid Cloud و DevOps",
        service2_desc: "تصميم وتشغيل أنظمة الإنتاج بين AWS (EC2, S3, CloudFront) وسيرفرات Linux باستخدام Docker و Caddy و systemd بأعلى استقرار وأقل تكلفة.",
        service_monitor_title: "مراقبة وتنبيهات",
        service_monitor_desc: "بجمع الـ Metrics بـ Prometheus والـ Logs بـ Loki، وبعرضهم مع بعض في Grafana عشان نلقط أي مشكلة بسرعة.",
        service3_title: "أتمتة ومهام خلفية",
        service3_desc: "ببني خدمات Python تجدول التنبيهات، تعيد المحاولة لو فيه عطل، وتضمن إن مفيش رسالة تتكرر.",
        service1_title: "باك إند للويب والموبايل",
        service1_desc: "ببني APIs سريعة للويب والموبايل، بما فيها التطبيقات اللي بتشتغل أوفلاين وتزامن داتها لما النت يرجع.",
        collab_title_main: "خلينا نتكلم",
        footer_brand_desc: "مهندس Cloud و DevOps من مصر.",
        footer_copy_btn: "نسخ",
        footer_sub_btn: "إيميل",
        footer_col_pages: "الصفحات",
        footer_col_projects: "المشاريع",
        footer_col_socials: "حساباتي",
        footer_copy: "© 2026 عبدالمنعم خالد",
        toast_email_copied: "تم نسخ الإيميل!"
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

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
    }

    document.getElementById('menu-toggle').setAttribute('aria-label', lang === 'ar' ? 'القائمة' : 'Menu');
    toggleBtn?.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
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
});

// Mobile navigation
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

        window.matchMedia('(min-width: 801px)').addEventListener('change', () => {
            if (mobileMenu.classList.contains('active')) closeMenu();
        });
        header.querySelector('.logo').addEventListener('click', closeMenu);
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


// Follow the visible section even when a project is taller than the viewport.
const navLinks = document.querySelectorAll('.nav-link');
const sections = Array.from(navLinks, link => document.querySelector(link.hash));
function highlightSection() {
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const visible = atBottom ? sections.at(-1) :
        sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.32).at(-1);
    navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + visible?.id));
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
highlightSection();

// Project details and searchable archive
(function() {
    const projectsData = [
        {
            id: "dao-scans",
            title: { en: "DAO SCANS", ar: "منصة وتطبيق DAO SCANS" },
            category: { en: "Linux hosting, S3 replication and CloudFront delivery", ar: "استضافة Linux وباك أب على S3 وتوزيع صور بـ CloudFront" },
            archive: {
                en: "Arabic manga reader for web and Android",
                ar: "منصة قراءة مانجا بالعربي للويب وأندرويد",
                stack: "S3 · CloudFront"
            },
            year: "2026",
            categories: ["Web", "Mobile", "DevOps"],
            tags: ["AWS S3", "CloudFront", "Caddy", "systemd", "SQLite WAL", "Litestream", "Next.js", "TypeScript", "Expo / React Native", "Kotlin"],
            description: {
                en: "A hybrid-cloud production platform and native Android app built to deliver CDN-scale speed at a fraction of managed-cloud cost — pairing an NVMe Linux VPS (Next.js, Caddy, 5 systemd services, SQLite WAL) with AWS S3, CloudFront OAC signed URLs, and continuous Litestream durability.",
                ar: "منصة إنتاج كاملة وتطبيق أندرويد مبنية بمعمارية Hybrid Cloud عشان نجمع بين سرعة الـ NVMe وتوزيع AWS العالمي بأقل تكلفة تشغيل — دمج سيرفر Linux VPS (Next.js + Caddy + 5 خدمات systemd + SQLite WAL) مع AWS S3 و CloudFront OAC بروابط موقّعة و replication مستمر لـ S3."
            },
            features: {
                en: [
                    "Litestream copies changes from the SQLite write-ahead log to S3 every 10 seconds. I can use that copy to restore the database on another host.",
                    "Caddy terminates HTTPS. I manage the web app, importer, scheduled tasks, ad frame and Litestream as five separate systemd services.",
                    "CloudFront uses Origin Access Control to read private S3 objects. The web and Android clients receive signed URLs.",
                    "The Next.js site handles memberships and discussions. The Expo app uses Kotlin modules for offline downloads and in-app updates."
                ],
                ar: [
                    "Litestream بينسخ تغييرات SQLite على S3 كل 10 ثواني، يعني لو السيرفر وقع نقدر نرجّع الداتابيز على سيرفر تاني بسهولة.",
                    "Caddy ماسك شهادات HTTPS أوتوماتيك، ومقسّم الموقع والـ importer والمهام المجدولة والإعلانات و Litestream لـ 5 خدمات systemd منفصلة.",
                    "CloudFront بيقرا ملفات S3 الخاصة عن طريق OAC، والموقع وتطبيق أندرويد بياخدوا روابط موقّعة مؤمّنة.",
                    "موقع Next.js فيه العضويات والمجتمع، وتطبيق Expo فيه موديلات Kotlin لتحميل الفصول أوفلاين وتحديث التطبيق من جواه."
                ]
            },
            demoUrl: "https://daoscans.com",
            demoLabel: { en: "Visit Live Site", ar: "افتح الموقع" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال لايف" }
        },
        {
            id: "tazkarti",
            title: { en: "Tazkarti Monitor", ar: "مراقب تذكرتي" },
            category: { en: "Ticket alerts on AWS EC2", ar: "تنبيهات فتح حجز التذاكر على AWS EC2" },
            archive: {
                title: { ar: "مراقب تذكرتي" },
                en: "Telegram alerts when match tickets go on sale",
                ar: "تنبيهات تيليجرام أول ما تذاكر الماتشات تفتح",
                stack: "EC2 · PostgreSQL"
            },
            year: "2026",
            categories: ["Automation", "DevOps"],
            tags: ["AWS EC2", "systemd", "Python", "PostgreSQL (Neon)", "Telegram Bot API", "Multi-Threading", "Unit Tests"],
            description: {
                en: "I wanted a one-second check for new tickets without keeping a database running between matches. An EC2 worker watches Al Ahly, Zamalek and Egypt fixtures. Unchanged scans make no database queries, so Neon can suspend compute.",
                ar: "كنت عايز أفحص التذاكر كل ثانية من غير ما أسيب الداتابيز شغالة طول اليوم على الفاضي. خدمة على AWS EC2 بتتابع ماتشات الأهلي والزمالك ومنتخب مصر، وطول ما مفيش جديد مش بتكلم الداتابيز خالص فـ Neon بتنام وتوفّر موارد."
            },
            features: {
                en: [
                    "I run the Python worker under systemd. Each scan finishes before the next starts, and the worker respects Retry-After responses.",
                    "When booking opens, the worker alerts the private Telegram channel immediately. A PostgreSQL queue delays the public alert by 1 to 10 minutes.",
                    "I can reschedule or cancel queued messages from Telegram and receive alerts when the worker fails or recovers.",
                    "The 91 unit and PostgreSQL integration tests cover concurrent scans, duplicate notifications, idle connections and recovery after a crash."
                ],
                ar: [
                    "الخدمة شغالة بـ Python على systemd؛ كل فحص يخلص قبل ما اللي بعده يبدأ وبتحترم Retry-After لو الموقع بطّأ.",
                    "أول ما الحجز يفتح، التنبيه بيطير فوراً للقناة الخاصة، وطابور PostgreSQL بيأجّل إشعار القناة العامة من دقيقة لـ 10 دقايق.",
                    "بقدر من تيليجرام أعدّل معاد أي رسالة أو أبعتها فوراً أو أمسحها، وبتجيلي تنبيهات لو حصل أي عطل أو لما يرجع يشتغل.",
                    "متغطي بـ 91 اختبار (Unit + PostgreSQL Integration) بيختبروا التزامن ومنع التكرار والتعافي بعد أي توقف."
                ]
            },
            demoUrl: "https://t.me/tazkaarti",
            demoLabel: { en: "Telegram Channel", ar: "قناة تيليجرام" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال لايف" }
        },
        {
            id: "intelliqos",
            title: { en: "IntelliQoS", ar: "بوابة IntelliQoS الذكية" },
            category: { en: "Linux traffic control and monitoring", ar: "تنظيم ترافيك الشبكة والمراقبة على Linux" },
            archive: {
                en: "Linux gateway that prioritizes network traffic",
                ar: "بوابة Linux بتدي أولوية للألعاب والمكالمات في الشبكة",
                stack: "eBPF · Grafana"
            },
            year: "2026",
            categories: ["DevOps", "Mobile", "AI & Tools"],
            tags: ["Linux eBPF", "TC", "Docker", "Prometheus", "Grafana", "Loki", "Alertmanager", "Python", "FastAPI", "PostgreSQL", "Flutter / Dart"],
            description: {
                en: "Traffic control needs access to the Linux kernel. I keep those privileges in a host service and run the API in Docker. The API reads traffic statistics through a Unix socket.",
                ar: "التحكم في الترافيك محتاج صلاحيات على مستوى نواة Linux، فحطيت الصلاحيات دي في خدمة على السيرفر نفسه وشغّلت الـ API جوا Docker بتقرا الإحصائيات عن طريق Unix socket بأمان."
            },
            features: {
                en: [
                    "A systemd service uses eBPF and Linux Traffic Control to prioritize traffic based on packet sizes and rates without reading payloads.",
                    "Docker Compose runs FastAPI, PostgreSQL and Nginx. FastAPI has read-only access to the socket.",
                    "I use Prometheus for metrics, Loki for logs, Grafana for dashboards and Alertmanager for notifications.",
                    "The Flutter app shows device priorities, bandwidth rules and latency."
                ],
                ar: [
                    "خدمة systemd بتستخدم eBPF و Linux Traffic Control عشان تدي أولوية للترافيك من حجم الحزم ومعدّلها بس من غير ما تقرا محتوى التصفح.",
                    "Docker Compose بيشغّل FastAPI و PostgreSQL و Nginx، و FastAPI ليه صلاحية قراءة بس من الـ Unix socket.",
                    "الـ Metrics على Prometheus، اللوجز على Loki، الداشبورد على Grafana، والتنبيهات على Alertmanager.",
                    "تطبيق Flutter بيعرض أولوية الأجهزة، حدود السرعة، والـ Latency لايف."
                ]
            },
            demoUrl: null,
            githubUrl: null,
            visibilityNote: { en: "Private Architecture Case Study", ar: "دراسة حالة · كود خاص" }
        },
        {
            id: "broost",
            title: { en: "Broost POS", ar: "نظام كاشير ومتجر Broost POS" },
            category: { en: "Offline orders and cloud sync", ar: "كاشير أوفلاين ومزامنة أونلاين للمطاعم" },
            archive: {
                en: "Offline cash register with online order sync",
                ar: "كاشير يشتغل أوفلاين ويزامن الأوردرات لما النت يرجع",
                stack: "FastAPI · Railway"
            },
            year: "2026",
            categories: ["Web", "DevOps"],
            tags: ["Docker", "Railway", "Vercel", "PostgreSQL (Neon)", "Python", "FastAPI", "SQLite", "Cloudinary", "80mm Thermal"],
            description: {
                en: "A restaurant needs to take orders and print receipts even during an internet outage. I kept both operations on the Windows register and used a cloud API to sync with the online store.",
                ar: "المطعم مينفعش يوقف شغل ولا طباعة فواتير لو النت قطع، فخلّيت الشغل الأساسي شغال محلياً على جهاز الكاشير (Windows)، وربطته بـ Cloud API يزامن كل حاجة مع موقع الطلبات."
            },
            features: {
                en: [
                    "The Python register saves orders to local SQLite and prints 80 mm receipts for the kitchen and customers.",
                    "A FastAPI container on Railway syncs menus and orders with Neon PostgreSQL when the register reconnects.",
                    "Vercel hosts the storefront and admin interface. Cloudinary stores uploaded transfer receipts.",
                    "Staff can reprint completed orders without changing the original invoice."
                ],
                ar: [
                    "برنامج الكاشير بـ Python بيسجل الأوردرات محلياً في SQLite وبيطبع فواتير حرارية 80 مم للمطبخ والعميل.",
                    "أول ما النت يرجع، حاوية FastAPI على Railway بتزامن المنيو والأوردرات مع Neon PostgreSQL.",
                    "الموقع ولوحة الأدمن مرفوعين على Vercel، وصور تحويلات المحافظ بتتحفظ على Cloudinary.",
                    "الكاشير يقدر يعيد طباعة أي فاتورة قديمة من غير ما يقدر يعدّل في أرقامها."
                ]
            },
            demoUrl: "https://broost-three.vercel.app",
            demoLabel: { en: "Live Storefront", ar: "افتح الموقع" },
            githubUrl: "https://github.com/men3emkhaled/broost"
        },
        {
            id: "znu",
            title: { en: "ZNU Academic Portal", ar: "بوابة جامعة الزقازيق الأهلية" },
            category: { en: "University portal with Docker Compose", ar: "منصة جامعية متكاملة داخل Docker" },
            archive: {
                title: { en: "ZNU Academic Portal", ar: "بوابة جامعة الزقازيق الأهلية" },
                en: "Course registration, timetables and quizzes",
                ar: "تسجيل مواد وجداول واختبارات للطلاب والدكاترة",
                stack: "Docker · Node.js"
            },
            year: "2026",
            categories: ["Web", "Mobile", "DevOps"],
            tags: ["JavaScript", "Node.js", "React", "PostgreSQL", "Docker Compose", "JWT / OAuth", "Mobile App"],
            description: {
                en: "A containerized university portal built for Zagazig National University with separate Admin, Lecturer, and Student hubs for registration, timetables, quizzes, and internships. The university deployment is private; the source is open on GitHub.",
                ar: "منصة أكاديمية متكاملة لجامعة الزقازيق الأهلية شغالة جوا Docker، فيها 3 بوابات منفصلة (إدارة، دكاترة، طلاب) لتسجيل المواد والجداول والاختبارات والتدريب. الموقع الجامعي برايفت دلوقتي، بس الكود مفتوح على GitHub."
            },
            features: {
                en: [
                    "Docker Compose setups for local development, staging, and production.",
                    "Three role-based portals (Admin, Faculty, Student) with dark mode and clear error handling.",
                    "Automated PostgreSQL schema setup, timetable scheduling, quizzes, and internship tracking.",
                    "Web and mobile clients organized under one repository."
                ],
                ar: [
                    "إعدادات Docker Compose جاهزة للتطوير والـ Staging والبرودكشن.",
                    "3 بوابات بصلاحيات مختلفة (إدارة، دكتور، طالب) مع Dark Mode ورسائل خطأ واضحة.",
                    "تهيئة أوتوماتيك لـ PostgreSQL مع الجداول الدراسية والاختبارات ومتابعة التدريب.",
                    "ويب وموبايل متجمعين في منظومة واحدة سهلة التشغيل."
                ]
            },
            demoUrl: null,
            githubUrl: "https://github.com/men3emkhaled/academic-portal",
            visibilityNote: { en: "Private Deployment · Open Source", ar: "الموقع خاص · الكود مفتوح" }
        },
        {
            id: "agent-assistant",
            title: { en: "Agent Assistant", ar: "إضافة Agent Assistant" },
            category: { en: "AI personas and quota manager for VS Code", ar: "إضافة VS Code لإدارة حسابات ومهارات الـ AI" },
            archive: {
                title: { en: "Agent Assistant", ar: "Agent Assistant" },
                en: "Manage AI assistants and usage limits in VS Code",
                ar: "إدارة حسابات ومهارات الذكاء الاصطناعي من جوا VS Code",
                stack: "TypeScript · VS Code"
            },
            year: "2026",
            categories: ["AI & Tools", "Automation"],
            tags: ["TypeScript", "VS Code API", "Open VSX", "AI Agents", "Prompt Skills", "Developer Tools"],
            description: {
                en: "A VS Code extension published on Open VSX for AI-assisted development. It tracks multiple AI accounts and usage limits in the sidebar and writes persistent skills into GEMINI.md, CLAUDE.md, and .cursorrules.",
                ar: "إضافة لـ VS Code منشورة على Open VSX بتسهّل الشغل مع أدوات الذكاء الاصطناعي. بتابع منها الحسابات والـ Quota من الشريط الجانبي، وبتكتب مهاراتك وتعليماتك أوتوماتيك في GEMINI.md و CLAUDE.md و .cursorrules."
            },
            features: {
                en: [
                    "Published on Open VSX with a built-in skills marketplace and custom project skills.",
                    "Writes persistent instructions into GEMINI.md, CLAUDE.md, .cursorrules, and workspace settings.",
                    "Tracks multiple accounts and lets you switch with one click inside VS Code.",
                    "Restores active skills automatically on startup in under 50ms."
                ],
                ar: [
                    "منشورة فعلياً على Open VSX وفيها متجر مهارات ومهارات مخصصة لكل مشروع.",
                    "بتكتب التعليمات تلقائياً في GEMINI.md و CLAUDE.md و .cursorrules وإعدادات المشروع.",
                    "بتابع أكتر من حساب وتبدّل بينهم بضغطة واحدة من جوا VS Code.",
                    "بترجّع المهارات الشغالة أوتوماتيك أول ما تفتح المحرر في أقل من 50 مللي ثانية."
                ]
            },
            demoUrl: "https://open-vsx.org/extension/Men3emkhaled/agent-assistant",
            demoLabel: { en: "Open VSX Marketplace", ar: "متجر Open VSX" },
            githubUrl: "https://github.com/men3emkhaled/agent-assistant-extension"
        },
        {
            id: "socialdownloader",
            title: { en: "Social Downloader Bot", ar: "بوت تحميل الفيديوهات" },
            category: { en: "Containerized yt-dlp Telegram bot", ar: "بوت تيليجرام خفيف لتحميل الفيديوهات بـ yt-dlp" },
            archive: {
                title: { en: "Social Downloader", ar: "بوت تحميل الفيديوهات" },
                en: "Save videos from social networks via Telegram",
                ar: "تحميل فيديوهات فيسبوك وتيك توك وإنستجرام من تيليجرام",
                stack: "Python · yt-dlp"
            },
            year: "2026",
            categories: ["Automation", "DevOps"],
            tags: ["Python", "Telegram Bot", "yt-dlp", "Docker", "PostgreSQL (Neon)", "Railway"],
            description: {
                en: "A lightweight Dockerized Telegram bot for downloading videos from Facebook, TikTok, Instagram, and 1,000+ yt-dlp sites, with automatic file cleanup after delivery and Neon PostgreSQL user tracking.",
                ar: "بوت تيليجرام خفيف جوا Docker بيحمّل فيديوهات من فيسبوك وتيك توك وإنستجرام وأكتر من 1000 موقع بـ yt-dlp، بيمسح الملفات أوتوماتيك بعد ما يبعتها عشان المساحة، وبيحفظ بيانات المستخدمين في Neon PostgreSQL."
            },
            features: {
                en: [
                    "Powered by yt-dlp and packaged cleanly in Docker.",
                    "Deletes downloaded files right after sending to keep disk usage near zero.",
                    "Stores user records and stats in Neon PostgreSQL.",
                    "Lightweight enough to run smoothly on small Railway or VPS containers."
                ],
                ar: [
                    "شغال بـ yt-dlp ومتجهز جوا Docker للنشر السريع.",
                    "بيمسح الفيديوهات فور الإرسال عشان السيرفر ما يتمليش.",
                    "بيسجل المستخدمين والإحصائيات في Neon PostgreSQL.",
                    "خفيف جداً ويشتغل مرتاح على أي سيرفر صغير أو Railway."
                ]
            },
            demoUrl: null,
            githubUrl: "https://github.com/men3emkhaled/socialdownloader"
        }
    ];

    const filterTabs = [
        { id: "All", en: "All", ar: "الكل" },
        { id: "DevOps", en: "Cloud & DevOps", ar: "السحابة و DevOps", short: { en: "DevOps", ar: "DevOps" } },
        { id: "Web", en: "Web", ar: "الويب" },
        { id: "Mobile", en: "Mobile", ar: "التطبيقات" },
        { id: "Automation", en: "Automation", ar: "الأتمتة" },
        { id: "AI & Tools", en: "AI & Tools", ar: "أدوات وذكاء اصطناعي", short: { ar: "أدوات الذكاء" } }
    ];

    const rootEl = document.getElementById('project-hub-root');
    if (!rootEl) return;

    const state = {
        activeProject: null,
        showArchive: false,
        searchQuery: "",
        activeFilter: "All"
    };

    const background = document.querySelectorAll('header, main, #mobile-menu');
    let opener;

    function closeAll() {
        history.replaceState(null, '', window.location.href.split('#')[0]);
        state.searchQuery = '';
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
                p.archive.en.toLowerCase().includes(q) ||
                p.archive.ar.toLowerCase().includes(q) ||
                p.archive.stack.toLowerCase().includes(q) ||
                p.archive.title?.[currentLang]?.toLowerCase().includes(q) ||
                p.category.en.toLowerCase().includes(q) ||
                p.category.ar.toLowerCase().includes(q) ||
                p.tags.some(t => t.toLowerCase().includes(q)) ||
                (p.categories.includes('DevOps') && ['devops', 'cloud', 'سحابة'].some(term => term.includes(q)))
            );
        });
    }

    function countForTab(tabId) {
        if (tabId === "All") return projectsData.length;
        return projectsData.filter(p => p.categories.includes(tabId)).length;
    }

    function updateArchive() {
        const ar = currentLang === 'ar';
        const filtered = getFilteredProjects();
        const list = rootEl.querySelector('.archive-list');
        const search = rootEl.querySelector('#archive-search-input');
        const select = rootEl.querySelector('.archive-select');

        rootEl.querySelectorAll('[data-filter-tab]').forEach(button => {
            const active = button.dataset.filterTab === state.activeFilter;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        select.value = state.activeFilter;
        rootEl.querySelector('.search-clear').hidden = !state.searchQuery;
        rootEl.querySelector('.archive-count').textContent = state.searchQuery
            ? (ar ? `نتائج البحث (${filtered.length})` : `Search results (${filtered.length})`)
            : '';

        list.innerHTML = filtered.length
            ? filtered.map(project => {
                const entry = project.archive;
                const title = entry.title?.[currentLang] || project.title.en;
                return `
                    <button class="archive-row-item" type="button" data-open-project="${escapeHtml(project.id)}">
                        <svg class="archive-mark" viewBox="0 0 48 48" aria-hidden="true">
                            <use href="#mark-${escapeHtml(project.id)}"/>
                        </svg>
                        <span class="archive-copy">
                            <bdi class="archive-row-title">${escapeHtml(title)}</bdi>
                            <span class="archive-row-subtitle">${escapeHtml(entry[currentLang])}</span>
                        </span>
                        <span class="archive-stack" dir="ltr">${escapeHtml(entry.stack)}</span>
                        <svg class="archive-chevron" aria-hidden="true" viewBox="0 0 20 20"><path d="m7 4 6 6-6 6"/></svg>
                    </button>
                `;
            }).join('')
            : `<div class="archive-empty">
                    <p>${ar ? 'مفيش مشاريع مطابقة للي بتدوّر عليه.' : 'No projects match your search.'}</p>
                    <button type="button" data-reset-archive>${ar ? 'اعرض كل المشاريع' : 'Show all projects'}</button>
               </div>`;
        list.parentElement.scrollTop = 0;
        list.querySelector('[data-reset-archive]')?.addEventListener('click', () => {
            state.searchQuery = search.value = '';
            if (state.activeFilter !== 'All') window.location.hash = '#/works';
            else updateArchive();
            search.focus({ preventScroll: true });
        });
    }

    function renderArchive() {
        const ar = currentLang === 'ar';
        const heading = ar ? 'أرشيف المشاريع' : 'Project archive';
        const filterLabel = ar ? 'تصفية حسب المجال' : 'Filter by category';
        const years = [...new Set(projectsData.map(project => project.year))].sort();
        const period = years.length > 1 ? years[0] + '–' + years.at(-1) : years[0];

        // Keep the input and the category controls mounted while the results change.
        if (rootEl.querySelector('.archive-modal')?.lang === currentLang) {
            updateArchive();
            return;
        }
        rootEl.innerHTML = `
            <div class="hub-overlay active" role="dialog" aria-modal="true" aria-labelledby="archive-title">
                <div class="hub-bg" data-close-hub></div>
                <div class="archive-modal" lang="${currentLang}">
                    <div class="archive-header">
                        <div class="archive-heading">
                            <h2 id="archive-title" tabindex="-1">${heading}</h2>
                            <span class="archive-year" dir="ltr">${escapeHtml(period)}</span>
                        </div>
                        <div class="archive-search-container">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>
                            <input type="text" id="archive-search-input" class="archive-search-input" autocomplete="off"
                                aria-label="${ar ? 'دوّر في المشاريع' : 'Search projects'}"
                                placeholder="${ar ? 'دوّر على مشروع أو أداة...' : 'Search projects or tools'}"
                                value="${escapeHtml(state.searchQuery)}">
                            <button type="button" class="search-clear" aria-label="${ar ? 'مسح البحث' : 'Clear search'}" hidden>×</button>
                        </div>
                        <button type="button" class="drawer-close" data-close-hub aria-label="${ar ? 'إغلاق' : 'Close'}">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>
                        </button>
                        <select class="archive-select" aria-label="${filterLabel}">
                            ${filterTabs.map(tab => `<option value="${escapeHtml(tab.id)}">${escapeHtml(tab.short?.[currentLang] || tab[currentLang])}${tab.id === 'All' ? ' (' + projectsData.length + ')' : ''}</option>`).join('')}
                        </select>
                    </div>
                    <div class="archive-filter-tabs" role="group" aria-label="${filterLabel}">
                        ${filterTabs.map(tab => `
                            <button type="button" class="filter-tab-btn" data-filter-tab="${escapeHtml(tab.id)}">
                                ${escapeHtml(tab[currentLang])} <span class="tab-count">${countForTab(tab.id)}</span>
                            </button>
                        `).join('')}
                    </div>
                    <div class="archive-body">
                        <div class="archive-count" role="status"></div>
                        <div class="archive-list"></div>
                    </div>
                </div>
            </div>
        `;
        bindCommonHandlers();
        updateArchive();

        const search = rootEl.querySelector('#archive-search-input');
        search.addEventListener('input', () => {
            state.searchQuery = search.value;
            updateArchive();
        });
        rootEl.querySelector('.search-clear').addEventListener('click', () => {
            state.searchQuery = search.value = '';
            updateArchive();
            search.focus({ preventScroll: true });
        });
        const changeFilter = id => {
            window.location.hash = id === 'All' ? '#/works' : '#/works?filter=' + encodeURIComponent(id);
        };
        rootEl.querySelector('.archive-select').addEventListener('change', event => changeFilter(event.target.value));
        rootEl.querySelectorAll('[data-filter-tab]').forEach(button => {
            button.addEventListener('click', () => changeFilter(button.dataset.filterTab));
        });
        rootEl.querySelector('.archive-list').addEventListener('click', event => {
            const row = event.target.closest('[data-open-project]');
            if (row) window.location.hash = '#/project/' + row.dataset.openProject;
        });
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
                            <button type="button" class="drawer-close" data-close-hub aria-label="${lang === 'ar' ? 'إغلاق' : 'Close'}">✕</button>
                        </div>
                        <div class="drawer-body">
                            <div class="drawer-tags">
                                ${proj.tags.map(t => `<span class="drawer-tag">${escapeHtml(t)}</span>`).join('')}
                            </div>
                            <p class="drawer-desc">${escapeHtml(proj.description[lang])}</p>
                            <h3 class="drawer-features-title">${lang === 'ar' ? 'المشروع شغال إزاي؟' : 'How it works'}</h3>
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
            renderArchive();
            return;
        }

        rootEl.innerHTML = '';
        background.forEach(el => el.inert = false);
        opener?.focus({ preventScroll: true });
        opener = null;
    }

    function bindCommonHandlers() {
        if (!opener) {
            opener = document.activeElement;
            const pageY = window.scrollY;
            document.body.classList.add('modal-open');
            background.forEach(el => el.inert = true);
            // Stop any ongoing smooth scroll and preserve the offset across the overflow change.
            window.scrollTo({ top: pageY, behavior: 'instant' });
        }
        rootEl.querySelector('#archive-title, .drawer-close').focus({ preventScroll: true });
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
                render();
                return;
            }
        } else if (hash.startsWith("#/works")) {
            state.showArchive = true;
            state.activeProject = null;
            const requested = new URLSearchParams(hash.split("?")[1]).get("filter");
            state.activeFilter = filterTabs.some(t => t.id === requested) ? requested : "All";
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

    handleHash();
})();
