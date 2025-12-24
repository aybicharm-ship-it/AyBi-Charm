// script.js
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
    themeBtn.onclick = () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        themeBtn.innerText = isLight ? '☀️ MODE' : '🌓 MODE';
    };
}

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    if (themeBtn) themeBtn.innerText = '☀️ MODE';
}