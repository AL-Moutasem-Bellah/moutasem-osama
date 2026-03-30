/* ==================== 4. منطق صفحة المؤلفين ==================== */

function renderBooksByAuthors() {
    const container = document.getElementById('mainContainer');
    if (!container) return;

    container.innerHTML = '';
    const t = translations[currentLang];

    // 1. تجميع كل الكتب من كافة الفئات في قائمة واحدة
    const allBooks = Object.values(booksData).flat();

    // 2. تنظيم الكتب حسب اسم المؤلف
    const authorsMap = {};
    allBooks.forEach(book => {
        if (!authorsMap[book.author]) {
            authorsMap[book.author] = [];
        }
        authorsMap[book.author].push(book);
    });

    // 3. عرض الأقسام بناءً على المؤلفين
    for (const [authorName, books] of Object.entries(authorsMap)) {
        const section = document.createElement('section');
        section.className = 'category-section';

        const title = document.createElement('h3');
        title.className = 'category-title';
        title.innerHTML = `<i class="fa fa-user-nib"></i> ${authorName}`;
        section.appendChild(title);

        const shelfContainer = document.createElement('div');
        shelfContainer.className = 'shelf-container';

        // معرف فريد للسلايدر لتجنب التكرار
        const sliderId = `author-${authorName.replace(/\s+/g, '-')}`;

        const slider = document.createElement('div');
        slider.className = 'books-slider';
        slider.id = sliderId;

        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';

            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                starsHtml += `<i class="fa fa-star ${i < book.rating ? '' : 'far'}"></i>`;
            }

            card.innerHTML = `
                <img src="${book.img}" alt="${book.title}" class="book-cover">
                <button class="read-btn" onclick="window.open('#')">${t.readBtn}</button>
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

        // أزرار التنقل
        const btnPrev = document.createElement('button');
        btnPrev.className = 'scroll-btn scroll-left';
        btnPrev.innerHTML = '<i class="fa fa-chevron-left"></i>';
        btnPrev.onclick = () => {
            document.getElementById(sliderId).scrollBy({ left: -300, behavior: 'smooth' });
        };

        const btnNext = document.createElement('button');
        btnNext.className = 'scroll-btn scroll-right';
        btnNext.innerHTML = '<i class="fa fa-chevron-right"></i>';
        btnNext.onclick = () => {
            document.getElementById(sliderId).scrollBy({ left: 300, behavior: 'smooth' });
        };

        shelfContainer.appendChild(btnPrev);
        shelfContainer.appendChild(slider);
        shelfContainer.appendChild(btnNext);
        section.appendChild(shelfContainer);
        container.appendChild(section);
    }
}

// استبدال دالة الرندر الأساسية عند تحميل صفحة المؤلفين
window.renderBooks = renderBooksByAuthors;

/* ==================== البحث من API مع سجل البحث في صفحة المؤلفين ==================== */

const API_BASE_URL = 'http://localhost:8000';

// إظهار/إخفاء شريط البحث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // إظهار شريط البحث
    const searchWrapper = document.getElementById('searchBarWrapper');
    if (searchWrapper) {
        searchWrapper.style.display = 'flex';
        loadAuthorsSearchHistory();
    }
});

// البحث من الـ API
async function searchBooksAuthors() {
    const query = document.getElementById('authorsSearchInput').value.trim();
    const resultsContainer = document.getElementById('authorsSearchResults');

    if (!query) {
        resultsContainer.style.display = 'none';
        resultsContainer.innerHTML = '';
        return;
    }

    resultsContainer.style.display = 'grid';
    resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem;">البحث جاري...</div>';

    try {
        // الحصول على التوكن من localStorage
        const token = localStorage.getItem('userToken');

        const response = await fetch(`${API_BASE_URL}/books/search/?q=${encodeURIComponent(query)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const books = await response.json();
            renderAuthorsSearchResults(books);
            loadAuthorsSearchHistory(); // تحديث السجل
        } else {
            resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem;">خطأ في البحث</div>';
        }
    } catch (error) {
        console.error('Search error:', error);
        resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem;">خطأ في الاتصال</div>';
    }
}

// عرض نتائج البحث
function renderAuthorsSearchResults(books) {
    const resultsContainer = document.getElementById('authorsSearchResults');

    if (books.length === 0) {
        resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-color); opacity: 0.7;">لم يتم العثور على نتائج</div>';
        return;
    }

    resultsContainer.innerHTML = '';

    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'authors-search-result-item';

        const stars = Array(5).fill(0).map((_, i) =>
            `<i class="fa fa-star ${i < (book.avg_rating || 0) ? '' : 'far'}"></i>`
        ).join('');

        card.innerHTML = `
            <img src="${book.img_url || 'https://via.placeholder.com/200x300?text=No+Cover'}" alt="${book.title}" class="authors-search-result-img">
            <div class="authors-search-result-info">
                <div class="authors-search-result-title">${book.title}</div>
                <div class="authors-search-result-author">${book.author}</div>
                <div>${stars}</div>
            </div>
        `;

        resultsContainer.appendChild(card);
    });
}

// تحميل وعرض سجل البحث
async function loadAuthorsSearchHistory() {
    const historyContainer = document.getElementById('authorsSearchHistoryContainer');

    try {
        const token = localStorage.getItem('userToken');

        if (!token) {
            historyContainer.innerHTML = '<div class="search-history-empty">سجل دخولك لمشاهدة السجل</div>';
            return;
        }

        const response = await fetch(`${API_BASE_URL}/books/my-history/`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const history = await response.json();
            renderAuthorsSearchHistory(history);
        } else {
            historyContainer.innerHTML = '<div class="search-history-empty">لا يوجد سجل بحث</div>';
        }
    } catch (error) {
        console.error('History error:', error);
        historyContainer.innerHTML = '<div class="search-history-empty">خطأ في تحميل السجل</div>';
    }
}

// عرض سجل البحث
function renderAuthorsSearchHistory(history) {
    const historyContainer = document.getElementById('authorsSearchHistoryContainer');
    const clearBtn = document.querySelector('.btn-clear-history-authors');

    if (history.length === 0) {
        historyContainer.innerHTML = '<div class="search-history-empty">لا يوجد عمليات بحث</div>';
        if (clearBtn) clearBtn.disabled = true;
        return;
    }

    historyContainer.innerHTML = '';
    if (clearBtn) clearBtn.disabled = false;

    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'search-history-item';
        historyItem.textContent = item.query;

        historyItem.addEventListener('click', () => {
            document.getElementById('authorsSearchInput').value = item.query;
            searchBooksAuthors();
        });

        historyContainer.appendChild(historyItem);
    });
}

// حذف سجل البحث
async function clearSearchHistoryAuthors() {
    if (!confirm('هل تريد حذف جميع عمليات البحث السابقة؟')) {
        return;
    }

    try {
        localStorage.removeItem('searchHistory');
        loadAuthorsSearchHistory(); // تحديث العرض
        alert('تم حذف السجل بنجاح');
    } catch (error) {
        console.error('Clear history error:', error);
        alert('حدث خطأ أثناء حذف السجل');
    }
}

// تبديل الشريط الجانبي لسجل البحث
function toggleSearchHistorySidebar() {
    const sidebar = document.getElementById('authorsSearchHistory');
    if (sidebar.style.display === 'none' || sidebar.style.display === '') {
        sidebar.style.display = 'block';
        loadAuthorsSearchHistory();
    } else {
        sidebar.style.display = 'none';
    }
}