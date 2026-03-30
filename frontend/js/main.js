/* ==================== 1. ط§ظ„ط¨ظٹط§ظ†ط§طھ ظˆط§ظ„طھط±ط¬ظ…ط§طھ ط§ظ„ظ…ط­ط¯ط«ط© ==================== */

const booksData = {};
const rawBooksData = {};

// طµظˆط± ط§ظ„ط®ظ„ظپظٹط© ظ„ظ„ظ‡ظٹط±ظˆ ط³ظٹظƒط´ظ†
const heroBackgrounds = [
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&h=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507842217153-656edd0b6eaa?q=80&w=2000&h=900&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2000&h=900&auto=format&fit=crop'
];

// ظ‚ط§ظ…ظˆط³ ط§ظ„طھط±ط¬ظ…ط©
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
            copyright: "آ© 2026 Open Library Pro | Developers: Osama, Basil, Moutasem"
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
        searchPlaceholder: "Search by title, author, or description...",
        noResults: "No search results found",
        noBooks: "No books available right now",
        assistant: {
            title: "Smart Assistant",
            greeting: "Hello! How can I help you today?",
            placeholder: "Type your question...",
            send: "Send",
            close: "Close",
            comingSoon: "This feature is coming soon. Thank you for your patience!"
        }
    },
    ar: {
        title: "ط§ظ„ظ…ظƒطھط¨ط© ط§ظ„ط±ظ‚ظ…ظٹط© ط¨ط±ظˆ",
        browse: "طھطµظپط­",
        assistant: "ط§ظ„ظ…ط³ط§ط¹ط¯",
        startReading: "ط§ط¨ط¯ط£ ط§ظ„ظ‚ط±ط§ط،ط©",
        explore: "ط§ط³طھظƒط´ظپ ط§ظ„ظ…ظƒطھط¨ط©",
        aboutTitle: "ط­ظˆظ„ ط§ظ„ظ…ظƒطھط¨ط©",
        aboutText: "ظ…ط´ط±ظˆط¹ ظٹظ‡ط¯ظپ ظ„ط¨ظ†ط§ط، طµظپط­ط© ظˆظٹط¨ ظ„ظƒظ„ ظƒطھط§ط¨ طھظ… ظ†ط´ط±ظ‡طŒ ظ†ط³ط¹ظ‰ ظ„طھظˆظپظٹط± ط§ظ„ظ…ط¹ط±ظپط© ظ„ظ„ط¬ظ…ظٹط¹.",
        follow: "طھط§ط¨ط¹ظ†ط§",
        developers: "ط§ظ„ظ…ط·ظˆط±ظˆظ†",
        heroQuote: "ط§ظƒطھط´ظپ ظ‚طµطھظƒ ط§ظ„ظ‚ط§ط¯ظ…ط© ظˆط§ط´ط±ط¹ ظپظٹ ط±ط­ظ„ط§طھ ظ„ط§ طھظڈظ†ط³ظ‰.",
        heroSub: "ط§ط³طھظƒط´ظپ ط¢ظ„ط§ظپ ط§ظ„ظƒطھط¨ ظ…ط¬ط§ظ†ط§ظ‹.",
        readBtn: "ط¥ظ‚ط±ط£ ط§ظ„ط¢ظ†",
        rating: "ط§ظ„طھظ‚ظٹظٹظ…",
        author: "ط§ظ„ظ…ط¤ظ„ظپ",
        categories: {
            trending: "ط§ظ„ظƒطھط¨ ط§ظ„ط´ط§ط¦ط¹ط©",
            science: "ط§ظ„ط¹ظ„ظˆظ… ظˆط§ظ„ط·ط¨ظٹط¹ط©",
            literature: "ط§ظ„ط£ط¯ط¨ ظˆط§ظ„ط±ظˆط§ظٹط§طھ",
            classics: "ط§ظ„ظƒطھط¨ ط§ظ„ظƒظ„ط§ط³ظٹظƒظٹط©",
            fiction: "ط§ظ„ط®ظٹط§ظ„",
            historical: "ط§ظ„طھط§ط±ظٹط®ظٹط©",
            fantasy: "ط§ظ„ط®ظٹط§ظ„",
            romance: "ط§ظ„ط±ظˆظ…ط§ظ†ط³",
            "young-adult": "ط§ظ„ط´ط¨ط§ط¨",
            "inspirational": "ط¥ظ„ظ‡ط§ظ…ظٹط©",
            uncategorized: "ط؛ظٹط± ظ…طµظ†ظپط©"
        },
        devTitle: "ط§ظƒطھط´ظپ ط§ظ„ظ‚ط±ط§ط،ط©",
        devSubtitle: "ط§ظ†ط¶ظ… ظ„ظ…ظ„ط§ظٹظٹظ† ط§ظ„ظ‚ط±ط§ط، ط­ظˆظ„ ط§ظ„ط¹ط§ظ„ظ…",
        footer: {
            about: "ط­ظˆظ„ ط§ظ„ظ…ظƒطھط¨ط©",
            text: "ظ…ط´ط±ظˆط¹ ظٹظ‡ط¯ظپ ظ„ط¨ظ†ط§ط، طµظپط­ط© ظˆظٹط¨ ظ„ظƒظ„ ظƒطھط§ط¨ طھظ… ظ†ط´ط±ظ‡طŒ ظ†ط³ط¹ظ‰ ظ„طھظˆظپظٹط± ط§ظ„ظ…ط¹ط±ظپط© ظ„ظ„ط¬ظ…ظٹط¹.",
         ,
        searchPlaceholder: "ط§ط¨ط­ط« ط¹ظ† ط¹ظ†ظˆط§ظ† ط£ظˆ ظ…ط¤ظ„ظپ ط£ظˆ ظˆطµظپ...",
        noResults: "ظ„ظ… ظٹطھظ… ط§ظ„ط¹ط«ظˆط± ط¹ظ„ظ‰ ظ†طھط§ط¦ط¬",
        noBooks: "ظ„ط§ طھظˆط¬ط¯ ظƒطھط¨ ظ…طھط§ط­ط© ط­ط§ظ„ظٹط§ظ‹",
        assistant: {
            title: "ط§ظ„ظ…ط³ط§ط¹ط¯ ط§ظ„ط°ظƒظٹ",
            greeting: "ظ…ط±ط­ط¨ط§! ظƒظٹظپ ظٹظ…ظƒظ†ظ†ظٹ ظ…ط³ط§ط¹ط¯طھظƒ ط§ظ„ظٹظˆظ…طں",
            placeholder: "ط§ظƒطھط¨ ط³ط¤ط§ظ„ظƒ...",
            send: "ط¥ط±ط³ط§ظ„",
            close: "ط¥ط؛ظ„ط§ظ‚",
            comingSoon: "ظ‡ط°ظ‡ ط§ظ„ظ…ظٹط²ط© ظ‚ط±ظٹط¨ط§ظ‹. ط´ظƒط±ط§ظ‹ ظ„طµط¨ط±ظƒ!"
        }   follow: "طھط§ط¨ط¹ظ†ط§",
        copyright: "آ© 2026 ط§ظ„ظ…ظƒطھط¨ط© ط§ظ„ط±ظ‚ظ…ظٹط© ط¨ط±ظˆ | ط§ظ„ظ…ط·ظˆط±ظˆظ†: ط£ط³ط§ظ…ط©طŒ ط¨ط§ط³ظ„طŒ ظ…ط¹طھطµظ…"
    },
    developers: {
        osama: "ط£ط³ط§ظ…ط© طھظ…ظٹظ… ط·ظٹط¨",
        basil: "ط¨ط§ط³ظ„  ظ…ط³ظ„ظ…ط§ظ†ظٹ",
        moutasem: "ظ…ط¹طھطµظ… ط¨ط§ظ„ظ„ظ‘ظژظ€ظ‡ ظ…ظٹظ‘ظگط§"
    },
    dropdownMenu: {
        categories: "ط§ظ„ظپط¦ط§طھ",
        authors: "ط§ظ„ظ…ط¤ظ„ظپظˆظ†"
    }
}
};

