// وظيفة تطبيق الثيم فور تحميل الصفحة
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        updateIcon('light');
    }
}

// وظيفة تبديل الثيم
function toggleTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    const theme = isLight ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    updateIcon(theme);
}

// وظيفة تحديث الأيقونة لو موجودة في الصفحة
function updateIcon(theme) {
    const icon = document.getElementById('themeIcon');
    if (icon) {
        if (theme === 'light') {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    }
}

// تشغيل الفحص بمجرد استدعاء الملف
initTheme();