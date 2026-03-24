/* ==================== 1. البيانات (الكتب + الترجمات) ==================== */

// قاعدة بيانات الكتب
const booksData = {
    trending: [
        { id: 1, title: "Physics", author: "Aristotle", rating: 5, img: "https://covers.openlibrary.org/b/id/10523097-L.jpg", desc: { en: "Classical physics foundations.", ar: "أسس الفيزياء الكلاسيكية." } },
        { id: 2, title: "The Red Pyramid", author: "Rick Riordan", rating: 4, img: "https://covers.openlibrary.org/b/id/12604082-L.jpg", desc: { en: "Egyptian mythology adventure.", ar: "مغامرة في الأساطير المصرية." } },
        { id: 3, title: "Shatter Me", author: "Tahereh Mafi", rating: 5, img: "https://covers.openlibrary.org/b/id/10531584-L.jpg", desc: { en: "Dystopian thriller.", ar: "رواية ديستوبية مثيرة." } },
        { id: 4, title: "Outliers", author: "Malcolm Gladwell", rating: 4, img: "https://covers.openlibrary.org/b/id/8392687-L.jpg", desc: { en: "The story of success.", ar: "قصة النجاح والعوامل المؤثرة." } },
        { id: 5, title: "Fashion Crochet", author: "Caroline Horne", rating: 3, img: "https://covers.openlibrary.org/b/id/10580436-L.jpg", desc: { en: "Design and patterns.", ar: "تصاميم ونماذج الكروشيه." } },
        { id: 6, title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 5, img: "https://covers.openlibrary.org/b/id/7222246-L.jpg", desc: { en: "Classic American novel.", ar: "كلاسيكية أمريكية شهيرة." } },
        { id: 7, title: "Dune", author: "Frank Herbert", rating: 5, img: "https://covers.openlibrary.org/b/id/10398286-L.jpg", desc: { en: "Epic science fiction.", ar: "ملحمة خيال علمي." } },
        { id: 8, title: "Atomic Habits", author: "James Clear", rating: 5, img: "https://covers.openlibrary.org/b/id/12843431-L.jpg", desc: { en: "Building good habits.", ar: "بناء العادات الحسنة." } }
    ],
    science: [
        { id: 9, title: "Cosmos", author: "Carl Sagan", rating: 5, img: "https://covers.openlibrary.org/b/id/9256191-L.jpg", desc: { en: "The universe and us.", ar: "الكون ونحن." } },
        { id: 10, title: "A Brief History of Time", author: "Stephen Hawking", rating: 5, img: "https://covers.openlibrary.org/b/id/12520892-L.jpg", desc: { en: "From big bang to black holes.", ar: "من الانفجار العظيم للثقوب السوداء." } },
        { id: 11, title: "The Selfish Gene", author: "Richard Dawkins", rating: 4, img: "https://covers.openlibrary.org/b/id/12665640-L.jpg", desc: { en: "Evolutionary biology.", ar: "علم الأحياء التطوري." } },
        { id: 12, title: "Sapiens", author: "Yuval Noah Harari", rating: 5, img: "https://covers.openlibrary.org/b/id/12470788-L.jpg", desc: { en: "Brief history of mankind.", ar: "تاريخ موجز للبشرية." } },
        { id: 13, title: "Astrophysics", author: "Neil deGrasse Tyson", rating: 4, img: "https://covers.openlibrary.org/b/id/8243026-L.jpg", desc: { en: "People in a hurry.", ar: "الفيزياء الفلكية لمن هم في عجلة." } },
        { id: 14, title: "The Code Breaker", author: "Walter Isaacson", rating: 5, img: "https://covers.openlibrary.org/b/id/10574744-L.jpg", desc: { en: "Gene editing future.", ar: "مستقبل تحرير الجينات." } },
        { id: 15, title: "Seven Brief Lessons", author: "Carlo Rovelli", rating: 4, img: "https://covers.openlibrary.org/b/id/12604082-L.jpg", desc: { en: "Physics lessons.", ar: "سبعة دروس موجزة في الفيزياء." } },
        { id: 16, title: "Silent Spring", author: "Rachel Carson", rating: 5, img: "https://covers.openlibrary.org/b/id/12716383-L.jpg", desc: { en: "Environmental science.", ar: "علم البيئة الكلاسيكي." } }
    ],
    literature: [
        { id: 17, title: "1984", author: "George Orwell", rating: 5, img: "https://covers.openlibrary.org/b/id/12558667-L.jpg", desc: { en: "Big brother is watching.", ar: "الأخ الأكبر يراقبك." } },
        { id: 18, title: "The Alchemist", author: "Paulo Coelho", rating: 4, img: "https://covers.openlibrary.org/b/id/12702580-L.jpg", desc: { en: "Follow your dreams.", ar: "اتبع أحلامك." } },
        { id: 19, title: "Hamlet", author: "William Shakespeare", rating: 5, img: "https://covers.openlibrary.org/b/id/12701041-L.jpg", desc: { en: "The prince of Denmark.", ar: "أمير الدنمارك." } },
        { id: 20, title: "The Hobbit", author: "J.R.R. Tolkien", rating: 5, img: "https://covers.openlibrary.org/b/id/12623358-L.jpg", desc: { en: "An unexpected journey.", ar: "رحلة غير متوقعة." } },
        { id: 21, title: "Crime and Punishment", author: "Fyodor Dostoevsky", rating: 5, img: "https://covers.openlibrary.org/b/id/12678120-L.jpg", desc: { en: "Moral dilemmas.", ar: "الجريمة والعقاب." } },
        { id: 22, title: "Don Quixote", author: "Miguel de Cervantes", rating: 4, img: "https://covers.openlibrary.org/b/id/12836254-L.jpg", desc: { en: "Knight from La Mancha.", ar: "فارس من لامانشا." } },
        { id: 23, title: "Pride and Prejudice", author: "Jane Austen", rating: 5, img: "https://covers.openlibrary.org/b/id/12838703-L.jpg", desc: { en: "Classic romance.", ar: "كبرياء وتحامل." } },
        { id: 24, title: "The Stranger", author: "Albert Camus", rating: 4, img: "https://covers.openlibrary.org/b/id/12543054-L.jpg", desc: { en: "Absurdist fiction.", ar: "رواية عبثية فلسفية." } }
    ]
};

