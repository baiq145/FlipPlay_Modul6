<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Register - FlipPlay</title>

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
            <a href="/login" class="register-btn">Login</a>
        </div>
    </header>

    <main class="auth-container">
        <section class="auth-card">

            <p class="section-label">JOIN FLIPPLAY</p>

            <h1>Create Your <span>Account</span></h1>

            <p class="auth-description">
                Daftar sekarang dan nikmati berbagai hiburan favoritmu.
            </p>

            <div id="auth-message" class="auth-message"></div>

            <form id="register-form">

                <div class="form-group">
                    <label for="name">Nama Lengkap</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Masukkan nama lengkap"
                        required
                        maxlength="255"
                    >
                </div>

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
                        placeholder="Minimal 8 karakter"
                        minlength="8"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password_confirmation">
                        Konfirmasi Password
                    </label>

                    <input
                        type="password"
                        id="password_confirmation"
                        name="password_confirmation"
                        placeholder="Masukkan ulang password"
                        minlength="8"
                        required
                    >
                </div>

                <button
                    type="submit"
                    id="register-submit"
                    class="auth-submit"
                >
                    Create Account
                </button>

            </form>

            <p class="auth-switch">
                Sudah punya akun?
                <a href="/login">Login sekarang</a>
            </p>

            <a href="/" class="back-home">Kembali ke Home</a>

        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/register.js') }}"></script>

</body>
</html>