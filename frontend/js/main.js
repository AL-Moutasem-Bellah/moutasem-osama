/* ==================== 1. البيانات (الكتب + الترجمات) ==================== */

// قاعدة بيانات الكتب - مفتوحة على كل فئة ضمن ملف CSV أو API
const booksData = {};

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
        heroQuote: "Discover your next favorite story and embark on unforgettable journeys.",
        heroSub: "Explore thousands of books for free.",
        readBtn: "Read Now",
        rating: "Rating",
        author: "Author",
        categories: {
            trending: "Trending Books",
            science: "Science & Nature",
            literature: "Literature & Fiction",
            classics: "Classics",
            fiction: "Fiction",
            historical: "Historical",
            fantasy: "Fantasy",
            romance: "Romance",
            "young-adult": "Young Adult",
            "inspirational": "Inspirational",
            uncategorized: "Uncategorized"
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
            moutasem: "Moutasem Miia"
        },
        dropdownMenu: {
            categories: "Categories",
            authors: "Authors"
        },
        searchPageTitle: "Search Books"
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
        heroQuote: "اكتشف قصتك القادمة واشرع في رحلات لا تُنسى.",
        heroSub: "استكشف آلاف الكتب مجاناً.",
        readBtn: "إقرأ الآن",
        rating: "التقييم",
        author: "المؤلف",
        categories: {
            trending: "الكتب الشائعة",
            science: "العلوم والطبيعة",
            literature: "الأدب والروايات",
            classics: "الكتب الكلاسيكية",
            fiction: "الخيال",
            historical: "التاريخية",
            fantasy: "الخيال",
            romance: "الرومانس",
            "young-adult": "الشباب",
            "inspirational": "إلهامية",
            uncategorized: "غير مصنفة"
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
            osama: "أسامة تميم طيب",
            basil: "باسل  مسلماني",
            moutasem: "معتصم باللَّـه ميِّا"
        },
        dropdownMenu: {
            categories: "الفئات",
            authors: "المؤلفون"
        },
        searchPageTitle: "البحث عن الكتب"
    }
};

/* ==================== 2. التهيئة ==================== */
let currentLang = localStorage.getItem('lang') || 'en';
let isDarkMode = localStorage.getItem('theme') === 'dark';
let currentSlide = 0;
let sliderInterval;

const API_BASE_URL = 'http://localhost:8000';

function loadBooksFromLocalStorage() {
    const savedBooks = localStorage.getItem('booksData');
    if (!savedBooks) return;

    try {
        const parsed = JSON.parse(savedBooks);
        if (typeof parsed !== 'object' || parsed === null) return;

        // استعادة جميع الفئات كما هي من التخزين
        Object.keys(booksData).forEach(k => delete booksData[k]);
        Object.assign(booksData, parsed);
    } catch (e) {
        console.warn('خطأ في تحليل معلومات الكتب من localStorage', e);
    }
}

function saveBooksToLocalStorage() {
    localStorage.setItem('booksData', JSON.stringify(booksData));
}

function resetBooksData() {
    for (const key in booksData) {
        delete booksData[key];
    }
}

