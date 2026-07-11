const settingsKey = 'appSettings';
const settingsForm = document.querySelector('#settingsForm');
const themeSelect = document.querySelector('#themeSelect');
const notificationsSelect = document.querySelector('#notifications');
const languageSelect = document.querySelector('#preferredLanguage');
const settingsMessage = document.querySelector('#settingsMessage');

function loadSettings() {
    const stored = JSON.parse(localStorage.getItem(settingsKey)) || {};
    themeSelect.value = stored.theme || 'light';
    notificationsSelect.value = stored.notifications || 'enabled';
    languageSelect.value = stored.preferredLanguage || 'en';
    applyTheme(themeSelect.value);
}

function saveSettings(settings) {
    localStorage.setItem(settingsKey, JSON.stringify(settings));
}

function applyTheme(theme) {
    document.body.classList.toggle('dark-theme', theme === 'dark');
}

themeSelect.addEventListener('change', (event) => {
    applyTheme(event.target.value);
});

settingsForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const settings = {
        theme: themeSelect.value,
        notifications: notificationsSelect.value,
        preferredLanguage: languageSelect.value
    };

    saveSettings(settings);
    settingsMessage.textContent = 'Settings saved successfully.';
    settingsMessage.classList.remove('error');
    settingsMessage.classList.add('success');

    setTimeout(() => {
        settingsMessage.textContent = '';
        settingsMessage.classList.remove('success');
    }, 3000);
});

loadSettings();
