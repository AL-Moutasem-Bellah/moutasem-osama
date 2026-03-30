/* ==================== فحص التوثيق والدخول لصفحة الأدمن ==================== */

const API_BASE_URL = 'http://localhost:8000';

// فحص ما إذا كان المستخدم مسجل دخول وأدمن
function checkAuthAndRedirect() {
    const token = localStorage.getItem('userToken');
    const isAdmin = localStorage.getItem('isAdmin') === 'true';

    if (!token) {
        // إعادة التوجيه إلى صفحة التسجيل
        window.location.href = 'login.html';
        return;
    }

    if (!isAdmin) {
        // إذا كان المستخدم عادياً، وجهه إلى صفحة المؤلفين
        alert('You do not have admin access');
        window.location.href = 'authors.html';
        return;
    }

    // تحديث معلومات المستخدم
    updateUserInfo();
}

// تحديث معلومات المستخدم في الرأس
function updateUserInfo() {
    const username = localStorage.getItem('username');
    const userDisplay = document.getElementById('userDisplay');

    if (userDisplay && username) {
        userDisplay.textContent = `Welcome, ${username}`;
    }
}

// تسجيل الخروج
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('userToken');
        localStorage.removeItem('username');
        localStorage.removeItem('isAdmin');
        window.location.href = 'login.html';
    }
}

// فحص التوثيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    checkAuthAndRedirect();
});