document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    updateHomeAppearance();
    loadMedia();
});

// ==========================================
// NAVBAR BERDASARKAN STATUS LOGIN
// ==========================================

function updateNavbar() {
    const navActions = document.getElementById('nav-actions');

    if (!navActions) return;

    const token = localStorage.getItem('flipplay_token');
    const savedUser = localStorage.getItem('flipplay_user');

    if (!token || !savedUser) {
        navActions.innerHTML = `
            <a href="/login" class="login-btn">Login</a>
            <a href="/register" class="register-btn">Register</a>
        `;
        return;
    }

    try {
        const user = JSON.parse(savedUser);

        if (user.role === 'creator') {
            navActions.innerHTML = `
                <a href="/creator" class="login-btn">
                    Creator Studio
                </a>

                <button
                    type="button"
                    id="logout-button"
                    class="register-btn"
                >
                    Logout
                </button>
            `;
        } else {
            navActions.innerHTML = `
                <button
                    type="button"
                    id="logout-button"
                    class="login-btn"
                >
                    Logout
                </button>
            `;
        }

        const logoutButton = document.getElementById('logout-button');

        if (logoutButton) {
            logoutButton.addEventListener('click', handleLogout);
        }

    } catch (error) {
        localStorage.removeItem('flipplay_token');
        localStorage.removeItem('flipplay_user');

        navActions.innerHTML = `
            <a href="/login" class="login-btn">Login</a>
            <a href="/register" class="register-btn">Register</a>
        `;
    }
}

// ==========================================
// TAMPILAN HOME BERDASARKAN ROLE
// ==========================================

function updateHomeAppearance() {
    const heroContent = document.querySelector('.hero-content');

    if (!heroContent) return;

    const token = localStorage.getItem('flipplay_token');
    const savedUser = localStorage.getItem('flipplay_user');

    // Tampilan Guest: gunakan hero bawaan dari HTML.
    if (!token || !savedUser) {
        return;
    }

    try {
        const user = JSON.parse(savedUser);

        const userName = escapeHTML(
            user.name ||
            user.username ||
            user.email?.split('@')[0] ||
            'Pengguna FlipPlay'
        );

        if (user.role === 'creator') {
            // Tampilan khusus Creator.
            heroContent.innerHTML = `
                <p class="hero-label">CREATOR ACCOUNT</p>

                <h1>
                    Welcome Back,<br>
                    <span>${userName}!</span>
                </h1>

                <p class="hero-description">
                    Selamat datang kembali di FlipPlay.
                    Kelola konten, perbarui koleksi, dan publikasikan
                    hiburan favoritmu melalui Creator Studio.
                </p>

                <div class="home-welcome-actions">
                    <a href="/creator" class="explore-btn">
                        Open Creator Studio
                    </a>

                    <a href="#movies" class="home-secondary-btn">
                        Explore Content
                    </a>
                </div>

                <p class="home-role-label">
                    Logged in as Creator
                </p>
            `;

        } else {
            // Tampilan khusus User.
            heroContent.innerHTML = `
                <p class="hero-label">YOUR ENTERTAINMENT SPACE</p>

                <h1>
                    Welcome Back,<br>
                    <span>${userName}!</span>
                </h1>

                <p class="hero-description">
                    Senang melihatmu kembali di FlipPlay!
                    Temukan film, anime, dan series favoritmu.
                    Pilih tontonan dan nikmati hiburan kapan saja.
                </p>

                <div class="home-welcome-actions">
                    <a href="#movies" class="explore-btn">
                        Explore Content
                    </a>
                </div>

                <p class="home-role-label">
                    Logged in as User
                </p>
            `;
        }

    } catch (error) {
        console.error('Gagal membaca informasi pengguna:', error);

        localStorage.removeItem('flipplay_token');
        localStorage.removeItem('flipplay_user');
    }
}

// ==========================================
// LOGOUT
// ==========================================

async function handleLogout() {
    const token = localStorage.getItem('flipplay_token');

    const logoutButton = document.getElementById('logout-button');

    if (logoutButton) {
        logoutButton.disabled = true;
        logoutButton.textContent = 'Logging out...';
    }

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
        localStorage.removeItem('flipplay_token');
        localStorage.removeItem('flipplay_user');

        window.location.href = '/';
    }
}

// ==========================================
// MENAMPILKAN DAFTAR MEDIA
// ==========================================

async function loadMedia() {
    const mediaList = document.getElementById('media-list');

    if (!mediaList) return;

    try {
        const response = await apiFetch('/media', {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Gagal mengambil data media.');
        }

        const result = await response.json();

        const media = Array.isArray(result.data)
            ? result.data
            : result;

        if (!Array.isArray(media) || media.length === 0) {
            mediaList.innerHTML = `
                <p class="loading">Belum ada konten tersedia.</p>
            `;
            return;
        }

        mediaList.innerHTML = media.map(item => `
            <article class="media-card">

                <div class="media-poster">
                    ${renderMediaPreview(item)}
                </div>

                <div class="media-info">
                    <h3>${escapeHTML(item.title)}</h3>

                    <p>
                        ${escapeHTML(item.genre)}
                        · ${escapeHTML(String(item.release_year))}
                    </p>

                    <span class="media-type">
                        ${escapeHTML(item.type)}
                    </span>
                </div>

            </article>
        `).join('');

    } catch (error) {
        console.error(error);

        mediaList.innerHTML = `
            <p class="error-message">
                Gagal memuat konten. Silakan coba lagi.
            </p>
        `;
    }
}

// ==========================================
// PREVIEW GAMBAR DAN VIDEO
// ==========================================

function renderMediaPreview(item) {
    const fileUrl = item.file_url;

    if (!fileUrl) {
        return '<span>▶</span>';
    }

    const extension = fileUrl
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
                src="${escapeHTML(fileUrl)}"
                alt="${escapeHTML(item.title)}"
                style="width:100%;height:100%;object-fit:cover;"
                loading="lazy"
            >
        `;
    }

    if (videoExtensions.includes(extension)) {
        return `
            <video
                src="${escapeHTML(fileUrl)}"
                controls
                preload="metadata"
                style="width:100%;height:100%;object-fit:cover;"
            >
                Browser tidak mendukung pemutar video.
            </video>
        `;
    }

    return '<span>▶</span>';
}

// ==========================================
// MENCEGAH HTML INJECTION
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