function normalizeGenres(genres) {
    if (!genres) return [];
    if (Array.isArray(genres)) return genres.map(g => String(g).trim());

    const raw = String(genres).trim();
    // محاولات لتحويل الشكل ['A','B'] إلى مصفوفة
    if (raw.startsWith('[') && raw.endsWith(']')) {
        try {
            // استبدال تنسيق القوائم غير الصالحة إلى JSON صالح
            const cleaned = raw.replace(/'/g, '"').replace(/,\s*/g, ',');
            const parsed = JSON.parse(cleaned);
            if (Array.isArray(parsed)) {
                return parsed.map(g => String(g).trim());
            }
        } catch (err) {
            // الفشل يعني صيغة خاصة، نتعامل معها لاحقاً
        }
    }

    return raw.split(',').map(g => g.trim()).filter(Boolean);
}

function detectCategory(genresArray) {
    const categories = genresArray.map(g => g.toLowerCase());
    if (categories.some(g => g.includes('science') || g.includes('nature') || g.includes('technology') || g.includes('sci'))) {
        return 'science';
    }
    if (categories.some(g => g.includes('literature') || g.includes('fiction') || g.includes('classics') || g.includes('novels') || g.includes('historical'))) {
        return 'literature';
    }
    return 'trending';
}

function getBookImage(book) {
    return book.img_url || book.img || book.image || 'https://via.placeholder.com/250x300?text=No+Image';
}

function normalizeBookToUI(book) {
    const genres = normalizeGenres(book.genres);
    const categories = (genres.length > 0 ? genres : ['uncategorized']).map(g => g.trim()).filter(Boolean);
    const category = detectCategory(genres);

    const rating = Number(book.avg_rating || book.rating || 0);
    const visualRating = Math.max(1, Math.min(5, Math.round(rating || 4)));

    const description = book.description || (book.desc && (book.desc.en || book.desc.ar)) || 'No description available';

    return {
        id: book.id,
        title: book.title || 'Untitled',
        author: book.author || 'Unknown',
        img: getBookImage(book),
        link: book.url || '#',
        rating: visualRating,
        category,
        categories,
        desc: {
            en: description,
            ar: description
        }
    };
}

async function fetchBooksFromBackend() {
    try {
        const response = await fetch(`${API_BASE_URL}/books?limit=100`);
        if (!response.ok) {
            console.warn('تعذر جلب الكتب من الباكند، سيتم استخدام localStorage أو CSV كاحتياط');
            return false;
        }

        const backendBooks = await response.json();
        if (!Array.isArray(backendBooks)) {
            console.warn('استجابة الكتب من الباكند غير متوقعة');
            return false;
        }

        resetBooksData();

        backendBooks.forEach(book => {
            const normalized = normalizeBookToUI(book);
            const genres = normalized.categories.length > 0 ? normalized.categories : ['Uncategorized'];

            genres.forEach(rawGenre => {
                const satSlug = rawGenre.toLowerCase().replace(/[^\w\-]+/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '');
                const categoryKey = satSlug || 'uncategorized';

                if (!booksData[categoryKey]) {
                    booksData[categoryKey] = [];
                }

                // تجنب التكرار حسب id إذا كان الكتاب محمّل من أكثر من فئة
                if (!booksData[categoryKey].some(b => b.id === normalized.id)) {
                    booksData[categoryKey].push(normalized);
                }
            });
        });

        saveBooksToLocalStorage();
        return true;
    } catch (error) {
        console.warn('خطأ في الاتصال بباكند الكتب', error);
        return false;
    }
}

async function loadBooksFromCSV() {
    const paths = [
        `${API_BASE_URL}/dataset/my_data.csv`,
        '/dataset/my_data.csv',
        '../dataset/my_data.csv',
        'dataset/my_data.csv'
    ];

    let csvText = null;
    for (const path of paths) {
        try {
            const res = await fetch(path);
            if (res.ok) {
                csvText = await res.text();
                break;
            }
        } catch (error) {
            // الاستمرار للتجربة بالمسار التالي
        }
    }

    if (!csvText) {
        console.warn('تعذر جلب ملف CSV من dataset');
        return false;
    }

    const rows = csvText.trim().split(/\r?\n/);
    if (rows.length < 2) return false;

    const headers = rows[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    const rawData = rows.slice(1);
    const parsed = [];

    rawData.forEach(line => {
        const values = [];
        let cell = '';
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                inQuotes = !inQuotes;
                continue;
            }
            if (ch === ',' && !inQuotes) {
                values.push(cell);
                cell = '';
            } else {
                cell += ch;
            }
        }
        values.push(cell);

        if (values.length >= headers.length) {
            const item = {};
            headers.forEach((header, idx) => {
                item[header] = values[idx] ? values[idx].trim() : '';
            });
            parsed.push(item);
        }
    });

    if (!parsed.length) return false;

    resetBooksData();

    parsed.forEach(book => {
        const normalized = normalizeBookToUI({
            id: Number(book.Id || book.id || 0),
            title: book.Book || book.title,
            author: book.Author || book.author,
            description: book.Description || book.description,
            genres: book.Genres || book.genres,
            avg_rating: Number((book.Avg_Rating || book.avg_rating || 0).toString().replace(',', '')),
            num_ratings: Number((book.Num_Ratings || book.num_ratings || 0).toString().replace(/,/g, '')),
            url: book.URL || book.url,
            img_url: book.Img_Url || book.Img_URL || book.img_url
        });

        const genres = normalized.categories.length > 0 ? normalized.categories : ['Uncategorized'];
        genres.forEach(rawGenre => {
            const genreKey = rawGenre.toLowerCase().replace(/[^\w\-]+/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '') || 'uncategorized';
            if (!booksData[genreKey]) {
                booksData[genreKey] = [];
            }
            if (!booksData[genreKey].some(b => b.id === normalized.id)) {
                booksData[genreKey].push(normalized);
            }
        });
    });

    saveBooksToLocalStorage();
    console.log('تم تحميل الكتب بنجاح من ملف CSV');
    return true;
}

