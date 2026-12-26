<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FlipPlay - Streaming Your Favorite</title>

    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>

    <header class="navbar">
        <a href="/" class="logo">Flip<span>Play</span></a>

        <nav>
            <a href="/" class="active">Home</a>
            <a href="#movies">Movies</a>
            <a href="#anime">Anime</a>
            <a href="#series">Series</a>
        </nav>

        <div class="nav-actions" id="nav-actions">
            <a href="/login" class="login-btn">Login</a>
            <a href="/register" class="register-btn">Register</a>
        </div>
    </header>

    <main>
        <section class="hero">
            <div class="hero-content">
                <p class="hero-label">WELCOME TO FLIPPLAY</p>

                <h1>
                    Unlimited Stories.<br>
                    <span>Endless Entertainment.</span>
                </h1>

                <p class="hero-description">
                    Temukan film, anime, dan series favoritmu.
                    Nikmati hiburan kapan saja bersama FlipPlay.
                </p>

                <a href="#movies" class="explore-btn">
                    Explore Now
                </a>
            </div>
        </section>

        <section class="catalog" id="movies">
            <div class="section-heading">
                <div>
                    <p class="section-label">EXPLORE COLLECTION</p>
                    <h2>Popular <span>Content</span></h2>
                </div>
            </div>

            <div id="media-list" class="media-grid">
                <p class="loading">Memuat daftar media...</p>
            </div>
        </section>
    </main>

    <footer>
        <a href="/" class="logo">Flip<span>Play</span></a>
        <p>© 2026 FlipPlay. All rights reserved.</p>
    </footer>
    
    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/home.js') }}"></script>
</body>
</html>
