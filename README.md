# FlipPlay Modul 6

Aplikasi FlipPlay merupakan pengembangan aplikasi hiburan berbasis web menggunakan Laravel 12. Pada Modul 6, aplikasi dikembangkan dengan mengintegrasikan REST API, autentikasi JWT, role-based access control, dan frontend untuk pengelolaan konten.

## Teknologi
- PHP 8.3
- Laravel 12
- MySQL
- JWT Authentication
- HTML, CSS, JavaScript
- Postman

## Fitur Aplikasi

### 1. Authentication
- Registrasi akun.
- Login dan logout.
- Autentikasi menggunakan JWT.
- Penyimpanan token pada localStorage.

### 2. Role-Based Access Control
- Role User.
- Role Creator.
- Pembatasan akses Creator Studio.
- Proteksi halaman dan API berdasarkan role.

### 3. Home
- Menampilkan katalog konten.
- Menampilkan konten dari REST API.
- Tampilan berbeda untuk Guest, User, dan Creator.

### 4. Creator Studio
- Menampilkan dashboard Creator.
- Menambahkan konten.
- Mengunggah file media.
- Mengedit konten.
- Menghapus konten.
- Menampilkan preview media.

### 5. Validation
- Validasi input registrasi.
- Validasi email unik.
- Validasi password minimal 8 karakter.
- Validasi konfirmasi password.
- Penanganan kesalahan autentikasi dan otorisasi.

## Requirements
- PHP 8.2 atau lebih baru.
- Composer.
- MySQL.
- Laragon atau XAMPP.
- Browser.
- Postman (untuk pengujian API).

## Installation

Clone atau salin project ke komputer, kemudian masuk ke folder project.

Install dependency:

```powershell
composer install
```

Salin konfigurasi environment:

```powershell
Copy-Item .env.example .env
```

Generate application key:

```powershell
php artisan key:generate
```

Buat database MySQL dengan nama:

```text
flipplay_modul6
```

Sesuaikan konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=flipplay_modul6
DB_USERNAME=root
DB_PASSWORD=
```

Atur konfigurasi JWT dan variabel aplikasi sesuai kebutuhan lingkungan.

Jalankan migrasi dan seeder:

```powershell
php artisan migrate --seed
```

Buat symbolic link storage:

```powershell
php artisan storage:link
```

Jalankan aplikasi:

```powershell
php artisan serve
```

Buka browser:

```text
http://127.0.0.1:8000
```

## Demo Account

### User
Email: `user@flipplay.test`

Password: `UserDemo123!`

### Creator
Email: `creator@flipplay.test`

Password: `CreatorDemo123!`

## API Endpoint

### Authentication
- POST `/api/register`
- POST `/api/login`
- GET `/api/me`
- POST `/api/logout`

### Media
- GET `/api/media`
- GET `/api/media/{id}`
- POST `/api/media`
- PUT `/api/media/{id}`
- PATCH `/api/media/{id}`
- DELETE `/api/media/{id}`

### Creator
- GET `/api/creator/dashboard`
- POST `/api/creator/upload`

Endpoint yang memerlukan autentikasi menggunakan header:

```text
Authorization: Bearer {token}
```

## HTTP Response

- 200: Request berhasil.
- 201: Data berhasil dibuat.
- 401: Belum terautentikasi atau token tidak valid.
- 403: Tidak memiliki hak akses.
- 404: Data tidak ditemukan.
- 422: Validasi gagal.

## Database

Database Modul 6 menggunakan `flipplay_modul6` agar terpisah dari database Modul 5.

## Notes
- Jangan membagikan file `.env`.
- Jangan mengunggah secret JWT atau kredensial database ke repository.
- File `.env.example` digunakan sebagai contoh konfigurasi.
