/* ==================== Admin Panel JavaScript ==================== */

// انتظر تحميل main.js أولاً
let adminRetries = 0;
function initializeAdmin() {
    if (typeof booksData === 'undefined' && adminRetries < 10) {
        adminRetries++;
        setTimeout(initializeAdmin, 100);
        return;
    }

    // الآن booksData جاهز
    loadBooksFromLocalStorage();
    if (typeof renderBooksTable === 'function') {
        renderBooksTable();
    }
    setupEventListeners();
}

document.addEventListener('DOMContentLoaded', initializeAdmin);

/* ==================== Event Listeners ==================== */
function setupEventListeners() {
    // نموذج إضافة كتاب
    const addForm = document.getElementById('addBookForm');
    if (addForm) {
        addForm.addEventListener('submit', addNewBook);
    }

    // نموذج تعديل كتاب
    const editForm = document.getElementById('editBookForm');
    if (editForm) {
        editForm.addEventListener('submit', saveBookChanges);
    }
}

/* ==================== التنقل بين التابات ==================== */
function switchTab(tabName) {
    console.log('Switching to tab:', tabName);

    // إخفاء جميع التابات
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // إزالة حالة النشاط من الأزرار
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // إظهار التاب المختار
    const activeTab = document.getElementById(tabName);
    if (activeTab) {
        activeTab.classList.add('active');
        console.log('Tab activated:', tabName);
    } else {
        console.log('Tab NOT found:', tabName);
    }

    // تفعيل الزر المختار باستخدام data-tab
    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        console.log('Button activated:', tabName);
    } else {
        console.log('Button NOT found for tab:', tabName);
    }
}

/* ==================== إضافة كتاب جديد ==================== */
function addNewBook(e) {
    e.preventDefault();

    // التحقق من الحقول المطلوبة
    const title = document.getElementById('bookTitle').value.trim();
    const img = document.getElementById('bookImg').value.trim();

    if (!title || !img) {
        showAlert('Book Title and Image URL are required!', 'error');
        return;
    }

    const book = {
        id: Math.max(...Object.values(booksData).flat().map(b => b.id), 0) + 1,
        title: title,
        author: document.getElementById('bookAuthor').value.trim() || 'Unknown',
        rating: parseInt(document.getElementById('bookRating').value) || 5,
        category: document.getElementById('bookCategory').value || 'trending',
        img: img,
        link: document.getElementById('bookLink').value.trim() || '',
        desc: {
            en: document.getElementById('bookDescEn').value.trim() || 'No description available',
            ar: document.getElementById('bookDescAr').value.trim() || 'لا توجد وصف متاح'
        }
    };

    // إضافة الكتاب إلى البيانات
    if (!booksData[book.category]) {
        booksData[book.category] = [];
    }
    booksData[book.category].push(book);

    // حفظ في localStorage
    saveBooksToLocalStorage();

    // عرض رسالة نجاح
    showAlert('Book added successfully!', 'success');

    // إعادة تعيين النموذج
    document.getElementById('addBookForm').reset();
    document.getElementById('bookRating').value = 5;

    // تحديث الجداول
    renderBooksTable();
}