// صور الخلفية للهيرو سيكشن
const heroBackgrounds = [
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&h=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507842217153-656edd0b6eaa?q=80&w=2000&h=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2000&h=900&auto=format&fit=crop'
];

// قاموس الترجمة
const translations = {
    en: {
        title: "Open Library Pro",
        browse: "Browse",
        assistant: "Assistant",
        startReading: "Start Reading",
        explore: "Explore Library",
        aboutTitle: "About Library",
        aboutText: "A project aiming to create a web page for every book ever published.",
        follow: "Follow Us",
        developers: "Developers",
        heroQuote: "Reading is to the mind what exercise is to the body.",
        heroSub: "Explore thousands of books for free.",
        readBtn: "Read Now",
        rating: "Rating",
        author: "Author",
        categories: {
            trending: "Trending Books",
            science: "Science & Nature",
            literature: "Literature & Fiction"
        },
        devTitle: "Discover Reading",
        devSubtitle: "Join millions of readers worldwide",
        footer: {
            about: "About Library",
            text: "A project aiming to create a web page for every book ever published.",
            follow: "Follow Us",
            copyright: "© 2026 Open Library Pro | Developers: Osama, Basil, Moutasem"
        },
        developers: {
            osama: "Osama Taip",
            basil: "Basil Mslmani",
            moutasem: "AL_Moutasem Bellah Miia"
        },
        dropdownMenu: {
            categories: "Categories",
            authors: "Authors"
        }
    },
    ar: {
        title: "المكتبة الرقمية برو",
        browse: "تصفح",
        assistant: "المساعد",
        startReading: "ابدأ القراءة",
        explore: "استكشف المكتبة",
        aboutTitle: "حول المكتبة",
        aboutText: "مشروع يهدف لبناء صفحة ويب لكل كتاب تم نشره، نسعى لتوفير المعرفة للجميع.",
        follow: "تابعنا",
        developers: "المطورون",
        heroQuote: "القراءة للعقل كالرياضة للجسم.",
        heroSub: "استكشف آلاف الكتب مجاناً.",
        readBtn: "إقرأ الآن",
        rating: "التقييم",
        author: "المؤلف",
        categories: {
            trending: "الكتب الشائعة",
            science: "العلوم والطبيعة",
            literature: "الأدب والروايات"
        },
        devTitle: "اكتشف القراءة",
        devSubtitle: "انضم لملايين القراء حول العالم",
        footer: {
            about: "حول المكتبة",
            text: "مشروع يهدف لبناء صفحة ويب لكل كتاب تم نشره، نسعى لتوفير المعرفة للجميع.",
            follow: "تابعنا",
            copyright: "© 2026 المكتبة الرقمية برو | المطورون: أسامة، باسل، معتصم"
        },
        developers: {
            osama: "أسامة طيب",
            basil: "باسل مسلماني",
            moutasem: "المعتصم باللـه ميا"
        },
        dropdownMenu: {
            categories: "الفئات",
            authors: "المؤلفون"
        }
    }
};

