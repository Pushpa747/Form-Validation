const storageKey = 'signupFormSubmissions';
const submissionsList = document.querySelector('#submissionsList');
const clearButton = document.querySelector('#clearStorage');

function renderSubmissions() {
    const stored = JSON.parse(localStorage.getItem(storageKey)) || [];

    if (stored.length === 0) {
        submissionsList.innerHTML = '<p>No saved submissions yet.</p>';
        return;
    }

    submissionsList.innerHTML = stored.map(item => {
        return `
            <div class="submission-card">
                <div><strong>Username:</strong> ${item.username}</div>
                <div><strong>Email:</strong> ${item.email}</div>
                <div><strong>Saved:</strong> ${new Date(item.createdAt).toLocaleString()}</div>
            </div>
        `;
    }).join('');
}

clearButton.addEventListener('click', () => {
    localStorage.removeItem(storageKey);
    renderSubmissions();
});

renderSubmissions();
