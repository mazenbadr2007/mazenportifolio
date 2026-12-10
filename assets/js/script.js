let typed = null;


function startTyping(language) {
    const element = document.querySelector('.text-animate');
    if (!element || typeof Typed === 'undefined') return;

    if (typed) {
        typed.destroy();
        typed = null;
    }
    
    element.innerText = '';

    let stringsText = [];
    if (language === 'en') {
        stringsText = ['Full-Stack Developer', 'UI/UX Designer', 'Freelancer'];
    } else {
        stringsText = ['مطور ويب شامل', 'مصمم واجهات', 'مستقل (Freelancer)'];
    }

    setTimeout(() => {
        typed = new Typed('.text-animate', {
            strings: stringsText,
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1200,
            loop: true,
            showCursor: false 
        });
    }, 100);
}


document.addEventListener('DOMContentLoaded', () => {

    const savedLang = localStorage.getItem('selectedLang') || 'en';
    applyLanguage(savedLang);

    
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 50);

   
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            
        
            if (
                href && 
                !href.startsWith('#') && 
                !href.startsWith('mailto:') && 
                !href.startsWith('tel:') && 
                !href.startsWith('https://wa.me') && 
                link.target !== '_blank'
            ) {
                e.preventDefault(); 
                document.body.classList.remove('page-loaded'); 
                
                setTimeout(() => {
                    window.location.href = href;
                }, 500); 
            }
        });
    });
});


let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

let darkModeIcon = document.querySelector('#darkMode-icon');
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    if(darkModeIcon) darkModeIcon.classList.add('bx-sun');
}

if (darkModeIcon) {
    darkModeIcon.onclick = () => {
        darkModeIcon.classList.toggle('bx-sun');
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.setItem('theme', 'dark');
        }
    };
}


const langBtn = document.getElementById('lang-btn');

