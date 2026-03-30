/* ==================== 4. منطق صفحة المؤلفين ==================== */

function renderBooksByAuthors() {
    const container = document.getElementById('mainContainer');
    if (!container) {
        // #region agent log
        fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H5', location: 'frontend/js/authors.js:renderBooksByAuthors', message: 'mainContainer not found', data: { currentLang }, timestamp: Date.now() }) }).catch(() => { });
        // #endregion
        return;
    }

    container.innerHTML = '';
    const t = translations[currentLang];

    // 1. تجميع كل الكتب من كافة الفئات في قائمة واحدة
    const allBooks = Object.values(booksData).flat();
    let __sampleBook = null;
    if (allBooks.length > 0) __sampleBook = allBooks[0];
    const __sampleHasDesc = !!(__sampleBook && __sampleBook.desc);
    const __sampleDescKeys = __sampleHasDesc ? Object.keys(__sampleBook.desc) : [];
    const __sampleDescForLang = __sampleHasDesc ? __sampleBook.desc[currentLang] : null;
    const __sampleDescLen = (typeof __sampleDescForLang === 'string') ? __sampleDescForLang.length : null;
    // #region agent log
    fetch('http://127.0.0.1:7880/ingest/6dc54796-89b2-4059-b520-49004eea00bf', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '3e0550' }, body: JSON.stringify({ sessionId: '3e0550', runId: 'pre-fix', hypothesisId: 'H3', location: 'frontend/js/authors.js:renderBooksByAuthors', message: 'state before author render', data: { currentLang, allBooksCount: allBooks.length, sampleBookId: __sampleBook && __sampleBook.id, sampleHasDesc: __sampleHasDesc, sampleDescKeys: __sampleDescKeys, sampleDescLen: __sampleDescLen }, timestamp: Date.now() }) }).catch(() => { });
    // #endregion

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