
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const submitButton = document.getElementById('login-submit');

    submitButton.disabled = true;
    submitButton.textContent = 'Memproses...';

    showMessage('', '');

    try {
        const response = await apiFetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || 'Email atau password salah.'
            );
        }

        if (!result.access_token || !result.user) {
            throw new Error('Respons login dari server tidak lengkap.');
        }

        localStorage.setItem('flipplay_token', result.access_token);
        localStorage.setItem('flipplay_user', JSON.stringify(result.user));

        showMessage('Login berhasil! Mengalihkan halaman...', 'success');

        setTimeout(() => {
            if (result.user.role === 'creator') {
                window.location.href = '/creator';
            } else {
                window.location.href = '/';
            }
        }, 1000);

    } catch (error) {
        showMessage(error.message, 'error');

        submitButton.disabled = false;
        submitButton.textContent = 'Login';
    }
}

function showMessage(message, type) {
    const messageElement = document.getElementById('auth-message');

    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.className = 'auth-message';

    if (type) {
        messageElement.classList.add(type);
    }
}