const translations = {
    en: {
        // Home
        name: "Mazen Khaled",
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        uiux: "UI/UX",
        certificates: "Certificates",
        contact: "Contact",
        hello: "Hello, It's Me",
        im: "And I'm a",
        desc: "I build modern, fast, and user-focused web applications. Let's turn your ideas into reality with clean code and pixel-perfect design.",
        download: "Download CV",
        work: "View My Work",
        
        // About
        aboutHeading: "About <span>Me</span>",
        aboutJob: "Full-Stack Developer & UI/UX Designer",
        aboutDesc: "I’m a 19-year-old passionate developer from Egypt. Currently studying <span>Pearson BTEC Level 3</span> at <span>El Sewedy Technical Academy</span>.<br><br>I specialize in building robust web applications and designing intuitive user interfaces. My current focus is on developing scalable CRM systems, booking platforms, and high-performance portfolios.",
        letsTalk: "Let's Talk",
        eduTitle: "Education",
        eduVal: "Pearson BTEC L3",
        locTitle: "Location",
        locVal: "Egypt",
        ageTitle: "Age",
        ageVal: "19 Years Old",
        statusTitle: "Status",
        statusVal: "Freelancer",

        // Skills
        skillsHeading: "My <span>Skills</span>",
        frontend: "Front-End",
        backend: "Back-End",
        tools: "Tools",
        skillAI: "Artificial Intelligence (AI)",

        // Projects & UI/UX
        projectsHeading: "Latest <span>Projects</span>",
        uiuxHeading: "UI/UX <span>Designs</span>",
        crmTitle: "CRM System",
        crmTech: "Full-Stack (PHP, MySQL)",
        crmDesc: "A complete system to manage clients, roles, and login authentication efficiently.",
        resortTitle: "Hole In One Resort",
        resortTech: "Front-End (HTML, CSS, JS)",
        resortDesc: "Responsive modern website for a luxury golf resort with booking features.",
        foodTitle: "Fast Food Website",
        foodTech: "Front-End / UI Design",
        foodDesc: "An appetizing interactive website for a fast-food restaurant chain.",
        travelTitle: "Travel & Tour",
        travelTech: "Front-End (Responsive)",
        travelDesc: "A tourism agency website featuring destination galleries and booking forms.",
        flowWaveTitle: "Flow Wave",
        flowWaveTech: "Full-Stack (Water Management)",
        flowWaveDesc: "A smart system for water conservation and pollution prevention, helping monitor and reduce water waste efficiently.",
        financeFlowTitle: "Finance Flow",
        financeFlowTech: "Full-Stack (Finance Management)",
        financeFlowDesc: "A comprehensive financial management platform for businesses and activities, tracking income, expenses, and financial reports.",
        fastFoodUiTitle: "Fast Food App",
        figmaProto: "Figma Prototype",
        fastFoodUiDesc: "An engaging and appetizing mobile app interface designed for seamless food ordering and delivery tracking.",
        realEstateTitle: "Dream Home Real Estate",
        figmaUserFlow: "Figma / User Flow",
        realEstateUiDesc: "A clean and modern platform designed to simplify property searching, featuring virtual tours and advanced filtering.",
        golfUiTitle: "Hole In One Resort",
        uxResearch: "UX Research / UI Design",
        golfUiDesc: "A luxurious user experience for a high-end golf resort, focusing on amenities, membership, and easy booking.",
        // New UI/UX card (card 4) - edit these English texts
        uiDesign4Title: "New UI/UX Design",
        uiDesign4Tech: "Figma / UI/UX",
        uiDesign4Desc: "Short description of this UI/UX design goes here. Replace this text with a one or two sentence summary.",
        viewDesign: "View Design",

        // Certificates & Experience
        expHeading: "My <span>Experience</span>",
        designExpTitle: "Graphic & UI/UX Designer",
        designExpDesc: "4 years of experience in creating user-centered designs, visual identities, and interactive prototypes using tools like Figma and Adobe Creative Suite.",
        devExpTitle: "Full-Stack Developer",
        devExpDesc: "3 years of hands-on experience building dynamic web applications using HTML, CSS, JavaScript, PHP, and MySQL.",
        trainingTitle: "Real Estate Development Training",
        trainingDesc: "Internship at Egyptian Real Estate Development Company, gaining practical insights into corporate workflows and system management.",
        certHeading: "My <span>Certificates</span>",

        // Contact
        contactHeading: "Contact <span>Me</span>",
        contactDesc: "Let's work together! Feel free to reach out via any of these platforms.",
        chatNow: "Chat Now",
        sendEmail: "Send Email",
        callNow: "Call Now",
        connect: "Connect",
        whatsappTitle: "WhatsApp",
        emailTitle: "Email",
        callTitle: "Call Me",
        linkedinTitle: "LinkedIn"
    },
    ar: {
        // Home
        name: "مازن خالد",
        home: "الرئيسية",
        about: "عني",
        skills: "مهاراتي",
        projects: "مشاريعي",
        uiux: "تصميمات",
        certificates: "الشهادات",
        contact: "تواصل معي",
        hello: "مرحباً، أنا",
        im: "وأنا أعمل",
        desc: "أقوم ببناء مواقع ويب حديثة وسريعة تركز على المستخدم. دعنا نحول أفكارك إلى واقع ببرمجة نظيفة وتصميم دقيق.",
        download: "تحميل الـ CV",
        work: "شاهد أعمالي",
        
        // About
        aboutHeading: "عن <span>مازن</span>",
        aboutJob: "مطور ويب شامل ومصمم واجهات",
        aboutDesc: "أنا مطور شغوف أبلغ من العمر 19 عاماً من مصر. أدرس حالياً <span>Pearson BTEC Level 3</span> في <span>أكاديمية السويدي الفنية</span>.<br><br>تخصصي بناء تطبيقات الويب وتصميم واجهات مستخدم سهلة وجذابة. أركز حالياً على تطوير أنظمة إدارة العملاء (CRM)، منصات الحجز، ومواقع البورتفوليو عالية الأداء.",
        letsTalk: "تواصل معي",
        eduTitle: "التعليم",
        eduVal: "بيرسون BTEC L3",
        locTitle: "الموقع",
        locVal: "مصر",
        ageTitle: "العمر",
        ageVal: "19 عاماً",
        statusTitle: "الحالة",
        statusVal: "مستقل (Freelancer)",

        // Skills
        skillsHeading: "مهـار<span>اتي</span>",
        frontend: "الواجهة الأمامية",
        backend: "الواجهة الخلفية",
        tools: "الأدوات",
        skillAI: "الذكاء الاصطناعي (AI)",

        // Projects & UI/UX
        projectsHeading: "أحدث <span>المشاريع</span>",
        uiuxHeading: "تصميمات <span>UI/UX</span>",
        crmTitle: "نظام إدارة العملاء (CRM)",
        crmTech: "تطوير شامل (PHP, MySQL)",
        crmDesc: "نظام متكامل لإدارة العملاء والصلاحيات وتسجيل الدخول بكفاءة.",
        resortTitle: "منتجع هول إن وان",
        resortTech: "واجهة أمامية (HTML, CSS, JS)",
        resortDesc: "موقع حديث ومتجاوب لمنتجع جولف فاخر مع ميزات الحجز.",
        foodTitle: "موقع وجبات سريعة",
        foodTech: "واجهة أمامية / تصميم UI",
        foodDesc: "موقع تفاعلي شهي لسلسلة مطاعم وجبات سريعة.",
        travelTitle: "سياحة وسفر",
        travelTech: "واجهة أمامية (متجاوب)",
        travelDesc: "موقع وكالة سياحة يتميز بمعارض للوجهات ونماذج حجز.",
        flowWaveTitle: "فلو ويف",
        flowWaveTech: "تطوير شامل (إدارة المياه)",
        flowWaveDesc: "نظام ذكي لترشيد المياه ومنع التلوث، يساعد على مراقبة هدر المياه والحد منه بكفاءة عالية.",
        financeFlowTitle: "فاينانس فلو",
        financeFlowTech: "تطوير شامل (إدارة مالية)",
        financeFlowDesc: "منصة متكاملة لإدارة الماليات للشركات والأنشطة التجارية، تتبع الإيرادات والمصروفات والتقارير المالية.",
        fastFoodUiTitle: "تطبيق وجبات سريعة",
        figmaProto: "نموذج فيجما (Prototype)",
        fastFoodUiDesc: "واجهة تطبيق جذابة وشهية مصممة لتسهيل طلب الطعام وتتبع التوصيل بسلاسة.",
        realEstateTitle: "منزل الأحلام للعقارات",
        figmaUserFlow: "فيجما / مسار المستخدم",
        realEstateUiDesc: "منصة عقارية عصرية ونظيفة مصممة لتبسيط البحث عن العقارات، مع ميزات الجولات الافتراضية والبحث المتقدم.",
        golfUiTitle: "منتجع هول إن وان",
        uxResearch: "أبحاث UX / تصميم UI",
        golfUiDesc: "تجربة مستخدم فاخرة لمنتجع جولف راقٍ، تركز على عرض المرافق، العضويات، وسهولة الحجز.",
        // New UI/UX card (card 4) - edit these Arabic texts
        uiDesign4Title: "تصميم UI/UX جديد",
        uiDesign4Tech: "فيجما / UI/UX",
        uiDesign4Desc: "وصف مختصر لهذا التصميم يكتب هنا. استبدل هذا النص بملخص من جملة أو جملتين.",
        viewDesign: "عرض التصميم",

        // Certificates & Experience
        expHeading: "خبـر<span>اتي</span>",
        designExpTitle: "مصمم جرافيك و واجهات (UI/UX)",
        designExpDesc: "4 سنوات من الخبرة في إنشاء تصميمات تتمحور حول المستخدم، الهويات البصرية، والنماذج التفاعلية باستخدام أدوات مثل Figma و Adobe Suite.",
        devExpTitle: "مطور ويب شامل (Full-Stack)",
        devExpDesc: "3 سنوات من الخبرة العملية في بناء تطبيقات ويب ديناميكية باستخدام HTML, CSS, JavaScript, PHP, و MySQL.",
        trainingTitle: "تدريب التطوير العقاري",
        trainingDesc: "فترة تدريب في الشركة المصرية للتنمية العقارية، اكتسبت خلالها رؤى عملية حول سير العمل المؤسسي وإدارة الأنظمة.",
        certHeading: "شهـاد<span>اتي</span>",

        // Contact 
        contactHeading: "تواصل <span>معي</span>",
        contactDesc: "دعنا نعمل معاً! لا تتردد في التواصل عبر أي من هذه المنصات.",
        chatNow: "راسلني الآن",
        sendEmail: "أرسل إيميل",
        callNow: "اتصل الآن",
        connect: "تابعني",
        whatsappTitle: "واتساب",
        emailTitle: "البريد الإلكتروني",
        callTitle: "اتصل بي",
        linkedinTitle: "لينكد إن"
    }
};


function applyLanguage(lang) {
    if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
        document.body.setAttribute('lang', 'ar');
        if (langBtn) langBtn.innerText = 'EN';
    } else {
        document.body.removeAttribute('dir');
        document.body.setAttribute('lang', 'en');
        if (langBtn) langBtn.innerText = 'AR';
    }

    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    startTyping(lang);
    localStorage.setItem('selectedLang', lang);
}


if (langBtn) {
    langBtn.onclick = () => {
        const currentLang = localStorage.getItem('selectedLang') || 'en';
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        applyLanguage(newLang);
    };
}

window.onscroll = () => {
    if (menuIcon && navbar) {
        // لا تقفل الـ navbar إلا لو مش مفتوحة (يعني مش هيأثر على الـ scroll داخل القائمة)
        if (!navbar.classList.contains('active')) {
            menuIcon.classList.remove('bx-x');
        }
    }
}