/* ==================== 2. ط§ظ„طھظ‡ظٹط¦ط© ==================== */
let currentLang = localStorage.getItem('lang') || 'en';
let isDarkMode = localStorage.getItem('theme') === 'dark';
let currentSlide = 0;
let sliderInterval;
let searchDebounceTimer = null;

const API_BASE_URL = 'http://localhost:8000';

function loadBooksFromLocalStorage() {
    const savedBooks = localStorage.getItem('booksData');
    if (!savedBooks) return;

    try {
        const parsed = JSON.parse(savedBooks);
        if (typeof parsed !== 'object' || parsed === null) return;

        // ط§ط³طھط¹ط§ط¯ط© ط¬ظ…ظٹط¹ ط§ظ„ظپط¦ط§طھ ظƒظ…ط§ ظ‡ظٹ ظ…ظ† ط§ظ„طھط®ط²ظٹظ†
        Object.keys(booksData).forEach(k => delete booksData[k]);
        Object.assign(booksData, parsed);
    } catch (e) {
        console.warn('ط®ط·ط£ ظپظٹ طھط­ظ„ظٹظ„ ظ…ط¹ظ„ظˆظ…ط§طھ ط§ظ„ظƒطھط¨ ظ…ظ† localStorage', e);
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
    // ظ…ط­ط§ظˆظ„ط§طھ ظ„طھط­ظˆظٹظ„ ط§ظ„ط´ظƒظ„ ['A','B'] ط¥ظ„ظ‰ ظ…طµظپظˆظپط©
    if (raw.startsWith('[') && raw.endsWith(']')) {
        try {
            // ط§ط³طھط¨ط¯ط§ظ„ طھظ†ط³ظٹظ‚ ط§ظ„ظ‚ظˆط§ط¦ظ… ط؛ظٹط± ط§ظ„طµط§ظ„ط­ط© ط¥ظ„ظ‰ JSON طµط§ظ„ط­
            const cleaned = raw.replace(/'/g, '"').replace(/,\s*/g, ',');
            const parsed = JSON.parse(cleaned);
            if (Array.isArray(parsed)) {
                return parsed.map(g => String(g).trim());
            }
        } catch (err) {
            // ط§ظ„ظپط´ظ„ ظٹط¹ظ†ظٹ طµظٹط؛ط© ط®ط§طµط©طŒ ظ†طھط¹ط§ظ…ظ„ ظ…ط¹ظ‡ط§ ظ„ط§ط­ظ‚ط§ظ‹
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
    // ط¥ط°ط§ ظƒط§ظ†طھ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ…ط·ط¨ط¹ط© ط¨ط§ظ„ظپط¹ظ„ ظˆظپظٹظ‡ط§ طµظˆط±ط© طµط­ظٹط­ط©طŒ ط§ط³طھط®ط¯ظ…ظ‡ط§
    if (book.img && book.img !== 'https://via.placeholder.com/250x300?text=No+Image') {
        return book.img;
    }

    // ط§ط¨ط­ط« ط¹ظ† ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط£طµظ„ظٹط© ط¨ط§ط³طھط®ط¯ط§ظ… id ظ„ظ„ط­طµظˆظ„ ط¹ظ„ظ‰ ط§ظ„طµظˆط±ط© ط§ظ„طµط­ظٹط­ط©
    if (book.id && rawBooksData[book.id]) {
        const originalBook = rawBooksData[book.id];
        return originalBook.Img_Url || originalBook.img_url || originalBook.Img_URL || 'https://via.placeholder.com/250x300?text=No+Image';
    }

    // ط§ظ„ط®ظٹط§ط±ط§طھ ط§ظ„ط§ط­طھظٹط§ط·ظٹط©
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
            console.warn('طھط¹ط°ط± ط¬ظ„ط¨ ط§ظ„ظƒطھط¨ ظ…ظ† ط§ظ„ط¨ط§ظƒظ†ط¯طŒ ط³ظٹطھظ… ط§ط³طھط®ط¯ط§ظ… localStorage ط£ظˆ CSV ظƒط§ط­طھظٹط§ط·');
            return false;
        }

        const backendBooks = await response.json();
        if (!Array.isArray(backendBooks)) {
            console.warn('ط§ط³طھط¬ط§ط¨ط© ط§ظ„ظƒطھط¨ ظ…ظ† ط§ظ„ط¨ط§ظƒظ†ط¯ ط؛ظٹط± ظ…طھظˆظ‚ط¹ط©');
            return false;
        }

        resetBooksData();

        backendBooks.forEach(book => {
            // ط­ظپط¸ ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط£طµظ„ظٹط© ط¨ط§ط³طھط®ط¯ط§ظ… id ظƒظ…ظپطھط§ط­ ظ„ظ„ظˆطµظˆظ„ ط¥ظ„ظ‰ ط§ظ„طµظˆط± ط§ظ„طµط­ظٹط­ط©
            if (book.id) {
                rawBooksData[book.id] = book;
            }
            const normalized = normalizeBookToUI(book);
            const genres = normalized.categories.length > 0 ? normalized.categories : ['Uncategorized'];

            genres.forEach(rawGenre => {
                const satSlug = rawGenre.toLowerCase().replace(/[^\w\-]+/g, '-').replace(/--+/g, '-').replace(/^-|-$/g, '');
                const categoryKey = satSlug || 'uncategorized';

                if (!booksData[categoryKey]) {
                    booksData[categoryKey] = [];
                }

                // طھط¬ظ†ط¨ ط§ظ„طھظƒط±ط§ط± ط­ط³ط¨ id ط¥ط°ط§ ظƒط§ظ† ط§ظ„ظƒطھط§ط¨ ظ…ط­ظ…ظ‘ظ„ ظ…ظ† ط£ظƒط«ط± ظ…ظ† ظپط¦ط©
                if (!booksData[categoryKey].some(b => b.id === normalized.id)) {
                    booksData[categoryKey].push(normalized);
                }
            });
        });

        saveBooksToLocalStorage();
        return true;
    } catch (error) {
        console.warn('ط®ط·ط£ ظپظٹ ط§ظ„ط§طھطµط§ظ„ ط¨ط¨ط§ظƒظ†ط¯ ط§ظ„ظƒطھط¨', error);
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
            // ط§ظ„ط§ط³طھظ…ط±ط§ط± ظ„ظ„طھط¬ط±ط¨ط© ط¨ط§ظ„ظ…ط³ط§ط± ط§ظ„طھط§ظ„ظٹ
        }
    }

    if (!csvText) {
        console.warn('طھط¹ط°ط± ط¬ظ„ط¨ ظ…ظ„ظپ CSV ظ…ظ† dataset');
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
        // ط­ظپط¸ ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط£طµظ„ظٹط© ط¨ط§ط³طھط®ط¯ط§ظ… id ظƒظ…ظپطھط§ط­ ظ„ظ„ظˆطµظˆظ„ ط¥ظ„ظ‰ ط§ظ„طµظˆط± ط§ظ„طµط­ظٹط­ط© ظ…ظ† CSV
        const bookId = Number(book.Id || book.id || 0);
        if (bookId) {
            rawBooksData[bookId] = book;
        }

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
    console.log('طھظ… طھط­ظ…ظٹظ„ ط§ظ„ظƒطھط¨ ط¨ظ†ط¬ط§ط­ ظ…ظ† ظ…ظ„ظپ CSV');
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
            classics: 'ط§ظ„ظƒطھط¨ ط§ظ„ظƒظ„ط§ط³ظٹظƒظٹط©',
            fiction: 'ط§ظ„ط®ظٹط§ظ„',
            historical: 'ط§ظ„طھط§ط±ظٹط®ظٹط©',
            fantasy: 'ط§ظ„ط®ظٹط§ظ„',
            romance: 'ط§ظ„ط±ظˆظ…ط§ظ†ط³',
            'young-adult': 'ط§ظ„ط´ط¨ط§ط¨',
            uncategorized: 'ط؛ظٹط± ظ…طµظ†ظپط©'
        };
        return fallback[key] || key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    return key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

async function loadTranslationsFromBackend() {
    try {
        const response = await fetch('/translations');
        if (!response.ok) {
            console.warn('طھط¹ط°ط± طھط­ظ…ظٹظ„ ط§ظ„طھط±ط¬ظ…ط§طھ ظ…ظ† ط§ظ„ط¨ط§ظƒظ†ط¯طŒ ط³ظٹطھظ… ط§ط³طھط®ط¯ط§ظ… ط§ظ„طھط±ط¬ظ…ط§طھ ط§ظ„ظ…ط­ظ„ظٹط©');
            return;
        }

        const backendTranslations = await response.json();
        if (backendTranslations && typeof backendTranslations === 'object') {
            // ط¯ظ…ط¬ ط§ظ„طھط±ط¬ظ…ط§طھ ظ„طھظƒظˆظ† ظ…طھط§ط­ط© ظƒظ†ط³ط®ط© ط§ظپطھط±ط§ط¶ظٹط©
            Object.assign(translations, backendTranslations);
            console.log('طھظ… طھط­ظ…ظٹظ„ ط§ظ„طھط±ط¬ظ…ط§طھ ظ…ظ† ط§ظ„ط¨ط§ظƒظ†ط¯ ط¨ظ†ط¬ط§ط­');
        }
    } catch (error) {
        console.warn('ط®ط·ط£ ظپظٹ ط§ظ„ط§طھطµط§ظ„ ط¨ط¨ط§ظƒظ†ط¯ ط§ظ„طھط±ط¬ظ…ط©', error);
    }
}

function hasLoadedBooks() {
    return Object.values(booksData).some(arr => Array.isArray(arr) && arr.length > 0);
}

document.addEventListener('DOMContentLoaded', async () => {
    const __savedBooksRaw = localStorage.getItem('booksData');
    const __savedBooksBytes = __savedBooksRaw ? __savedBooksRaw.length : 0;

    // #region agent log
    fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H3', location: 'frontend/js/main.js:DOMContentLoaded', message: 'localStorage booksData presence', data: { hasSavedBooks: !!__savedBooksRaw, savedBooksBytes: __savedBooksBytes }, timestamp: Date.now() }) }).catch(() => { });
    // #endregion

    // #region agent log
    window.addEventListener('error', (event) => {
        const err = event && event.error;
        fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H1', location: 'frontend/js/main.js:window.error', message: 'Unhandled JS error during runtime', data: { message: err && err.message, stack: err && err.stack, filename: event && event.filename, lineno: event && event.lineno, colno: event && event.colno }, timestamp: Date.now() }) }).catch(() => { });
    }, { once: true });
    // #endregion

    // #region agent log
    window.addEventListener('unhandledrejection', (event) => {
        const reason = event && event.reason;
        fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H2', location: 'frontend/js/main.js:window.unhandledrejection', message: 'Unhandled promise rejection during runtime', data: { message: reason && (reason.message ? reason.message : null), stack: reason && reason.stack ? reason.stack : null, raw: reason ? String(reason) : null }, timestamp: Date.now() }) }).catch(() => { });
    }, { once: true });
    // #endregion

    loadBooksFromLocalStorage();
    const __totalBooksCountAfterLocal = Object.values(booksData).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
    const __categoriesSampleAfterLocal = Object.entries(booksData)
        .slice(0, 3)
        .map(([k, v]) => ({ key: k, isArray: Array.isArray(v), len: Array.isArray(v) ? v.length : null }));
    // #region agent log
    fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H3', location: 'frontend/js/main.js:after-loadBooksFromLocalStorage', message: 'state after localStorage load', data: { hasLoadedBooks: hasLoadedBooks(), totalBooksCount: __totalBooksCountAfterLocal, categoriesSample: __categoriesSampleAfterLocal }, timestamp: Date.now() }) }).catch(() => { });
    // #endregion

    await loadTranslationsFromBackend();

    let loadedFromCSV = false;
    let loadedFromBackend = await fetchBooksFromBackend();
    if (!loadedFromBackend) {
        console.warn('ط³ظٹطھظ… ط¹ط±ط¶ ط§ظ„ظƒطھط¨ ط§ظ„ظ…ط­ظپظˆط¸ط© ظ…ط­ظ„ظٹط§ظ‹ ظƒط§ط­طھظٹط§ط·');

        if (!hasLoadedBooks()) {
            loadedFromCSV = await loadBooksFromCSV();
            if (loadedFromCSV) {
                console.info('طھظ… طھط­ظ…ظٹظ„ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ…ظ† CSV ط¨ظ†ط¬ط§ط­');
                loadedFromBackend = true;
            } else {
                console.warn('طھط¹ط°ط± طھط­ظ…ظٹظ„ ط§ظ„ط¨ظٹط§ظ†ط§طھ ظ…ظ† CSV ط£ظٹط¶ط§ظ‹. ط³ظٹطھظ… ط¹ط±ط¶ ط±ط³ط§ظ„ط© ظپط§ط±ط؛ط©.');
            }
        }
    }

    const __totalBooksCountAfterAllLoads = Object.values(booksData).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
    // #region agent log
    fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H2', location: 'frontend/js/main.js:after-backend-csv', message: 'state after backend/CSV attempts', data: { loadedFromBackend: loadedFromBackend, loadedFromCSV: loadedFromCSV, hasLoadedBooks: hasLoadedBooks(), totalBooksCount: __totalBooksCountAfterAllLoads }, timestamp: Date.now() }) }).catch(() => { });
    // #endregion

    applyLanguage(currentLang);
    if (isDarkMode) document.body.classList.add('dark-mode');

    if (typeof renderBooksByAuthors === 'function') {
        renderBooksByAuthors();
    } else {
        renderBooks();
    }
    startHeroSlider();
    setupAssistantPanel();
});

/* ==================== 3. ط§ظ„ظˆط¸ط§ط¦ظپ ==================== */

// --- طھط¨ط¯ظٹظ„ ط§ظ„ظ„ط؛ط© ---
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
    renderBooks();
}

function applyLanguage(lang) {
    const t = translations[lang];
    const isRTL = lang === 'ar';

    // ط¥ط¹ط¯ط§ط¯ ط§ظ„ط§طھط¬ط§ظ‡ ظ„ظ„طµظپط­ط©
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.body.className = isRTL ? 'rtl-mode' : 'ltr-mode';
    if (isDarkMode) document.body.classList.add('dark-mode');

    // ط§ظ„ظ†طµظˆطµ
    const langToggle = document.getElementById('langToggle');
    if (langToggle) langToggle.textContent = lang === 'en' ? 'ط§ظ„ط¹ط±ط¨ظٹط©' : 'English';

    const browseBtn = document.getElementById('browseBtn');
    if (browseBtn) browseBtn.innerHTML = `${t.browse} <i class="fa fa-caret-down"></i>`;

    const assistantLabel = document.getElementById('assistantLabel');
    if (assistantLabel) assistantLabel.textContent = t.assistant;

    // طھط­ط¯ظٹط« ط§ظ„ط¨ط­ط« placeholder
    const searchInput = document.getElementById('headerGlobalSearchInput');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    // طھط±ط¬ظ…ط© ط§ظ„ظ‚ط§ط¦ظ…ط© ط§ظ„ظ…ظ†ط³ط¯ظ„ط©
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');
    if (dropdownLinks.length >= 2) {
        dropdownLinks[0].textContent = t.dropdownMenu.categories;
        dropdownLinks[1].textContent = t.dropdownMenu.authors;
    }

    document.querySelector('.logo-text').innerHTML = `OpenLibrary<span>Pro</span>`;

    // ط§ظ„ظ‡ظٹط±ظˆ
    if (currentSlide === 0) {
        const heroTitle = document.getElementById('heroTitle');
        const heroSubtitle = document.getElementById('heroSubtitle');
        if (heroTitle) heroTitle.textContent = t.heroQuote;
        if (heroSubtitle) heroSubtitle.textContent = t.heroSub;
    }

    const btnPrimary = document.querySelector('.btn-primary');
    if (btnPrimary) btnPrimary.textContent = t.startReading;

    const btnSecondary = document.querySelector('.btn-secondary');
    if (btnSecondary) btnSecondary.textContent = t.explore;

    // ط§ظ„ظپظˆطھط±
    const footerH3 = document.querySelectorAll('.footer-section h3');
    if (footerH3.length > 0) {
        footerH3[0].textContent = t.aboutTitle;
        if (footerH3[1]) footerH3[1].textContent = t.follow;
    }

    const footerP = document.querySelector('.footer-section p');
    if (footerP) footerP.textContent = t.aboutText;

    // طھط­ط¯ظٹط« Assistant Panel
    const assistantTitle = document.getElementById('assistantTitle');
    if (assistantTitle) assistantTitle.textContent = t.assistant.title;

    const assistantInput = document.getElementById('assistantInput');
    if (assistantInput) assistantInput.placeholder = t.assistant.placeholder;
}

// --- ط§ظ„ظˆط¶ط¹ ط§ظ„ظ„ظٹظ„ظٹ ---
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('themeIcon');
    icon.className = isDark ? 'fa fa-sun' : 'fa fa-moon';
}