/* ==================== 2. التهيئة ==================== */
let currentLang = localStorage.getItem('lang') || 'en';
let isDarkMode = localStorage.getItem('theme') === 'dark';
let currentSlide = 0;
let sliderInterval;

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    if (isDarkMode) document.body.classList.add('dark-mode');
    renderBooks();
    startHeroSlider();
});

/* ==================== 3. الوظائف ==================== */

// --- تبديل اللغة ---
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
    renderBooks();
}

function applyLanguage(lang) {
    const t = translations[lang];
    const isRTL = lang === 'ar';

    // إعداد الاتجاه للصفحة
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.body.className = isRTL ? 'rtl-mode' : 'ltr-mode';
    if (isDarkMode) document.body.classList.add('dark-mode');

    // النصوص
    document.getElementById('langToggle').textContent = lang === 'en' ? 'العربية' : 'English';
    document.getElementById('browseBtn').innerHTML = `${t.browse} <i class="fa fa-caret-down"></i>`;
    document.getElementById('assistantLabel').textContent = t.assistant;

    // ترجمة القائمة المنسدلة
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');
    if (dropdownLinks.length >= 2) {
        dropdownLinks[0].textContent = t.dropdownMenu.categories;
        dropdownLinks[1].textContent = t.dropdownMenu.authors;
    }

    document.querySelector('.logo-text').innerHTML = `OpenLibrary<span>Pro</span>`;

    // الهيرو
    if (currentSlide === 0) {
        document.getElementById('heroTitle').textContent = t.heroQuote;
        document.getElementById('heroSubtitle').textContent = t.heroSub;
    }
    document.querySelector('.btn-primary').textContent = t.startReading;
    document.querySelector('.btn-secondary').textContent = t.explore;

    // الفوتر
    const footerH3 = document.querySelectorAll('.footer-section h3');
    if (footerH3.length > 0) {
        footerH3[0].textContent = t.aboutTitle;
        footerH3[1].textContent = t.follow;
    }
    document.querySelector('.footer-section p').textContent = t.aboutText;
}

// --- الوضع الليلي ---
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('themeIcon');
    icon.className = isDark ? 'fa fa-sun' : 'fa fa-moon';
}

// --- سلايدر الهيرو ---
function startHeroSlider() {
    updateSlide();
    sliderInterval = setInterval(() => {
        changeSlide(1);
    }, 10000);
}

function changeSlide(direction) {
    currentSlide += direction;
    if (currentSlide > 2) currentSlide = 0;
    if (currentSlide < 0) currentSlide = 2;
    updateSlide();
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => changeSlide(1), 10000);
}

