<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Upload Content - FlipPlay</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('css/auth.css') }}">
</head>
<body>

    <header class="navbar">
        <a href="/" class="logo">Flip<span>Play</span></a>

        <nav>
            <a href="/">Home</a>
            <a href="/creator">Creator Studio</a>
        </nav>

        <div class="nav-actions">
            <a href="/creator" class="login-btn">Dashboard</a>
        </div>
    </header>

    <main class="auth-container">
        <section class="auth-card">
            <p class="section-label">CREATOR STUDIO</p>
            <h1>Upload <span>Content</span></h1>

            <p class="auth-description">
                Tambahkan film, anime, atau series baru ke FlipPlay.
            </p>

            <div id="upload-message" class="auth-message"></div>

            <form id="upload-form" enctype="multipart/form-data">

                <div class="form-group">
                    <label for="title">Judul Konten</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        placeholder="Masukkan judul konten"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="type">Jenis Konten</label>
                    <select id="type" name="type" required>
                        <option value="">Pilih jenis konten</option>
                        <option value="Movie">Movie</option>
                        <option value="Anime">Anime</option>
                        <option value="Series">Series</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="genre">Genre</label>
                    <input
                        type="text"
                        id="genre"
                        name="genre"
                        placeholder="Contoh: Action, Romance, Comedy"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="release_year">Tahun Rilis</label>
                    <input
                        type="number"
                        id="release_year"
                        name="release_year"
                        min="1900"
                        max="2100"
                        placeholder="Contoh: 2026"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="description">Deskripsi</label>
                    <textarea
                        id="description"
                        name="description"
                        rows="4"
                        placeholder="Masukkan deskripsi konten"
                    ></textarea>
                </div>

                <div class="form-group">
                    <label for="file">File Media (Maksimal 20 MB)</label>
                    <input
                        type="file"
                        id="file"
                        name="file"
                        required
                    >
                </div>

                <button
                    type="submit"
                    id="upload-submit"
                    class="auth-submit"
                >
                    Upload Content
                </button>

            </form>

            <p class="auth-switch">
                <a href="/creator">← Kembali ke Creator Studio</a>
            </p>
        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/upload.js') }}"></script>
</body>
</html>