// --- ط³ظ„ط§ظٹط¯ط± ط§ظ„ظ‡ظٹط±ظˆ ---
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

    // ط¥ط²ط§ظ„ط© ط§ظ„ظ€ animations ط§ظ„ظ‚ط¯ظٹظ…ط©
    textContainer.classList.remove('fade-in-animation', 'fade-out-animation', 'zoom-in-animation', 'zoom-out-animation');
    devSection.classList.remove('fade-in-animation', 'fade-out-animation', 'zoom-in-animation', 'zoom-out-animation');

    // طھط؛ظٹظٹط± ط§ظ„ط®ظ„ظپظٹط© ط­ط³ط¨ ط§ظ„ط´ط±ظٹط­ط© ط§ظ„ط­ط§ظ„ظٹط© ظ…ط¹ animation
    if (heroBg) {
        heroBg.classList.remove('hero-bg-animation');
        const bgUrl = heroBackgrounds[currentSlide];
        heroBg.style.backgroundImage = `url('${bgUrl}')`;
        // ط¥ط¹ط§ط¯ط© ط§ظ„ظ€ animation
        void heroBg.offsetWidth;
        heroBg.classList.add('hero-bg-animation');
        console.log(`طھظ… طھط؛ظٹظٹط± ط§ظ„ط®ظ„ظپظٹط© ظ„ظ„ط´ط±ظٹط­ط© ${currentSlide}: ${bgUrl}`);
    }

    // ط¥ط®ظپط§ط، ظƒظ„ ط§ظ„ط¹ظ†ط§طµط± ط£ظˆظ„ط§ظ‹
    textContainer.style.display = 'none';
    devSection.style.display = 'none';

    // ط¥ط¸ظ‡ط§ط± ط§ظ„ط¹ظ†ط§طµط± ط§ظ„ظ…ظ†ط§ط³ط¨ط© ظ„ظ„ط´ط±ظٹط­ط© ط§ظ„ط­ط§ظ„ظٹط© ظ…ط¹ animation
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

