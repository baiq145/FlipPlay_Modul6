
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('flipplay_token');
    const savedUser = localStorage.getItem('flipplay_user');

    // Periksa login dan role Creator
    if (!token || !savedUser) {
        window.location.href = '/login';
        return;
    }

    try {
        const user = JSON.parse(savedUser);

        if (user.role !== 'creator') {
            alert('Akses ditolak. Halaman ini khusus Creator.');
            window.location.href = '/';
            return;
        }
    } catch (error) {
        localStorage.removeItem('flipplay_token');
        localStorage.removeItem('flipplay_user');
        window.location.href = '/login';
        return;
    }

    const uploadForm = document.getElementById('upload-form');

    uploadForm.addEventListener('submit', handleUpload);
});

async function handleUpload(event) {
    event.preventDefault();

    const token = localStorage.getItem('flipplay_token');
    const submitButton = document.getElementById('upload-submit');
    const messageElement = document.getElementById('upload-message');
    const form = event.target;

    const fileInput = document.getElementById('file');
    const file = fileInput.files[0];

    if (!file) {
        showUploadMessage('Pilih file media terlebih dahulu.', 'error');
        return;
    }

    if (file.size > 20 * 1024 * 1024) {
        showUploadMessage('Ukuran file maksimal 20 MB.', 'error');
        return;
    }

    const formData = new FormData(form);

    submitButton.disabled = true;
    submitButton.textContent = 'Mengupload...';
    showUploadMessage('Sedang mengunggah konten...', '');

    try {
        const response = await apiFetch('/creator/upload', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        const result = await response.json();

        if (response.status === 401) {
            localStorage.removeItem('flipplay_token');
            localStorage.removeItem('flipplay_user');

            alert('Sesi login berakhir. Silakan login kembali.');
            window.location.href = '/login';
            return;
        }

        if (response.status === 403) {
            throw new Error('Akses ditolak. Hanya Creator yang dapat upload.');
        }

        if (response.status === 422) {
            const errors = result.errors || {};
            const errorMessages = Object.values(errors).flat();

            throw new Error(
                errorMessages.join(' ') || 'Data yang dimasukkan tidak valid.'
            );
        }

        if (!response.ok) {
            throw new Error(result.message || 'Upload gagal.');
        }

        let successMessage = result.message || 'Media berhasil diupload!';

        if (result.data && result.data.file_url) {
            successMessage += ` File berhasil disimpan.`;
        }

        showUploadMessage(successMessage, 'success');

        if (result.data && result.data.file_url) {
            const link = document.createElement('a');
            link.href = result.data.file_url;
            link.textContent = 'Lihat file yang diupload';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'back-home';

            messageElement.appendChild(document.createElement('br'));
            messageElement.appendChild(link);
        }

        form.reset();

    } catch (error) {
        showUploadMessage(error.message, 'error');

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Upload Content';
    }
}

function showUploadMessage(message, type) {
    const messageElement = document.getElementById('upload-message');

    messageElement.textContent = message;
    messageElement.className = 'auth-message';

    if (type) {
        messageElement.classList.add(type);
    }
}