/* ==================== عرض جدول الكتب ==================== */
function renderBooksTable() {
    const tbody = document.getElementById('booksTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    const allBooks = Object.entries(booksData).flatMap(([category, books]) =>
        books.map(book => ({ ...book, category }))
    );

    allBooks.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td><span class="category-badge">${book.category}</span></td>
            <td>${'⭐'.repeat(book.rating)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="openEditModal(${book.id}, '${book.category}')">
                        <i class="fa fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteBook(${book.id}, '${book.category}')">
                        <i class="fa fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

/* ==================== البحث عن الكتب ==================== */
function filterBooks() {
    const searchTerm = document.getElementById('manageSearchInput').value.toLowerCase();
    const rows = document.querySelectorAll('#booksTableBody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function searchBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';

    if (!searchTerm) return;

    const allBooks = Object.entries(booksData).flatMap(([category, books]) =>
        books.map(book => ({ ...book, category }))
    );

    const results = allBooks.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );

    if (results.length === 0) {
        resultsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #999;">No books found</p>`;
        return;
    }

    results.forEach(book => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <img src="${book.img}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/250x300?text=No+Image'">
            <div class="result-card-content">
                <h4>${book.title}</h4>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Category:</strong> ${book.category}</p>
                <p><strong>Rating:</strong> ${'⭐'.repeat(book.rating)}</p>
                <div class="result-card-actions">
                    <button class="btn-edit" onclick="openEditModal(${book.id}, '${book.category}')">
                        <i class="fa fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteBook(${book.id}, '${book.category}')">
                        <i class="fa fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        resultsContainer.appendChild(card);
    });
}

/* ==================== تعديل الكتاب ==================== */
function openEditModal(bookId, category) {
    console.log('Opening edit modal for book:', bookId, 'in category:', category);

    // الانتقال لتاب Manage Books أولاً
    switchTab('manage-books');

    const book = booksData[category].find(b => b.id === bookId);

    if (!book) {
        console.error('Book not found');
        return;
    }

    document.getElementById('editBookId').value = bookId;
    document.getElementById('editBookTitle').value = book.title;
    document.getElementById('editBookAuthor').value = book.author;
    document.getElementById('editBookRating').value = book.rating;
    document.getElementById('editBookCategory').value = category;
    document.getElementById('editBookImg').value = book.img;
    document.getElementById('editBookLink').value = book.link || '';
    document.getElementById('editBookDescEn').value = book.desc.en;
    document.getElementById('editBookDescAr').value = book.desc.ar;

    // حفظ الفئة الأصلية
    document.getElementById('editBookForm').dataset.originalCategory = category;

    document.getElementById('editModal').classList.add('show');
}

function closeModal() {
    document.getElementById('editModal').classList.remove('show');
}

function saveBookChanges(e) {
    e.preventDefault();

    const bookId = parseInt(document.getElementById('editBookId').value);
    const originalCategory = document.getElementById('editBookForm').dataset.originalCategory;
    const newCategory = document.getElementById('editBookCategory').value;

    const bookIndex = booksData[originalCategory].findIndex(b => b.id === bookId);
    if (bookIndex === -1) return;

    const updatedBook = {
        id: bookId,
        title: document.getElementById('editBookTitle').value,
        author: document.getElementById('editBookAuthor').value,
        rating: parseInt(document.getElementById('editBookRating').value),
        img: document.getElementById('editBookImg').value,
        link: document.getElementById('editBookLink').value || '',
        desc: {
            en: document.getElementById('editBookDescEn').value,
            ar: document.getElementById('editBookDescAr').value
        }
    };

    // حذف من الفئة القديمة إن اختلفت
    if (originalCategory !== newCategory) {
        booksData[originalCategory].splice(bookIndex, 1);
        if (!booksData[newCategory]) {
            booksData[newCategory] = [];
        }
        updatedBook.category = newCategory;
        booksData[newCategory].push(updatedBook);
    } else {
        updatedBook.category = originalCategory;
        booksData[originalCategory][bookIndex] = updatedBook;
    }

    saveBooksToLocalStorage();
    showAlert('Book updated successfully!', 'success');
    closeModal();
    renderBooksTable();
}

/* ==================== حذف الكتاب ==================== */
function deleteBook(bookId, category) {
    if (confirm('Are you sure you want to delete this book?')) {
        const index = booksData[category].findIndex(b => b.id === bookId);
        if (index > -1) {
            booksData[category].splice(index, 1);
            saveBooksToLocalStorage();
            showAlert('Book deleted successfully!', 'success');
            renderBooksTable();
            searchBooks(); // تحديث نتائج البحث
        }
    }
}

/* ==================== حفظ واسترجاع من localStorage ==================== */
function saveBooksToLocalStorage() {
    localStorage.setItem('booksData', JSON.stringify(booksData));
}

function loadBooksFromLocalStorage() {
    const saved = localStorage.getItem('booksData');
    if (saved) {
        Object.assign(booksData, JSON.parse(saved));
    }
}

/* ==================== عرض الرسائل ==================== */
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <i class="fa ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // إدراج الرسالة في أعلى المحتوى الإداري
    const adminContent = document.querySelector('.admin-content');
    if (adminContent) {
        adminContent.insertBefore(alertDiv, adminContent.firstChild);
    }

    // حذف الرسالة بعد 3 ثوان
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

/* ==================== إغلاق Modal عند النقر خارجه ==================== */
window.onclick = function (event) {
    const modal = document.getElementById('editModal');
    if (event.target == modal) {
        modal.classList.remove('show');
    }
}
