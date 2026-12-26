<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - FlipPlay</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
    <link rel="stylesheet" href="{{ asset('css/auth.css') }}">
</head>
<body>

    <header class="navbar">
        <a href="/" class="logo">Flip<span>Play</span></a>
        <nav>
            <a href="/">Home</a>
        </nav>
        <div class="nav-actions">
            <a href="/register" class="register-btn">Register</a>
        </div>
    </header>

    <main class="auth-container">
        <section class="auth-card">
            <p class="section-label">WELCOME BACK</p>
            <h1>Login to <span>FlipPlay</span></h1>
            <p class="auth-description">
                Masuk ke akunmu dan nikmati hiburan favorit.
            </p>

            <div id="auth-message" class="auth-message"></div>

            <form id="login-form">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Masukkan email"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Masukkan password"
                        required
                    >
                </div>

                <button type="submit" id="login-submit" class="auth-submit">
                    Login
                </button>
            </form>

            <p class="auth-switch">
                Belum punya akun?
                <a href="/register">Daftar sekarang</a>
            </p>

            <a href="/" class="back-home">← Kembali ke Home</a>
        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/auth.js') }}"></script>
</body>
</html>
