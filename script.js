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
        hero_desc: "I deploy services on AWS and private Linux servers, monitor them with Grafana and back up databases to S3.",
        hero_cta_work: "View projects",
        hero_cta: "Get in touch",
        hero_cta_cv: "DOWNLOAD CV",
        figure_caption: "DAO SCANS infrastructure",
        about_text: "I’m Men3em, a software engineer based in Egypt. I write Python services and look after the servers they run on. For Tazkarti, I needed to check for tickets every second while letting the database sleep. For DAO SCANS, I needed a way to recover a local database if the server failed.",
        tools_label: "Tools I use",
        stack_cloud: "Infrastructure",
        stack_deploy: "Deployment",
        stack_observe: "Monitoring",
        stack_backend: "Backend & data",
        stack_frontend: "Web & mobile",
        work_title: "Selected projects",
        work_more_cases: "All 7 projects",
        work_dao_cat: "Storage & content delivery",
        work_dao_title: "DAO SCANS",
        work_dao_desc: "The manga reader runs on a Linux VPS. I use Litestream to copy SQLite changes to S3 every 10 seconds. CloudFront serves chapter images to the web and Android apps through signed URLs.",
        work_dao_m1_lbl: "Server",
        work_dao_m1_val: "Linux VPS",
        work_dao_m2_lbl: "S3 replication",
        work_dao_m2_val: "Every 10s",
        work_dao_m3_lbl: "Media delivery",
        work_dao_m3_val: "CloudFront",
        work_dao_m4_lbl: "Service manager",
        work_dao_m4_val: "systemd",
        read_project: "View architecture",
        work_proj2_cat: "AWS & automation",
        work_proj2_title: "Tazkarti Monitor",
        work_proj2_desc: "A Python service on EC2 checks ticket availability every second. I separated the scan loop from the notification queue so Neon can suspend compute when nothing changes.",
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
        service2_title: "Cloud infrastructure & DevOps",
        service2_desc: "I deploy services to EC2 and Linux VPS hosts, configure HTTPS with Caddy and set up database replication to S3.",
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
        nav_work: "المشاريع",
        nav_services: "الخدمات",
        nav_contact: "التواصل",
        hero_availability: "متاح للعمل",
        given_name: "عبدالمنعم",
        family_name: "خالد",
        hero_role: "مهندس بنية سحابية و DevOps",
        hero_desc: "أنشر الخدمات على AWS وخوادم Linux خاصة، وأراقبها عبر Grafana وأحفظ نسخًا احتياطية من قواعد البيانات على S3.",
        hero_cta_work: "استعرض المشاريع",
        hero_cta: "تواصل معي",
        hero_cta_cv: "تحميل السيرة الذاتية",
        figure_caption: "البنية التحتية لمنصة DAO SCANS",
        about_text: "أنا منعم، مهندس برمجيات من مصر. أكتب خدمات بلغة Python وأدير الخوادم التي تعمل عليها. في تذكرتي، كان التحدي فحص التذاكر كل ثانية مع السماح لقاعدة البيانات بالدخول في وضع السكون. وفي DAO SCANS، احتجت إلى طريقة لاستعادة قاعدة البيانات المحلية لو تعطّل الخادم.",
        tools_label: "الأدوات التي أستخدمها",
        stack_cloud: "البنية التحتية",
        stack_deploy: "النشر والتشغيل",
        stack_observe: "المراقبة",
        stack_backend: "الخدمات والبيانات",
        stack_frontend: "الويب والموبايل",
        work_title: "مشاريع مختارة",
        work_more_cases: "كل المشاريع (7)",
        work_dao_cat: "التخزين وتوزيع المحتوى",
        work_dao_title: "DAO SCANS",
        work_dao_desc: "تعمل منصة المانجا على خادم Linux. أستخدم Litestream لنسخ تغييرات SQLite إلى S3 كل 10 ثوانٍ، وأوزّع صور الفصول على الويب وتطبيق أندرويد عبر روابط CloudFront موقّعة.",
        work_dao_m1_lbl: "الخادم",
        work_dao_m1_val: "Linux VPS",
        work_dao_m2_lbl: "النسخ إلى S3",
        work_dao_m2_val: "كل 10 ثوانٍ",
        work_dao_m3_lbl: "توزيع الوسائط",
        work_dao_m3_val: "CloudFront",
        work_dao_m4_lbl: "إدارة الخدمات",
        work_dao_m4_val: "systemd",
        read_project: "تفاصيل البنية التقنية",
        work_proj2_cat: "الأتمتة على AWS",
        work_proj2_title: "مراقب تذكرتي",
        work_proj2_desc: "تفحص خدمة Python على EC2 توافر التذاكر كل ثانية. فصلت الفحص عن طابور التنبيهات حتى تتمكن Neon من إيقاف موارد الحوسبة مؤقتًا عند غياب التغييرات.",
        work_proj2_m1_lbl: "مشجّع وصلته التنبيهات",
        work_proj2_m1_val: "7,000+",
        work_proj2_m2_lbl: "الفترة بين الفحوصات",
        work_proj2_m2_val: "ثانية واحدة",
        work_proj2_m3_lbl: "التنبيهات المرسلة",
        work_proj2_m3_val: "+250 ألف",
        work_proj2_m4_lbl: "استعلامات وقت الخمول",
        work_proj2_m4_val: "0 / ساعة",
        monitor_scan: "خدمة Python عبر systemd",
        instant_alert: "تنبيهات فورية",
        queued_alert: "طابور التنبيهات المؤجّلة",
        work_qos_cat: "شبكات Linux والمراقبة",
        work_qos_title: "IntelliQoS",
        work_qos_desc: "فصلت التحكم في حركة الشبكة بين خدمة على Linux وأخرى داخل Docker. تحدّد الأولى الأولويات حسب حجم الحزم ومعدّلها، وتقرأ الثانية البيانات عبر مقبس Unix.",
        work_qos_m1_lbl: "طبقة النواة",
        work_qos_m1_val: "eBPF / TC",
        work_qos_m2_lbl: "تحليل الحزم",
        work_qos_m2_val: "الحجم والمعدّل",
        work_qos_m3_lbl: "المراقبة",
        work_qos_m3_val: "Grafana",
        work_qos_m4_lbl: "تخزين السجلات",
        work_qos_m4_val: "Loki",
        linux_packets: "تصنيف الحزم",
        unix_socket: "مقبس Unix للقراءة فقط",
        qos_observe: "المقاييس ولوحات المراقبة",
        work_broost_cat: "المزامنة والاستضافة السحابية",
        work_broost_title: "Broost POS",
        work_broost_desc: "يستمر المطعم في تسجيل الطلبات عند انقطاع الإنترنت. أخزّن المبيعات محليًا في SQLite وأزامنها مع PostgreSQL من خلال خدمة FastAPI تعمل داخل حاوية Docker على Railway.",
        work_broost_m1_lbl: "المتجر",
        work_broost_m1_val: "Vercel",
        work_broost_m2_lbl: "التخزين المحلي",
        work_broost_m2_val: "SQLite",
        work_broost_m3_lbl: "استضافة الواجهة البرمجية",
        work_broost_m3_val: "Railway",
        work_broost_m4_lbl: "قاعدة البيانات السحابية",
        work_broost_m4_val: "Neon",
        offline: "الكاشير المحلي",
        storefront: "المتجر الإلكتروني",
        sync_orders: "مزامنة الطلبات",
        shared_orders: "قاعدة البيانات السحابية",
        services_title_main: "خدماتي",
        service2_title: "البنية السحابية وDevOps",
        service2_desc: "أنشر الخدمات على EC2 وخوادم Linux، وأضبط HTTPS باستخدام Caddy ونسخ قواعد البيانات إلى S3.",
        service_monitor_title: "المراقبة والتنبيهات",
        service_monitor_desc: "أجمع المقاييس عبر Prometheus والسجلات عبر Loki وأعرضها معًا في Grafana لتتبّع أسباب الأعطال.",
        service3_title: "الأتمتة والمهام الخلفية",
        service3_desc: "أطوّر خدمات Python لجدولة التنبيهات وإعادة المحاولات الفاشلة ومنع تكرار الرسائل.",
        service1_title: "خدمات الويب والموبايل",
        service1_desc: "أطوّر واجهات برمجية لتطبيقات الويب والموبايل، بما فيها التطبيقات التي تزامن بياناتها عند عودة الاتصال.",
        collab_title_main: "تواصل معي",
        footer_brand_desc: "مهندس بنية سحابية و DevOps من مصر.",
        footer_copy_btn: "نسخ",
        footer_sub_btn: "راسلني",
        footer_col_pages: "الصفحات",
        footer_col_projects: "المشاريع",
        footer_col_socials: "الحسابات",
        footer_copy: "© 2026 عبدالمنعم خالد",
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
            category: { en: "Linux hosting, S3 replication and CloudFront delivery", ar: "استضافة Linux ونسخ إلى S3 وتوزيع عبر CloudFront" },
            archive: {
                en: "Arabic manga reader for web and Android",
                ar: "قراءة المانجا بالعربي على الويب وأندرويد",
                stack: "S3 · CloudFront"
            },
            year: "2026",
            categories: ["Web", "Mobile", "DevOps"],
            tags: ["AWS S3", "CloudFront", "Caddy", "systemd", "SQLite WAL", "Litestream", "Next.js", "TypeScript", "Expo / React Native", "Kotlin"],
            description: {
                en: "I host the Arabic manga reader on a single Linux VPS. SQLite keeps reads and writes local, but a disk failure could take the database with it. I use S3 for off-site replication and CloudFront for chapter delivery.",
                ar: "أستضيف منصة المانجا العربية على خادم Linux واحد. توفّر SQLite قراءة وكتابة محليّتين، لكن تعطل القرص قد يعرّض البيانات للفقد. لذلك أنسخ التغييرات إلى S3 وأوزّع صور الفصول عبر CloudFront."
            },
            features: {
                en: [
                    "Litestream copies changes from the SQLite write-ahead log to S3 every 10 seconds. I can use that copy to restore the database on another host.",
                    "Caddy terminates HTTPS. I manage the web app, importer, scheduled tasks, ad frame and Litestream as five separate systemd services.",
                    "CloudFront uses Origin Access Control to read private S3 objects. The web and Android clients receive signed URLs.",
                    "The Next.js site handles memberships and discussions. The Expo app uses Kotlin modules for offline downloads and in-app updates."
                ],
                ar: [
                    "ينسخ Litestream تغييرات سجلّ SQLite إلى S3 كل 10 ثوانٍ، ما يتيح استعادة قاعدة البيانات على خادم آخر.",
                    "يتولّى Caddy اتصالات HTTPS. أدير الموقع ومستورد الفصول والمهام المجدولة وإطار الإعلانات وLitestream كخمس خدمات مستقلة عبر systemd.",
                    "يقرأ CloudFront الملفات الخاصة من S3 عبر Origin Access Control، ويحصل الموقع وتطبيق أندرويد على روابط موقّعة.",
                    "يدير موقع Next.js العضويات والنقاشات، ويستخدم تطبيق Expo وحدات Kotlin لتنزيل الفصول للقراءة دون إنترنت وتحديث التطبيق."
                ]
            },
            demoUrl: "https://daoscans.com",
            demoLabel: { en: "Visit Live Site", ar: "زيارة الموقع" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال فعلياً" }
        },
        {
            id: "tazkarti",
            title: { en: "Tazkarti Monitor", ar: "بوت مراقبة تذكرتي" },
            category: { en: "Ticket alerts on AWS EC2", ar: "نظام مراقبة فتح حجز التذاكر كل ثانية على AWS EC2" },
            archive: {
                title: { ar: "مراقب تذكرتي" },
                en: "Telegram alerts when match tickets go on sale",
                ar: "تنبيهات تيليجرام عند فتح حجز تذاكر المباريات",
                stack: "EC2 · PostgreSQL"
            },
            year: "2026",
            categories: ["Automation", "DevOps"],
            tags: ["AWS EC2", "systemd", "Python", "PostgreSQL (Neon)", "Telegram Bot API", "Multi-Threading", "Unit Tests"],
            description: {
                en: "I wanted a one-second check for new tickets without keeping a database running between matches. An EC2 worker watches Al Ahly, Zamalek and Egypt fixtures. Unchanged scans make no database queries, so Neon can suspend compute.",
                ar: "كنت أحتاج إلى فحص التذاكر كل ثانية مع السماح لقاعدة البيانات بالدخول في وضع السكون بين المباريات. تتابع خدمة على EC2 مباريات الأهلي والزمالك ومنتخب مصر. عند غياب التغييرات لا تستعلم الخدمة عن قاعدة البيانات، فتستطيع Neon تعليق الحوسبة."
            },
            features: {
                en: [
                    "I run the Python worker under systemd. Each scan finishes before the next starts, and the worker respects Retry-After responses.",
                    "When booking opens, the worker alerts the private Telegram channel immediately. A PostgreSQL queue delays the public alert by 1 to 10 minutes.",
                    "I can reschedule or cancel queued messages from Telegram and receive alerts when the worker fails or recovers.",
                    "The 91 unit and PostgreSQL integration tests cover concurrent scans, duplicate notifications, idle connections and recovery after a crash."
                ],
                ar: [
                    "أشغّل خدمة Python عبر systemd. تنتهي كل عملية فحص قبل بدء التالية، وتنتظر الخدمة المدة التي يحدّدها الخادم عبر Retry-After.",
                    "عند فتح الحجز يصل التنبيه فورًا إلى قناة تيليجرام الخاصة. يحتفظ طابور PostgreSQL بتنبيه القناة العامة لمدة تتراوح بين دقيقة و10 دقائق.",
                    "أستطيع من تيليجرام تغيير موعد الرسالة أو إلغاء إرسالها، وتصلني تنبيهات عند تعطّل الخدمة أو عودتها للعمل.",
                    "تشمل الاختبارات الـ91 اختبارات وحدات وتكامل مع PostgreSQL لفحص التزامن وتكرار الرسائل والاتصالات وقت الخمول والتعافي بعد التوقف."
                ]
            },
            demoUrl: "https://t.me/tazkaarti",
            demoLabel: { en: "Telegram Channel", ar: "قناة تيليجرام" },
            githubUrl: null,
            visibilityNote: { en: "Private Production Repo", ar: "كود خاص · شغّال فعلياً" }
        },
        {
            id: "intelliqos",
            title: { en: "IntelliQoS", ar: "بوابة IntelliQoS الذكية" },
            category: { en: "Linux traffic control and monitoring", ar: "راوتر ذكي وبوابة جودة شبكة بـ Linux eBPF/TC" },
            archive: {
                en: "Linux gateway that prioritizes network traffic",
                ar: "بوابة لإدارة الشبكة وتحديد أولوية الاتصال",
                stack: "eBPF · Grafana"
            },
            year: "2026",
            categories: ["DevOps", "Mobile", "AI & Tools"],
            tags: ["Linux eBPF", "TC", "Docker", "Prometheus", "Grafana", "Loki", "Alertmanager", "Python", "FastAPI", "PostgreSQL", "Flutter / Dart"],
            description: {
                en: "Traffic control needs access to the Linux kernel. I keep those privileges in a host service and run the API in Docker. The API reads traffic statistics through a Unix socket.",
                ar: "يتطلب التحكم في حركة الشبكة صلاحيات على مستوى نواة Linux. حصرت هذه الصلاحيات في خدمة تعمل على الخادم وشغّلت الواجهة البرمجية داخل Docker لقراءة الإحصاءات عبر مقبس Unix."
            },
            features: {
                en: [
                    "A systemd service uses eBPF and Linux Traffic Control to prioritize traffic based on packet sizes and rates without reading payloads.",
                    "Docker Compose runs FastAPI, PostgreSQL and Nginx. FastAPI has read-only access to the socket.",
                    "I use Prometheus for metrics, Loki for logs, Grafana for dashboards and Alertmanager for notifications.",
                    "The Flutter app shows device priorities, bandwidth rules and latency."
                ],
                ar: [
                    "تستخدم خدمة systemd تقنيتَي eBPF وLinux Traffic Control لتحديد الأولوية من حجم الحزم ومعدلها دون فحص محتواها.",
                    "أشغّل FastAPI وPostgreSQL وNginx عبر Docker Compose، مع منح FastAPI صلاحية القراءة فقط من المقبس.",
                    "أجمع المقاييس عبر Prometheus والسجلات عبر Loki، وأتابعها في Grafana وأدير التنبيهات عبر Alertmanager.",
                    "يعرض تطبيق Flutter أولويات الأجهزة وقواعد توزيع السرعة وزمن الاستجابة."
                ]
            },
            demoUrl: null,
            githubUrl: null,
            visibilityNote: { en: "Private Architecture Case Study", ar: "دراسة حالة · كود خاص" }
        },
        {
            id: "broost",
            title: { en: "Broost POS", ar: "نظام كاشير ومتجر Broost POS" },
            category: { en: "Offline orders and cloud sync", ar: "نظام كاشير مطعم هجين ومنصة طلب أونلاين" },
            archive: {
                en: "Offline cash register with online order sync",
                ar: "كاشير يزامن الطلبات عند عودة الإنترنت",
                stack: "FastAPI · Railway"
            },
            year: "2026",
            categories: ["Web", "DevOps"],
            tags: ["Docker", "Railway", "Vercel", "PostgreSQL (Neon)", "Python", "FastAPI", "SQLite", "Cloudinary", "80mm Thermal"],
            description: {
                en: "A restaurant needs to take orders and print receipts even during an internet outage. I kept both operations on the Windows register and used a cloud API to sync with the online store.",
                ar: "يحتاج المطعم إلى تسجيل الطلبات وطباعة الفواتير حتى عند انقطاع الإنترنت. أبقيت العمليتين على جهاز الكاشير بنظام Windows واستخدمت واجهة سحابية للمزامنة مع المتجر الإلكتروني."
            },
            features: {
                en: [
                    "The Python register saves orders to local SQLite and prints 80 mm receipts for the kitchen and customers.",
                    "A FastAPI container on Railway syncs menus and orders with Neon PostgreSQL when the register reconnects.",
                    "Vercel hosts the storefront and admin interface. Cloudinary stores uploaded transfer receipts.",
                    "Staff can reprint completed orders without changing the original invoice."
                ],
                ar: [
                    "يحفظ برنامج الكاشير المكتوب بلغة Python الطلبات في SQLite محليًا ويطبع فواتير بعرض 80 مم للمطبخ والعملاء.",
                    "عند عودة الاتصال، تزامن خدمة FastAPI داخل حاوية على Railway القوائم والطلبات مع Neon PostgreSQL.",
                    "تستضيف Vercel المتجر ولوحة الإدارة، وتُحفظ صور إيصالات التحويل على Cloudinary.",
                    "يستطيع الموظفون إعادة طباعة فواتير الطلبات المكتملة دون تعديلها."
                ]
            },
            demoUrl: "https://broost-three.vercel.app",
            demoLabel: { en: "Live Storefront", ar: "الموقع المباشر" },
            githubUrl: "https://github.com/men3emkhaled/broost"
        },
        {
            id: "znu",
            title: { en: "ZNU ACADEMIC PORTAL", ar: "البوابة الأكاديمية لجامعة الزقازيق الأهلية" },
            category: { en: "University portal with Docker Compose", ar: "منصة جامعية متكاملة داخل حاويات Docker" },
            archive: {
                title: { en: "ZNU Academic Portal", ar: "بوابة جامعة الزقازيق الأهلية" },
                en: "Course registration, timetables and quizzes",
                ar: "تسجيل المقررات والجداول والاختبارات",
                stack: "Docker · Node.js"
            },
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
            archive: {
                title: { en: "Agent Assistant", ar: "Agent Assistant" },
                en: "Manage AI assistants and usage limits in VS Code",
                ar: "إدارة المساعدين وحدود الاستخدام في VS Code",
                stack: "TypeScript · VS Code"
            },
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
            archive: {
                title: { en: "Social Downloader", ar: "بوت تحميل الفيديوهات" },
                en: "Save videos from social networks via Telegram",
                ar: "حفظ مقاطع مواقع التواصل عبر تيليجرام",
                stack: "Python · yt-dlp"
            },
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
                    <p>${ar ? 'لا توجد مشاريع مطابقة للبحث.' : 'No projects match your search.'}</p>
                    <button type="button" data-reset-archive>${ar ? 'عرض كل المشاريع' : 'Show all projects'}</button>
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
                                aria-label="${ar ? 'ابحث في المشاريع' : 'Search projects'}"
                                placeholder="${ar ? 'ابحث عن مشروع أو تقنية' : 'Search projects or tools'}"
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
                            <h3 class="drawer-features-title">${lang === 'ar' ? 'كيف يعمل المشروع' : 'How it works'}</h3>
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