// --- ط¹ط±ط¶ ط§ظ„ظƒطھط¨ ---
function renderBooks() {
    const container = document.getElementById('mainContainer');
    if (!container) {
        // #region agent log
        fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H5', location: 'frontend/js/main.js:renderBooks', message: 'mainContainer not found', data: { currentLang }, timestamp: Date.now() }) }).catch(() => { });
        // #endregion
        return;
    }

    container.innerHTML = '';
    const t = translations[currentLang];

    const categoriesWithBooks = Object.entries(booksData).filter(([_, books]) => Array.isArray(books) && books.length > 0);
    let __sampleBook = null;
    if (categoriesWithBooks.length > 0 && categoriesWithBooks[0][1] && categoriesWithBooks[0][1].length > 0) {
        __sampleBook = categoriesWithBooks[0][1][0];
    }
    const __sampleHasDesc = !!(__sampleBook && __sampleBook.desc);
    const __sampleDescKeys = __sampleHasDesc ? Object.keys(__sampleBook.desc) : [];
    const __sampleDescForLang = __sampleHasDesc ? __sampleBook.desc[currentLang] : null;
    const __sampleDescLen = (typeof __sampleDescForLang === 'string') ? __sampleDescForLang.length : null;
    // #region agent log
    fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H2', location: 'frontend/js/main.js:renderBooks', message: 'categoriesWithBooks computed', data: { currentLang, categoriesWithBooksCount: categoriesWithBooks.length, sampleBookId: __sampleBook && __sampleBook.id, sampleHasDesc: __sampleHasDesc, sampleDescKeys: __sampleDescKeys, sampleDescLen: __sampleDescLen }, timestamp: Date.now() }) }).catch(() => { });
    // #endregion
    if (categoriesWithBooks.length === 0) {
        container.innerHTML = `<section class="category-section"><h3 class="category-title">${t.noBooks}</h3></section>`;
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

        // ط£ط²ط±ط§ط± ط§ظ„طھظ†ظ‚ظ„ (ط«ط§ط¨طھط© ط§ظ„ط§طھط¬ط§ظ‡)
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
                <button class="read-btn" onclick="window.open('${book.link}', '_blank')" title="${t.readBtn}">${t.readBtn}</button>
                
                <div class="book-info-popup">
                    <h4>${book.title}</h4>
                    <p><strong>${t.author}:</strong> ${book.author}</p>
                    <div class="stars" title="${t.rating}">${starsHtml}</div>
                    <hr style="margin:8px 0; opacity:0.3">
                    <p class="book-desc">${book.desc[currentLang]}</p>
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
    // ط§ظ„طھط­ط±ظٹظƒ ط¨ط³ظٹط· ظ„ط£ظ† ط§ظ„ط§طھط¬ط§ظ‡ ط«ط§ط¨طھ LTR
    slider.scrollBy({ left: amount, behavior: 'smooth' });
}

function scrollToContent() {
    document.getElementById('mainContainer').scrollIntoView({ behavior: 'smooth' });
}

/* ==================== ظˆط¸ط§ط¦ظپ ط§ظ„ط¨ط­ط« ==================== */

// طھط¨ط¯ظٹظ„ ط´ط±ظٹط· ط§ظ„ط¨ط­ط« ظپظٹ ط§ظ„ظ‡ظٹط¯ط±
function toggleSearchBar() {
    const searchBarWrapper = document.getElementById('headerSearchBarWrapper');
    const searchResultsSection = document.getElementById('headerSearchResultsSection');
    const searchToggleBtn = document.getElementById('searchToggleBtn');

    if (searchBarWrapper.style.display === 'none' || searchBarWrapper.style.display === '') {
        // ط¥ط¸ظ‡ط§ط± ط´ط±ظٹط· ط§ظ„ط¨ط­ط«
        searchBarWrapper.style.display = 'block';
        searchResultsSection.style.display = 'block';
        document.getElementById('headerGlobalSearchInput').focus();
        searchToggleBtn.innerHTML = '<i class="fa fa-times"></i>';
    } else {
        // ط¥ط®ظپط§ط، ط´ط±ظٹط· ط§ظ„ط¨ط­ط«
        searchBarWrapper.style.display = 'none';
        searchResultsSection.style.display = 'none';
        document.getElementById('headerGlobalSearchInput').value = '';
        document.getElementById('globalSearchResults').innerHTML = '';
        searchToggleBtn.innerHTML = '<i class="fa fa-search"></i>';
    }
}

// ط¥ط؛ظ„ط§ظ‚ ط´ط±ظٹط· ط§ظ„ط¨ط­ط«
function closeHeaderSearchBar() {
    const searchBarWrapper = document.getElementById('headerSearchBarWrapper');
    const searchResultsSection = document.getElementById('headerSearchResultsSection');
    const searchToggleBtn = document.getElementById('searchToggleBtn');

    searchBarWrapper.style.display = 'none';
    searchResultsSection.style.display = 'none';
    document.getElementById('headerGlobalSearchInput').value = '';
    document.getElementById('globalSearchResults').innerHTML = '';
    searchToggleBtn.innerHTML = '<i class="fa fa-search"></i>';
}

// ط§ظ„ط¨ط­ط« ظپظٹ ط§ظ„ظ‡ظٹط¯ط±
async function performHeaderSearch() {
    const query = document.getElementById('headerGlobalSearchInput').value.trim().toLowerCase();
    const resultsContainer = document.getElementById('globalSearchResults');

    // Clear debounce timer
    if (searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
    }

    if (query.length < 2) {
        if (resultsContainer) resultsContainer.innerHTML = '';
        return;
    }

    // Set new debounce timer (300ms)
    searchDebounceTimer = setTimeout(async () => {
        try {
            // ط§ظ„ط¨ط­ط« ظ…ظ† ط®ظ„ط§ظ„ API
            const response = await fetch(`${API_BASE_URL}/books/search/?q=${encodeURIComponent(query)}&limit=30`);
            if (!response.ok) {
                throw new Error('ظپط´ظ„ ظپظٹ ط§ظ„ط¨ط­ط«');
            }

            const rawResults = await response.json();
            // طھط·ط¨ظٹط¹ ط§ظ„ظ†طھط§ط¦ط¬ ظ‚ط¨ظ„ ط§ظ„ط¹ط±ط¶
            const searchResults = rawResults.map(book => {
                rawBooksData[book.id] = book; // ط­ظپط¸ ط§ظ„ط¨ظٹط§ظ†ط§طھ ط§ظ„ط£طµظ„ظٹط©
                return normalizeBookToUI(book);
            });
            displaySearchResults(searchResults, resultsContainer);

        } catch (error) {
            console.warn('ط®ط·ط£ ظپظٹ ط§ظ„ط¨ط­ط« ظ…ظ† APIطŒ ط³ظٹطھظ… ط§ظ„ط¨ط­ط« ظ…ط­ظ„ظٹط§ظ‹:', error);

            // ط§ظ„ط¨ط­ط« ظ…ط­ظ„ظٹط§ظ‹ ظƒط§ط­طھظٹط§ط·
            const localResults = performLocalSearch(query);
            displaySearchResults(localResults, resultsContainer);
        }
    }, 300);
}

// ط§ظ„ط¨ط­ط« ط§ظ„ظ…ط­ظ„ظٹ
function performLocalSearch(query) {
    const results = [];

    for (const category in booksData) {
        if (booksData[category] && Array.isArray(booksData[category])) {
            booksData[category].forEach(book => {
                if (
                    book.title.toLowerCase().includes(query) ||
                    book.author.toLowerCase().includes(query) ||
                    (book.desc && book.desc[currentLang] && book.desc[currentLang].toLowerCase().includes(query))
                ) {
                    if (!results.find(b => b.id === book.id)) {
                        results.push(book);
                    }
                }
            });
        }
    }

    return results.slice(0, 30); // ط­ط¯ ط£ظ‚طµظ‰ 30 ظ†طھظٹط¬ط©
}

// ط¹ط±ط¶ ظ†طھط§ط¦ط¬ ط§ظ„ط¨ط­ط«
function displaySearchResults(results, container) {
    const t = translations[currentLang];

    if (results.length === 0) {
        container.innerHTML = `
            <div class="global-search-empty">
                <i class="fa fa-search"></i>
                <p>${t.noResults}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = results.map(book => {
        let starsHtml = '';
        for (let i = 0; i < 5; i++) {
            starsHtml += `<i class="fa fa-star ${i < book.rating ? '' : 'far'}"></i>`;
        }

        return `
            <div class="global-search-result-card">
                <img src="${book.img}" alt="${book.title}" class="global-search-result-img" 
                     onerror="this.onerror=null; this.src='https://via.placeholder.com/250x300?text=No+Image';">
                <div class="global-search-result-info">
                    <h4 class="global-search-result-title">${book.title}</h4>
                    <p class="global-search-result-author"><strong>${t.author}:</strong> ${book.author}</p>
                    <div class="global-search-result-rating">${starsHtml}</div>
                    <button class="global-search-read-btn" onclick="event.stopPropagation(); window.open('${book.link}', '_blank')">
                        <i class="fa fa-book-open"></i> ${t.readBtn}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

/* ==================== Smart Assistant Panel ==================== */

function setupAssistantPanel() {
    const assistantBtn = document.getElementById('assistantBtn');

    if (!assistantBtn) return;

    assistantBtn.addEventListener('click', toggleAssistantPanel);
}

function toggleAssistantPanel() {
    let chatPanel = document.getElementById('assistantChatPanel');

    if (!chatPanel) {
        createAssistantPanel();
        chatPanel = document.getElementById('assistantChatPanel');
    }

    if (chatPanel) {
        chatPanel.classList.toggle('show');
    }
}

function createAssistantPanel() {
    const t = translations[currentLang];

    let panel = document.getElementById('assistantChatPanel');
    if (panel) return;

    panel = document.createElement('div');
    panel.id = 'assistantChatPanel';
    panel.className = 'assistant-chat-panel';

    panel.innerHTML = `
        <div class="assistant-header">
            <h3 id="assistantTitle">${t.assistant.title}</h3>
            <button class="assistant-close-btn" onclick="toggleAssistantPanel()">
                <i class="fa fa-times"></i>
            </button>
        </div>
        
        <div class="assistant-messages" id="assistantMessages">
            <div class="assistant-message assistant-greeting">
                <p>${t.assistant.greeting}</p>
            </div>
        </div>
        
        <div class="assistant-input-area">
            <input type="text" id="assistantInput" class="assistant-input" 
                   placeholder="${t.assistant.placeholder}"
                   onkeypress="handleAssistantInput(event)">
            <button class="assistant-send-btn" onclick="sendAssistantMessage()">
                <i class="fa fa-paper-plane"></i>
            </button>
        </div>
    `;

    document.body.appendChild(panel);
}

function handleAssistantInput(event) {
    if (event.key === 'Enter') {
        sendAssistantMessage();
    }
}

function sendAssistantMessage() {
    const input = document.getElementById('assistantInput');
    if (!input) return;

    const message = input.value.trim();
    const t = translations[currentLang];

    if (!message) return;

    const messagesContainer = document.getElementById('assistantMessages');
    if (!messagesContainer) return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'assistant-message user-message';
    userMsg.innerHTML = `<p>${message}</p>`;
    messagesContainer.appendChild(userMsg);

    input.value = '';

    // Auto-scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add assistant response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'assistant-message bot-message';
        botMsg.innerHTML = `<p>${t.assistant.comingSoon}</p>`;
        messagesContainer.appendChild(botMsg);

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 500);
}

// طھظ‡ظٹط¦ط© Assistant ط¹ظ†ط¯ طھط­ظ…ظٹظ„ ط§ظ„طµظپط­ط©
document.addEventListener('DOMContentLoaded', () => {
    setupAssistantPanel();
}, { once: true });
