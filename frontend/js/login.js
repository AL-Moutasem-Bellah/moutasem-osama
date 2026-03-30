// ==================== إعدادات API ==================== 
const API_BASE_URL = 'http://localhost:8000';

// ==================== الترجمات ==================== 
const translations = {
    en: {
        loginTitle: "Sign In",
        loginSubtitle: "Welcome back to Open Library Pro",
        usernameLabel: "Username",
        passwordLabel: "Password",
        loginBtn: "Sign In",
        signupTitle: "Create Account",
        signupSubtitle: "Join Open Library Pro today",
        signupUsernameLabel: "Username",
        signupPasswordLabel: "Password",
        confirmPasswordLabel: "Confirm Password",
        signupBtn: "Create Account",
        toggleText: "Don't have an account? ",
        toggleLink: "Sign up",
        toggleBackText: "Already have an account? ",
        toggleBackLink: "Sign in",
        orText: "OR",
        errorEmptyFields: "Please fill in all fields",
        errorPasswordMismatch: "Passwords do not match",
        errorInvalidUsername: "Username must be at least 3 characters",
        errorInvalidPassword: "Password must be at least 6 characters",
        loginError: "Invalid username or password",
        signupError: "Failed to create account",
        signupSuccess: "Account created successfully! Redirecting...",
        loginSuccess: "Login successful! Redirecting...",
        userAlreadyExists: "Username already exists. Please choose another.",
    },
    ar: {
        loginTitle: "تسجيل الدخول",
        loginSubtitle: "أهلاً بك في المكتبة الرقمية برو",
        usernameLabel: "اسم المستخدم",
        passwordLabel: "كلمة المرور",
        loginBtn: "دخول",
        signupTitle: "إنشاء حساب",
        signupSubtitle: "انضم إلى المكتبة الرقمية برو اليوم",
        signupUsernameLabel: "اسم المستخدم",
        signupPasswordLabel: "كلمة المرور",
        confirmPasswordLabel: "تأكيد كلمة المرور",
        signupBtn: "إنشاء حساب",
        toggleText: "ليس لديك حساب؟ ",
        toggleLink: "إنشاء حساب",
        toggleBackText: "لديك حساب بالفعل؟ ",
        toggleBackLink: "تسجيل الدخول",
        orText: "أو",
        errorEmptyFields: "يرجى ملء جميع الحقول",
        errorPasswordMismatch: "كلمات المرور غير متطابقة",
        errorInvalidUsername: "اسم المستخدم يجب أن يكون 3 أحرف على الأقل",
        errorInvalidPassword: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
        loginError: "اسم المستخدم أو كلمة المرور غير صحيحة",
        signupError: "فشل إنشاء الحساب. حاول مرة أخرى.",
        signupSuccess: "تم إنشاء الحساب بنجاح! جاري التوجيه...",
        loginSuccess: "تم تسجيل الدخول بنجاح! جاري التوجيه...",
        userAlreadyExists: "اسم المستخدم موجود بالفعل. اختر اسماً آخر.",
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

// ==================== تحديث الترجمات ==================== 
function updateLoginPageTranslations() {
    const t = translations[currentLanguage];

    document.getElementById('loginTitle').textContent = t.loginTitle;
    document.getElementById('loginSubtitle').textContent = t.loginSubtitle;
    document.getElementById('usernameLabel').textContent = t.usernameLabel;
    document.getElementById('passwordLabel').textContent = t.passwordLabel;
    document.getElementById('loginBtn').textContent = t.loginBtn;
    document.getElementById('signupUsernameLabel').textContent = t.signupUsernameLabel;
    document.getElementById('signupPasswordLabel').textContent = t.signupPasswordLabel;
    document.getElementById('confirmPasswordLabel').textContent = t.confirmPasswordLabel;
    document.getElementById('signupBtn').textContent = t.signupBtn;
    document.getElementById('orText').textContent = t.orText;
    document.getElementById('langToggle').textContent = currentLanguage === 'en' ? 'العربية' : 'English';

    updateToggleText();

    document.documentElement.lang = currentLanguage;
    document.body.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
}

function updateToggleText() {
    const t = translations[currentLanguage];
    const toggleLink = document.getElementById('toggleLink');
    const toggleText = document.getElementById('toggleText');

    const isLoginFormVisible = document.getElementById('loginForm').style.display !== 'none';

    if (isLoginFormVisible) {
        toggleText.innerHTML = `${t.toggleText} <a href="#" id="toggleLink">${t.toggleLink}</a>`;
    } else {
        toggleText.innerHTML = `${t.toggleBackText} <a href="#" id="toggleLink">${t.toggleBackLink}</a>`;
    }

    document.getElementById('toggleLink').addEventListener('click', toggleForms);
}

// ==================== تبديل النماذج ==================== 
function toggleForms(e) {
    e.preventDefault();

    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const messageBox = document.getElementById('messageBox');

    loginForm.style.display = loginForm.style.display === 'none' ? 'flex' : 'none';
    signupForm.style.display = signupForm.style.display === 'none' ? 'flex' : 'none';

    messageBox.classList.remove('success', 'error', 'loading');
    messageBox.textContent = '';

    updateToggleText();
}

// ==================== عرض الرسائل ==================== 
function showMessage(message, type = 'error') {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.className = 'message-box ' + type;

    if (type === 'success') {
        setTimeout(() => {
            messageBox.classList.remove('success');
        }, 5000);
    }
}

// ==================== التحقق من الصحة ==================== 
function validateLoginForm(username, password) {
    const t = translations[currentLanguage];

    if (!username || !password) {
        showMessage(t.errorEmptyFields);
        return false;
    }

    return true;
}

function validateSignupForm(username, password, confirmPassword) {
    const t = translations[currentLanguage];

    if (!username || !password || !confirmPassword) {
        showMessage(t.errorEmptyFields);
        return false;
    }

    if (username.length < 3) {
        showMessage(t.errorInvalidUsername);
        return false;
    }

    if (password.length < 6) {
        showMessage(t.errorInvalidPassword);
        return false;
    }

    if (password !== confirmPassword) {
        showMessage(t.errorPasswordMismatch);
        return false;
    }

    return true;
}

// ==================== تسجيل الدخول ==================== 
async function handleLogin(e) {
    e.preventDefault();
    const t = translations[currentLanguage];

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!validateLoginForm(username, password)) return;

    showMessage('جاري تسجيل الدخول...', 'loading');

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            // حفظ بيانات المستخدم والتوكن في localStorage
            localStorage.setItem('userToken', data.access_token);
            localStorage.setItem('username', username);
            localStorage.setItem('isAdmin', data.access_token.includes('super-secret') ? 'true' : 'false');

            showMessage(t.loginSuccess, 'success');

            // التوجيه حسب نوع الحساب
            if (data.access_token.includes('super-secret')) {
                setTimeout(() => window.location.href = 'admin.html', 1500);
            } else {
                setTimeout(() => window.location.href = 'authors.html', 1500);
            }
        } else {
            showMessage(data.detail || t.loginError);
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('Network error. Please try again later.');
    }
}

