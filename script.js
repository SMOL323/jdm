// 1. Находим кнопку переключения темы по её id
const themeToggle = document.getElementById('themeToggle');

// 2. Проверяем, сохранялась ли тема раньше в браузере
const savedTheme = localStorage.getItem('theme');

// 3. Если раньше была включена тёмная тема — включаем её сразу при загрузке
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

// 4. Слушаем клик по кнопке
themeToggle.addEventListener('click', () => {
    // Смотрим, какая тема сейчас
    const currentTheme = document.documentElement.getAttribute('data-theme');

    if (currentTheme === 'dark') {
        // Если тёмная — выключаем (убираем атрибут)
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    } else {
        // Если светлая — включаем тёмную
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
    }
});