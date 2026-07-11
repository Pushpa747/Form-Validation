const settingsKey = 'appSettings';

function applyStoredTheme() {
    const stored = JSON.parse(localStorage.getItem(settingsKey));
    if (!stored || !stored.theme) {
        return;
    }

    document.body.classList.toggle('dark-theme', stored.theme === 'dark');
}

applyStoredTheme();
