<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Creator Studio - FlipPlay</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('css/auth.css') }}">

    <style>
        .creator-dashboard {
            max-width: 1200px;
            margin: 55px auto;
            padding: 0 25px 60px;
        }

        .creator-welcome {
            background: linear-gradient(120deg, #241638, #51277c);
            border: 1px solid #684094;
            border-radius: 20px;
            padding: 40px;
            margin-bottom: 30px;
        }

        .creator-welcome h1 {
            font-size: 32px;
            margin: 12px 0;
        }

        .creator-welcome p {
            color: #d4c6e5;
        }

        .creator-actions {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            margin-top: 25px;
        }

        .creator-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-bottom: 45px;
        }

        .stat-card {
            background: #15121f;
            border: 1px solid #30263e;
            padding: 25px;
            border-radius: 16px;
        }

        .stat-card p {
            color: #aaa0b8;
            margin-bottom: 12px;
        }

        .stat-card h2 {
            color: #c084fc;
            font-size: 32px;
        }

        .content-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
            flex-wrap: wrap;
        }

        .content-heading h2 {
            font-size: 25px;
        }

        .creator-content-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 22px;
        }

        .creator-content-card {
            background: #15121f;
            border: 1px solid #30263e;
            border-radius: 15px;
            overflow: hidden;
            transition: transform .2s, border-color .2s;
        }

        .creator-content-card:hover {
            transform: translateY(-5px);
            border-color: #a855f7;
        }

        .creator-poster {
            height: 260px;
            background: #241b32;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .creator-poster img,
        .creator-poster video {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .poster-placeholder {
            font-size: 45px;
            color: #a855f7;
        }

        .creator-content-info {
            padding: 17px;
        }

        .creator-content-info h3 {
            margin-bottom: 9px;
            font-size: 17px;
        }

        .creator-content-info p {
            color: #aaa0b8;
            font-size: 13px;
            margin-bottom: 8px;
        }

        .creator-content-type {
            display: inline-block;
            background: #38234d;
            color: #d8b4fe;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 11px;
            margin: 5px 0 15px;
        }

        .creator-card-actions {
            display: flex;
            gap: 8px;
        }

        .creator-card-actions button {
            flex: 1;
            border: none;
            border-radius: 7px;
            padding: 9px;
            cursor: pointer;
            color: white;
        }

        .edit-content-btn {
            background: #7136a5;
        }

        .delete-content-btn {
            background: #a83252;
        }

        .empty-content {
            background: #15121f;
            border: 1px dashed #554269;
            border-radius: 15px;
            padding: 45px 20px;
            text-align: center;
            color: #aaa0b8;
            grid-column: 1 / -1;
        }

        /* EDIT MODAL */
        .edit-modal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: rgba(8, 5, 15, .82);
            backdrop-filter: blur(6px);
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .edit-modal.show {
            display: flex;
        }

        .edit-modal-content {
            background: #191323;
            border: 1px solid #684094;
            border-radius: 20px;
            width: 100%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, .5);
        }

        .edit-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 25px;
        }

        .edit-modal-header h2 {
            font-size: 25px;
            margin-bottom: 7px;
        }

        .edit-modal-header p {
            color: #aaa0b8;
            font-size: 13px;
        }

        .close-modal {
            border: none;
            background: #30263e;
            color: white;
            width: 35px;
            height: 35px;
            border-radius: 9px;
            font-size: 22px;
            cursor: pointer;
            flex-shrink: 0;
        }

        .edit-form-group {
            margin-bottom: 18px;
        }

        .edit-form-group label {
            display: block;
            color: #e5d9f2;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .edit-form-group input,
        .edit-form-group select,
        .edit-form-group textarea {
            width: 100%;
            background: #100d18;
            border: 1px solid #40334f;
            color: white;
            border-radius: 9px;
            padding: 12px 14px;
            font-family: inherit;
            font-size: 14px;
            outline: none;
        }

        .edit-form-group input:focus,
        .edit-form-group select:focus,
        .edit-form-group textarea:focus {
            border-color: #a855f7;
            box-shadow: 0 0 0 3px rgba(168, 85, 247, .12);
        }

        .edit-form-group textarea {
            min-height: 100px;
            resize: vertical;
        }

        .edit-form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .edit-modal-actions {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 25px;
        }

        .edit-modal-actions button {
            border: none;
            border-radius: 9px;
            padding: 12px 20px;
            font-weight: 600;
            cursor: pointer;
        }

        .cancel-edit-btn {
            background: #30263e;
            color: white;
        }

        .save-edit-btn {
            background: linear-gradient(120deg, #7136a5, #a855f7);
            color: white;
        }

        .save-edit-btn:disabled {
            opacity: .6;
            cursor: not-allowed;
        }

        .edit-form-message {
            display: none;
            padding: 11px 13px;
            border-radius: 8px;
            margin-bottom: 18px;
            font-size: 13px;
        }

        .edit-form-message.error {
            display: block;
            color: #fecaca;
            background: rgba(220, 38, 38, .13);
            border: 1px solid rgba(220, 38, 38, .3);
        }

        .edit-form-message.success {
            display: block;
            color: #bbf7d0;
            background: rgba(22, 163, 74, .13);
            border: 1px solid rgba(22, 163, 74, .3);
        }

        @media (max-width: 650px) {
            .creator-stats {
                grid-template-columns: 1fr;
            }

            .creator-welcome {
                padding: 25px;
            }

            .creator-welcome h1 {
                font-size: 25px;
            }

            .edit-modal-content {
                padding: 22px;
            }

            .edit-form-row {
                grid-template-columns: 1fr;
                gap: 0;
            }

            .edit-modal-actions {
                flex-direction: column-reverse;
            }

            .edit-modal-actions button {
                width: 100%;
            }
        }
    </style>
</head>

<body>

    <header class="navbar">
        <a href="/" class="logo">Flip<span>Play</span></a>

        <nav>
            <a href="/">Home</a>
            <a href="/creator" class="active">Creator Studio</a>
        </nav>

        <div class="nav-actions">
            <button id="logout-button" class="login-btn">
                Logout
            </button>
        </div>
    </header>

    <main class="creator-dashboard">

        <section class="creator-welcome">
            <p class="section-label">CREATOR DASHBOARD</p>

            <h1>
                Welcome back, <span id="creator-name">Creator</span>!
            </h1>

            <p>
                Kelola koleksi dan publikasikan konten favoritmu
                bersama FlipPlay.
            </p>

            <div class="creator-actions">
                <a href="/upload" class="explore-btn">
                    + Upload New Content
                </a>

                <a href="/" class="login-btn">
                    View Home
                </a>
            </div>
        </section>

        <div id="creator-message" class="auth-message"></div>

        <section class="creator-stats">

            <div class="stat-card">
                <p>Total Content</p>
                <h2 id="total-content">0</h2>
            </div>

            <div class="stat-card">
                <p>Movies</p>
                <h2 id="total-movies">0</h2>
            </div>

            <div class="stat-card">
                <p>Anime & Series</p>
                <h2 id="total-other">0</h2>
            </div>

        </section>

        <section class="creator-content-section">

            <div class="content-heading">
                <div>
                    <p class="section-label">YOUR COLLECTION</p>
                    <h2>My <span>Content</span></h2>
                    <p class="auth-description">
                        Semua konten yang tersedia di FlipPlay.
                    </p>
                </div>
            </div>

            <div id="creator-content-grid" class="creator-content-grid">
                <p class="loading">Memuat koleksi konten...</p>
            </div>

        </section>

    </main>

    <!-- EDIT CONTENT MODAL -->
    <div class="edit-modal" id="edit-modal">
        <div class="edit-modal-content">

            <div class="edit-modal-header">
                <div>
                    <p class="section-label">CONTENT MANAGEMENT</p>
                    <h2>Edit <span>Content</span></h2>
                    <p>Perbarui informasi konten FlipPlay kamu.</p>
                </div>

                <button type="button" class="close-modal" id="close-edit-modal">
                    &times;
                </button>
            </div>

            <div id="edit-form-message" class="edit-form-message"></div>

            <form id="edit-content-form">

                <input type="hidden" id="edit-content-id">

                <div class="edit-form-group">
                    <label for="edit-title">Content Title</label>
                    <input
                        type="text"
                        id="edit-title"
                        name="title"
                        placeholder="Masukkan judul konten"
                        required
                    >
                </div>

                <div class="edit-form-row">

                    <div class="edit-form-group">
                        <label for="edit-type">Content Type</label>
                        <select id="edit-type" name="type" required>
                            <option value="">Pilih tipe konten</option>
                            <option value="Movie">Movie</option>
                            <option value="Anime">Anime</option>
                            <option value="Series">Series</option>
                        </select>
                    </div>

                    <div class="edit-form-group">
                        <label for="edit-genre">Genre</label>
                        <input
                            type="text"
                            id="edit-genre"
                            name="genre"
                            placeholder="Contoh: Action"
                            required
                        >
                    </div>

                </div>

                <div class="edit-form-group">
                    <label for="edit-release-year">Release Year</label>
                    <input
                        type="number"
                        id="edit-release-year"
                        name="release_year"
                        placeholder="Contoh: 2026"
                        min="1900"
                        max="2100"
                        required
                    >
                </div>

                <div class="edit-form-group">
                    <label for="edit-description">Description</label>
                    <textarea
                        id="edit-description"
                        name="description"
                        placeholder="Tuliskan deskripsi konten..."
                    ></textarea>
                </div>

                <div class="edit-modal-actions">
                    <button
                        type="button"
                        class="cancel-edit-btn"
                        id="cancel-edit-button"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        class="save-edit-btn"
                        id="save-edit-button"
                    >
                        Save Changes
                    </button>
                </div>

            </form>

        </div>
    </div>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/creator.js') }}"></script>

</body>
</html>
