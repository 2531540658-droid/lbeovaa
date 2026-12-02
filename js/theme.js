(function () {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const menuBtn = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    function updateButton(theme) {
        if (!toggleBtn) return;
        const isLight = theme === 'light';
        toggleBtn.innerHTML = isLight ? '🌙 <span>Tối</span>' : '☀️ <span>Sáng</span>';
        toggleBtn.setAttribute('aria-label', isLight ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng');
    }

    const currentTheme = root.getAttribute('data-theme') || 'dark';
    updateButton(currentTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            updateButton(nextTheme);
        });
    }

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }
})();