// ==================== إنشاء حساب ==================== 
async function handleSignup(e) {
    e.preventDefault();
    const t = translations[currentLanguage];

    const username = document.getElementById('signupUsername').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!validateSignupForm(username, password, confirmPassword)) return;

    showMessage('جاري إنشاء الحساب...', 'loading');

    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            showMessage(t.signupSuccess, 'success');
            document.getElementById('signupForm').reset();

            setTimeout(() => {
                document.getElementById('loginForm').style.display = 'flex';
                document.getElementById('signupForm').style.display = 'none';
                document.getElementById('username').value = username;
                document.getElementById('password').focus();
                updateToggleText();
            }, 2000);
        } else {
            showMessage(data.detail || t.signupError);
        }
    } catch (error) {
        console.error('Signup error:', error);
        showMessage('Network error. Please try again later.');
    }
}

// ==================== تبديل اللغة ==================== 
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    localStorage.setItem('language', currentLanguage);
    updateLoginPageTranslations();
}

// ==================== تبديل الوضع المظلم ==================== 
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById('themeIcon');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ==================== تهيئة الصفحة ==================== 
document.addEventListener('DOMContentLoaded', () => {
    // تطبيق الوضع المظلم المحفوظ
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
    updateThemeIcon();

    // تطبيق اللغة المحفوظة
    updateLoginPageTranslations();

    // ربط النماذج
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    document.getElementById('toggleLink').addEventListener('click', toggleForms);

    // توجيه المستخدمين إذا كانوا مسجلين بالفعل
    if (localStorage.getItem('userToken')) {
        const isAdmin = localStorage.getItem('isAdmin') === 'true';
        window.location.href = isAdmin ? 'admin.html' : 'authors.html';
    }
});