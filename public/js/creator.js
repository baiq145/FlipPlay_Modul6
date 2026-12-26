document.addEventListener('DOMContentLoaded', () => {
    checkCreatorAccess();

    const logoutButton = document.getElementById('logout-button');

    if (logoutButton) {
        logoutButton.addEventListener('click', handleLogout);
    }

    const contentGrid = document.getElementById('creator-content-grid');

    if (contentGrid) {
        contentGrid.addEventListener('click', handleContentAction);
    }

    // Event modal edit
    document.getElementById('close-edit-modal')
        ?.addEventListener('click', closeEditModal);

    document.getElementById('cancel-edit-button')
        ?.addEventListener('click', closeEditModal);

    document.getElementById('edit-content-form')
        ?.addEventListener('submit', submitEditContent);

    document.getElementById('edit-modal')
        ?.addEventListener('click', event => {
            if (event.target.id === 'edit-modal') {
                closeEditModal();
            }
        });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeEditModal();
        }
    });
});


// ==========================================
// CEK AKSES CREATOR
// ==========================================

async function checkCreatorAccess() {
    const token = localStorage.getItem('flipplay_token');
    const savedUser = localStorage.getItem('flipplay_user');

    if (!token || !savedUser) {
        window.location.href = '/login';
        return;
    }

    let user;

    try {
        user = JSON.parse(savedUser);
    } catch (error) {
        clearSession();
        window.location.href = '/login';
        return;
    }

    if (user.role !== 'creator') {
        alert('Akses ditolak. Halaman ini khusus Creator.');
        window.location.href = '/';
        return;
    }

    try {
        const response = await apiFetch('/creator/dashboard', {
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (response.status === 401) {
            clearSession();
            alert('Sesi login berakhir. Silakan login kembali.');
            window.location.href = '/login';
            return;
        }

        if (response.status === 403) {
            alert('Akses ditolak. Kamu bukan Creator.');
            window.location.href = '/';
            return;
        }

        if (!response.ok) {
            throw new Error(result.message || 'Gagal memuat dashboard.');
        }

        document.getElementById('creator-name').textContent =
            user.name || 'Creator';

        await loadCreatorContent();

    } catch (error) {
        console.error(error);
        showCreatorMessage(error.message, 'error');
    }
}


// ==========================================
// MEMUAT DAFTAR KONTEN
// ==========================================

async function loadCreatorContent() {
    const contentGrid = document.getElementById('creator-content-grid');

    contentGrid.innerHTML = `
        <p class="loading">Memuat koleksi konten...</p>
    `;

    try {
        const response = await apiFetch('/media', {
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Gagal mengambil daftar konten.');
        }

        const result = await response.json();

        const media = Array.isArray(result.data)
            ? result.data
            : result;

        if (!Array.isArray(media)) {
            throw new Error('Format data media tidak valid.');
        }

        updateStatistics(media);

        if (media.length === 0) {
            contentGrid.innerHTML = `
                <div class="empty-content">
                    <h3>Belum Ada Konten</h3>
                    <p>Mulai tambahkan film, anime, atau series pertamamu.</p>
                    <br>
                    <a href="/upload" class="explore-btn">
                        Upload Content
                    </a>
                </div>
            `;
            return;
        }

        contentGrid.innerHTML = media.map(item => `
            <article class="creator-content-card">

                <div class="creator-poster">
                    ${renderCreatorPreview(item)}
                </div>

                <div class="creator-content-info">

                    <h3>${escapeHTML(item.title)}</h3>

                    <p>
                        ${escapeHTML(item.genre)}
                        · ${escapeHTML(String(item.release_year))}
                    </p>

                    <span class="creator-content-type">
                        ${escapeHTML(item.type)}
                    </span>

                    <p>
                        ${escapeHTML(item.description || 'Tidak ada deskripsi.')}
                    </p>

                    <div class="creator-card-actions">
                        <button
                            type="button"
                            class="edit-content-btn"
                            data-action="edit"
                            data-id="${Number(item.id)}"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            class="delete-content-btn"
                            data-action="delete"
                            data-id="${Number(item.id)}"
                        >
                            Delete
                        </button>
                    </div>

                </div>
            </article>
        `).join('');

    } catch (error) {
        console.error(error);

        contentGrid.innerHTML = `
            <div class="empty-content">
                ${escapeHTML(error.message)}
            </div>
        `;
    }
}


// ==========================================
// STATISTIK
// ==========================================

function updateStatistics(media) {
    const totalMovies = media.filter(item =>
        String(item.type).toLowerCase() === 'movie'
    ).length;

    document.getElementById('total-content').textContent =
        media.length;

    document.getElementById('total-movies').textContent =
        totalMovies;

    document.getElementById('total-other').textContent =
        media.length - totalMovies;
}


// ==========================================
// PREVIEW GAMBAR DAN VIDEO
// ==========================================

function renderCreatorPreview(item) {
    if (!item.file_url) {
        return '<span class="poster-placeholder">▶</span>';
    }

    const extension = item.file_url
        .split('?')[0]
        .split('.')
        .pop()
        .toLowerCase();

    const imageExtensions = [
        'jpg', 'jpeg', 'png', 'gif', 'webp', 'avif'
    ];

    const videoExtensions = [
        'mp4', 'webm', 'ogg'
    ];

    if (imageExtensions.includes(extension)) {
        return `
            <img
                src="${escapeHTML(item.file_url)}"
                alt="${escapeHTML(item.title)}"
                loading="lazy"
            >
        `;
    }

    if (videoExtensions.includes(extension)) {
        return `
            <video
                src="${escapeHTML(item.file_url)}"
                controls
                preload="metadata"
            ></video>
        `;
    }

    return '<span class="poster-placeholder">▶</span>';
}


// ==========================================
// AKSI EDIT DAN DELETE
// ==========================================

async function handleContentAction(event) {
    const button = event.target.closest('button[data-action]');

    if (!button) return;

    const mediaId = button.dataset.id;
    const action = button.dataset.action;

    if (action === 'edit') {
        openEditModal(mediaId);
    }

    if (action === 'delete') {
        await deleteContent(mediaId, button);
    }
}


// ==========================================
// MEMBUKA MODAL EDIT
// ==========================================

async function openEditModal(mediaId) {
    const token = localStorage.getItem('flipplay_token');
    const modal = document.getElementById('edit-modal');
    const form = document.getElementById('edit-content-form');
    const message = document.getElementById('edit-form-message');

    form.reset();
    message.textContent = '';
    message.className = 'edit-form-message';

    document.getElementById('edit-content-id').value = mediaId;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    try {
        const response = await apiFetch(`/media/${mediaId}`, {
            headers: {
                'Accept': 'application/json'
            }
        });

        const result = await response.json();

        if (response.status === 404) {
            throw new Error('Konten tidak ditemukan.');
        }

        if (!response.ok) {
            throw new Error(result.message || 'Gagal mengambil data konten.');
        }

        const item = result.data || result;

        document.getElementById('edit-title').value =
            item.title || '';

        document.getElementById('edit-type').value =
            item.type || '';

        document.getElementById('edit-genre').value =
            item.genre || '';

        document.getElementById('edit-release-year').value =
            item.release_year || '';

        document.getElementById('edit-description').value =
            item.description || '';

        document.getElementById('edit-title').focus();

    } catch (error) {
        console.error(error);
        showEditMessage(error.message, 'error');
    }
}


// ==========================================
// MENUTUP MODAL EDIT
// ==========================================

function closeEditModal() {
    const modal = document.getElementById('edit-modal');

    if (!modal) return;

    modal.classList.remove('show');
    document.body.style.overflow = '';

    const form = document.getElementById('edit-content-form');

    if (form) {
        form.reset();
    }

    const message = document.getElementById('edit-form-message');

    if (message) {
        message.textContent = '';
        message.className = 'edit-form-message';
    }
}


// ==========================================
// MENYIMPAN EDIT KONTEN
// ==========================================

async function submitEditContent(event) {
    event.preventDefault();

    const token = localStorage.getItem('flipplay_token');

    const mediaId = document.getElementById('edit-content-id').value;
    const saveButton = document.getElementById('save-edit-button');

    const title = document.getElementById('edit-title').value.trim();
    const type = document.getElementById('edit-type').value;
    const genre = document.getElementById('edit-genre').value.trim();
    const releaseYear = document.getElementById('edit-release-year').value;
    const description = document.getElementById('edit-description').value.trim();

    if (!title || !type || !genre || !releaseYear) {
        showEditMessage('Mohon lengkapi semua kolom wajib.', 'error');
        return;
    }

    if (
        !/^\d{4}$/.test(releaseYear) ||
        Number(releaseYear) < 1900 ||
        Number(releaseYear) > 2100
    ) {
        showEditMessage('Tahun rilis harus berupa tahun yang valid.', 'error');
        return;
    }

    saveButton.disabled = true;
    saveButton.textContent = 'Saving...';

    try {
        const response = await apiFetch(`/media/${mediaId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title: title,
                type: type,
                genre: genre,
                release_year: Number(releaseYear),
                description: description
            })
        });

        const result = await response.json();

        if (response.status === 401) {
            clearSession();
            alert('Sesi login berakhir. Silakan login kembali.');
            window.location.href = '/login';
            return;
        }

        if (response.status === 403) {
            throw new Error('Kamu tidak memiliki izin untuk mengedit konten.');
        }

        if (response.status === 422) {
            const errors = Object.values(result.errors || {}).flat();
            throw new Error(errors.join(' ') || 'Data tidak valid.');
        }

        if (!response.ok) {
            throw new Error(result.message || 'Gagal mengubah konten.');
        }

        showEditMessage('Konten berhasil diperbarui!', 'success');

        await loadCreatorContent();

        setTimeout(() => {
            closeEditModal();
        }, 900);

    } catch (error) {
        console.error(error);
        showEditMessage(error.message, 'error');

    } finally {
        saveButton.disabled = false;
        saveButton.textContent = 'Save Changes';
    }
}


// ==========================================
// DELETE KONTEN
// ==========================================

async function deleteContent(mediaId, button) {
    const confirmation = confirm(
        'Apakah kamu yakin ingin menghapus konten ini? Tindakan ini tidak dapat dibatalkan.'
    );

    if (!confirmation) return;

    const token = localStorage.getItem('flipplay_token');

    button.disabled = true;
    button.textContent = 'Deleting...';

    try {
        const response = await apiFetch(`/media/${mediaId}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (response.status === 401) {
            clearSession();
            alert('Sesi login berakhir. Silakan login kembali.');
            window.location.href = '/login';
            return;
        }

        if (response.status === 403) {
            throw new Error('Kamu tidak memiliki izin untuk menghapus konten.');
        }

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menghapus konten.');
        }

        alert('Konten berhasil dihapus!');

        await loadCreatorContent();

    } catch (error) {
        console.error(error);
        alert(error.message);

        button.disabled = false;
        button.textContent = 'Delete';
    }
}


// ==========================================
// LOGOUT
// ==========================================

async function handleLogout() {
    const token = localStorage.getItem('flipplay_token');

    try {
        if (token) {
            await apiFetch('/logout', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
        }

    } catch (error) {
        console.error('Logout API gagal:', error);

    } finally {
        clearSession();
        window.location.href = '/login';
    }
}


// ==========================================
// SESSION
// ==========================================

function clearSession() {
    localStorage.removeItem('flipplay_token');
    localStorage.removeItem('flipplay_user');
}


// ==========================================
// PESAN
// ==========================================

function showCreatorMessage(message, type) {
    const element = document.getElementById('creator-message');

    element.textContent = message;
    element.className = 'auth-message';

    if (type) {
        element.classList.add(type);
    }
}

function showEditMessage(message, type) {
    const element = document.getElementById('edit-form-message');

    element.textContent = message;
    element.className = `edit-form-message ${type}`;
}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return entities[character];
    });
}
