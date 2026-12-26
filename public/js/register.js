document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

async function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const passwordConfirmation = document.getElementById('password_confirmation').value;

    const submitButton = document.getElementById('register-submit');

    if (password !== passwordConfirmation) {
        showMessage('Konfirmasi password tidak sama.', 'error');
        return;
    }

    if (password.length < 8) {
        showMessage('Password minimal 8 karakter.', 'error');
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Memproses...';

    showMessage('', '');

    try {
        const response = await apiFetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                password_confirmation: passwordConfirmation
            })
        });

        const result = await response.json();

        if (!response.ok) {
            if (response.status === 422 && result.errors) {
                const firstError = Object.values(result.errors)[0][0];
                throw new Error(firstError);
            }

            throw new Error(result.message || 'Registrasi gagal.');
        }

        if (!result.access_token || !result.user) {
            throw new Error('Respons registrasi dari server tidak lengkap.');
        }

        localStorage.setItem('flipplay_token', result.access_token);
        localStorage.setItem('flipplay_user', JSON.stringify(result.user));

        showMessage('Registrasi berhasil! Mengalihkan ke Home...', 'success');

        setTimeout(() => {
            window.location.href = '/';
        }, 1000);

    } catch (error) {
        showMessage(error.message, 'error');

        submitButton.disabled = false;
        submitButton.textContent = 'Create Account';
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