function updateSlide() {
    const textContainer = document.getElementById('heroTextContainer');
    const devSection = document.getElementById('developersSection');
    const heroBg = document.getElementById('heroBg');
    const t = translations[currentLang];

    // تغيير الخلفية حسب الشريحة الحالية
    if (heroBg) {
        const bgUrl = heroBackgrounds[currentSlide];
        heroBg.style.backgroundImage = `url('${bgUrl}')`;
        console.log(`تم تغيير الخلفية للشريحة ${currentSlide}: ${bgUrl}`);
    }

    // إخفاء كل العناصر أولاً
    textContainer.style.display = 'none';
    devSection.style.display = 'none';

    // إظهار العناصر المناسبة للشريحة الحالية
    if (currentSlide === 0) {
        textContainer.style.display = 'block';
        document.getElementById('heroTitle').textContent = t.heroQuote;
        document.getElementById('heroSubtitle').textContent = t.heroSub;
    } else if (currentSlide === 1) {
        devSection.style.display = 'flex';
    } else if (currentSlide === 2) {
        textContainer.style.display = 'block';
        document.getElementById('heroTitle').textContent = t.devTitle;
        document.getElementById('heroSubtitle').textContent = t.devSubtitle;
    }
}

// --- عرض الكتب ---
function renderBooks() {
    const container = document.getElementById('mainContainer');
    container.innerHTML = '';
    const t = translations[currentLang];

    for (const [category, books] of Object.entries(booksData)) {
        const section = document.createElement('section');
        section.className = 'category-section';

        const title = document.createElement('h3');
        title.className = 'category-title';
        title.innerHTML = `<i class="fa fa-book-open"></i> ${t.categories[category]}`;
        section.appendChild(title);

        const shelfContainer = document.createElement('div');
        shelfContainer.className = 'shelf-container';

        // أزرار التنقل (ثابتة الاتجاه)
        const btnPrev = document.createElement('button');
        btnPrev.className = 'scroll-btn scroll-left';
        btnPrev.innerHTML = '<i class="fa fa-chevron-left"></i>';
        btnPrev.onclick = () => scrollShelf(category, -300); // قيمة سالبة

        const btnNext = document.createElement('button');
        btnNext.className = 'scroll-btn scroll-right';
        btnNext.innerHTML = '<i class="fa fa-chevron-right"></i>';
        btnNext.onclick = () => scrollShelf(category, 300); // قيمة موجبة

        const slider = document.createElement('div');
        slider.className = 'books-slider';
        slider.id = `slider-${category}`;

        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';

            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                starsHtml += `<i class="fa fa-star ${i < book.rating ? '' : 'far'}"></i>`;
            }

            // ملاحظة: النصوص داخل الكرت تبقى بالإنجليزية أو العربية حسب الترجمة
            // ولكن اتجاه الكرت نفسه LTR ليناسب السلايدر
            card.innerHTML = `
                <img src="${book.img}" alt="${book.title}" class="book-cover">
                <button class="read-btn" onclick="window.open('${book.link}')">${t.readBtn}</button>
                
                <div class="book-info-popup">
                    <h4>${book.title}</h4>
                    <p>${t.author}: ${book.author}</p>
                    <div class="stars">${starsHtml}</div>
                    <hr style="margin:5px 0; opacity:0.3">
                    <p style="font-size:0.8rem">${book.desc[currentLang]}</p>
                </div>
            `;
            slider.appendChild(card);
        });

        shelfContainer.appendChild(btnPrev);
        shelfContainer.appendChild(slider);
        shelfContainer.appendChild(btnNext);
        section.appendChild(shelfContainer);
        container.appendChild(section);
    }
}

function scrollShelf(categoryId, amount) {
    const slider = document.getElementById(`slider-${categoryId}`);
    // التحريك بسيط لأن الاتجاه ثابت LTR
    slider.scrollBy({ left: amount, behavior: 'smooth' });
}

function scrollToContent() {
    document.getElementById('mainContainer').scrollIntoView({ behavior: 'smooth' });
}