function getCategoryLabel(categoryKey) {
    const t = translations[currentLang];
    const key = (categoryKey || '').toLowerCase().replace(/\s+/g, '-');

    if (t.categories && t.categories[key]) {
        return t.categories[key];
    }

    if (currentLang === 'ar') {
        const fallback = {
            classics: 'الكتب الكلاسيكية',
            fiction: 'الخيال',
            historical: 'التاريخية',
            fantasy: 'الخيال',
            romance: 'الرومانس',
            'young-adult': 'الشباب',
            uncategorized: 'غير مصنفة'
        };
        return fallback[key] || key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    return key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

async function loadTranslationsFromBackend() {
    try {
        const response = await fetch('/translations');
        if (!response.ok) {
            console.warn('تعذر تحميل الترجمات من الباكند، سيتم استخدام الترجمات المحلية');
            return;
        }

        const backendTranslations = await response.json();
        if (backendTranslations && typeof backendTranslations === 'object') {
            // دمج الترجمات لتكون متاحة كنسخة افتراضية
            Object.assign(translations, backendTranslations);
            console.log('تم تحميل الترجمات من الباكند بنجاح');
        }
    } catch (error) {
        console.warn('خطأ في الاتصال بباكند الترجمة', error);
    }
}

function hasLoadedBooks() {
    return Object.values(booksData).some(arr => Array.isArray(arr) && arr.length > 0);
}

/* ==================== Global Search Functions ==================== */

// التحكم بظهور/إخفاء شريط البحث في الـ Header
function toggleSearchBar() {
    const wrapper = document.getElementById('headerSearchBarWrapper');
    const input = document.getElementById('headerGlobalSearchInput');

    if (wrapper.style.display === 'none' || wrapper.style.display === '') {
        wrapper.style.display = 'block';
        input.focus();
    } else {
        wrapper.style.display = 'none';
        closeHeaderSearchBar();
    }
}

// إغلاق شريط البحث
function closeHeaderSearchBar() {
    const wrapper = document.getElementById('headerSearchBarWrapper');
    const input = document.getElementById('headerGlobalSearchInput');
    wrapper.style.display = 'none';
    input.value = '';
    document.getElementById('globalSearchResults').innerHTML = '';
}

// البحث من شريط البحث في Header
async function performHeaderSearch() {
    const query = document.getElementById('headerGlobalSearchInput').value.trim();
    await performGlobalSearch(query);
}

// دالة البحث العامة المعدّلة
async function performGlobalSearch(query = null) {
    if (query === null) {
        query = document.getElementById('globalSearchInput')?.value.trim() || '';
    }

    const resultsContainer = document.getElementById('globalSearchResults');
    const resultsSection = document.getElementById('headerSearchResultsSection');
    const clearBtn = document.querySelector('.btn-clear-global');

    if (!query) {
        resultsContainer.innerHTML = '';
        if (resultsSection) resultsSection.style.display = 'none';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }

    if (resultsSection) resultsSection.style.display = 'block';
    if (clearBtn) clearBtn.style.display = 'block';
    resultsContainer.innerHTML = '<div class="global-search-empty">جاري البحث...</div>';

    try {
        const token = localStorage.getItem('userToken');
        const headers = {
            'Content-Type': 'application/json'
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}/books/search/?q=${encodeURIComponent(query)}`, {
            method: 'GET',
            headers: headers
        });

        if (response.ok) {
            const books = await response.json();
            renderGlobalSearchResults(books);
        } else {
            resultsContainer.innerHTML = '<div class="global-search-empty">خطأ في البحث. حاول مرة أخرى.</div>';
        }
    } catch (error) {
        console.error('Search error:', error);
        resultsContainer.innerHTML = '<div class="global-search-empty">خطأ في الاتصال بالخادم.</div>';
    }
}

function renderGlobalSearchResults(books) {
    const resultsContainer = document.getElementById('globalSearchResults');

    if (books.length === 0) {
        resultsContainer.innerHTML = '<div class="global-search-empty">لم يتم العثور على نتائج</div>';
        return;
    }

    resultsContainer.innerHTML = '';

    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'global-search-result-card';

        const stars = Array(5).fill(0).map((_, i) =>
            `<i class="fa fa-star ${i < (book.avg_rating || 0) ? '' : 'far'}"></i>`
        ).join('');

        const bookUrl = book.url || '#';
        const readBtnText = currentLang === 'ar' ? 'إقرأ الآن' : 'Read Now';

        card.innerHTML = `
            <img src="${book.img_url || 'https://via.placeholder.com/200x300?text=No+Cover'}" alt="${book.title}" class="global-search-result-img">
            <div class="global-search-result-info">
                <div class="global-search-result-title">${book.title}</div>
                <div class="global-search-result-author">بقلم: ${book.author}</div>
                <div class="global-search-result-rating">${stars}</div>
            </div>
            <button class="global-search-read-btn" onclick="window.open('${bookUrl}')" title="${readBtnText}">
                <i class="fa fa-book"></i> ${readBtnText}
            </button>
        `;

        resultsContainer.appendChild(card);
    });
}

function clearGlobalSearch() {
    document.getElementById('globalSearchInput').value = '';
    document.getElementById('globalSearchResults').innerHTML = '';
    const resultsSection = document.getElementById('headerSearchResultsSection');
    if (resultsSection) resultsSection.style.display = 'none';
    document.querySelector('.btn-clear-global').style.display = 'none';
    document.getElementById('globalSearchInput').focus();
}

document.addEventListener('DOMContentLoaded', async () => {
    loadBooksFromLocalStorage();
    await loadTranslationsFromBackend();

    let loadedFromBackend = await fetchBooksFromBackend();
    if (!loadedFromBackend) {
        console.warn('سيتم عرض الكتب المحفوظة محلياً كاحتياط');

        if (!hasLoadedBooks()) {
            const loadedFromCSV = await loadBooksFromCSV();
            if (loadedFromCSV) {
                console.info('تم تحميل البيانات من CSV بنجاح');
                loadedFromBackend = true;
            } else {
                console.warn('تعذر تحميل البيانات من CSV أيضاً. سيتم عرض رسالة فارغة.');
            }
        }
    }

    applyLanguage(currentLang);
    if (isDarkMode) document.body.classList.add('dark-mode');

    try {
        if (typeof renderBooksByAuthors === 'function') {
            renderBooksByAuthors();
        } else {
            renderBooks();
        }
        startHeroSlider();
    } catch (err) {
        console.error('Error rendering books:', err);
    }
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

    // ترجمة الـ dropdown links
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');
    if (dropdownLinks.length >= 1) {
        dropdownLinks[0].textContent = lang === 'en' ? 'Categories' : 'الفئات';
        if (dropdownLinks[1]) {
            dropdownLinks[1].textContent = lang === 'en' ? 'Authors' : 'المؤلفون';
        }
        if (dropdownLinks[2]) {
            dropdownLinks[2].textContent = lang === 'en' ? 'Login' : 'تسجيل الدخول';
        }
    }

    document.querySelector('.logo-text').innerHTML = `OpenLibrary<span>Pro</span>`;

    // الهيرو
    if (currentSlide === 0) {
        document.getElementById('heroTitle').textContent = t.heroQuote;
        document.getElementById('heroSubtitle').textContent = t.heroSub;
    }
    document.querySelector('.btn-primary').textContent = t.startReading;
    document.querySelector('.btn-secondary').textContent = t.explore;

    // تحديث عنوان البحث
    const searchTitle = document.getElementById('searchPageTitle');
    if (searchTitle) {
        searchTitle.textContent = t.searchPageTitle;
    }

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

    // إزالة الـ animations القديمة
    textContainer.classList.remove('fade-in-animation', 'fade-out-animation', 'zoom-in-animation', 'zoom-out-animation');
    devSection.classList.remove('fade-in-animation', 'fade-out-animation', 'zoom-in-animation', 'zoom-out-animation');

    // تغيير الخلفية حسب الشريحة الحالية مع animation
    if (heroBg) {
        heroBg.classList.remove('hero-bg-animation');
        const bgUrl = heroBackgrounds[currentSlide];
        heroBg.style.backgroundImage = `url('${bgUrl}')`;
        // إعادة الـ animation
        void heroBg.offsetWidth;
        heroBg.classList.add('hero-bg-animation');
        console.log(`تم تغيير الخلفية للشريحة ${currentSlide}: ${bgUrl}`);
    }

    // إخفاء كل العناصر أولاً
    textContainer.style.display = 'none';
    devSection.style.display = 'none';

    // إظهار العناصر المناسبة للشريحة الحالية مع animation
    if (currentSlide === 0) {
        textContainer.style.display = 'block';
        textContainer.classList.add('fade-in-animation');
        document.getElementById('heroTitle').textContent = t.heroQuote;
        document.getElementById('heroSubtitle').textContent = t.heroSub;
    } else if (currentSlide === 1) {
        devSection.style.display = 'flex';
        devSection.classList.add('zoom-in-animation');
        document.getElementById('devOsama').textContent = t.developers.osama;
        document.getElementById('devBasil').textContent = t.developers.basil;
        document.getElementById('devMoutasem').textContent = t.developers.moutasem;




    } else if (currentSlide === 2) {
        textContainer.style.display = 'block';
        textContainer.classList.add('fade-in-animation');
        document.getElementById('heroTitle').textContent = t.devTitle;
        document.getElementById('heroSubtitle').textContent = t.devSubtitle;
    }
}

// --- عرض الكتب ---
function renderBooks() {
    const container = document.getElementById('mainContainer');
    container.innerHTML = '';
    const t = translations[currentLang];

    const categoriesWithBooks = Object.entries(booksData).filter(([_, books]) => Array.isArray(books) && books.length > 0);
    if (categoriesWithBooks.length === 0) {
        container.innerHTML = `<section class="category-section"><h3 class="category-title">${currentLang === 'ar' ? 'لا توجد كتب متاحة حالياً' : 'No books available right now'}</h3></section>`;
        return;
    }

    categoriesWithBooks.sort((a, b) => b[1].length - a[1].length);

    for (const [category, books] of categoriesWithBooks) {
        const section = document.createElement('section');
        section.className = 'category-section';

        const title = document.createElement('h3');
        title.className = 'category-title';

        const categoryLabel = getCategoryLabel(category);

        title.innerHTML = `<i class="fa fa-book-open"></i> ${categoryLabel}`;
        section.appendChild(title);

        const shelfContainer = document.createElement('div');
        shelfContainer.className = 'shelf-container';

        // أزرار التنقل (ثابتة الاتجاه)
        const btnPrev = document.createElement('button');
        btnPrev.className = 'scroll-btn scroll-left';
        btnPrev.innerHTML = '<i class="fa fa-chevron-left"></i>';
        btnPrev.onclick = () => scrollShelf(category, -300);

        const btnNext = document.createElement('button');
        btnNext.className = 'scroll-btn scroll-right';
        btnNext.innerHTML = '<i class="fa fa-chevron-right"></i>';
        btnNext.onclick = () => scrollShelf(category, 300);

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

            card.innerHTML = `
                <img src="${book.img}" alt="${book.title}" class="book-cover" onerror="this.onerror=null; this.src='https://via.placeholder.com/250x300?text=No+Image';">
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

    return;
}
function scrollShelf(categoryId, amount) {
    const slider = document.getElementById(`slider-${categoryId}`);
    // التحريك بسيط لأن الاتجاه ثابت LTR
    slider.scrollBy({ left: amount, behavior: 'smooth' });
}

function scrollToContent() {
    document.getElementById('mainContainer').scrollIntoView({ behavior: 'smooth' });
}