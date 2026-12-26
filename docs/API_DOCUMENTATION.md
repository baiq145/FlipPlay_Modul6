
# FlipPlay Modul 6 - API Documentation

## Base URL

```text
http://127.0.0.1:8000/api
```

## Authentication

FlipPlay menggunakan JWT (JSON Web Token) untuk autentikasi pengguna.

Endpoint yang membutuhkan autentikasi harus menyertakan header:

```text
Authorization: Bearer {access_token}
Accept: application/json
```

---

## 1. Register

Mendaftarkan akun pengguna baru.

- Method: POST
- Endpoint: `/register`
- Authentication: Tidak diperlukan.

### Request Body

```json
{
  "name": "Demo User",
  "email": "demo@example.com",
  "password": "DemoUser123!",
  "password_confirmation": "DemoUser123!"
}
```

### Success Response

HTTP 201 Created.

Response berisi:
- success
- message
- user
- access_token
- token_type

Role akun baru otomatis menjadi `user`.

### Validation
- Nama wajib diisi.
- Email wajib diisi dan harus unik.
- Password minimal 8 karakter.
- Password confirmation harus sama.

---

## 2. Login

Melakukan autentikasi pengguna.

- Method: POST
- Endpoint: `/login`
- Authentication: Tidak diperlukan.

### Request Body

```json
{
  "email": "demo@example.com",
  "password": "DemoUser123!"
}
```

### Success Response

HTTP 200 OK.

Response berisi:
- success
- message
- user
- access_token
- token_type

### Error Response

HTTP 401 Unauthorized jika email atau password salah.

---

## 3. Get Profile

Mengambil informasi pengguna yang sedang login.

- Method: GET
- Endpoint: `/me`
- Authentication: Required.

### Success Response

HTTP 200 OK.

Response berisi:
- success
- user

---

## 4. Logout

Mengakhiri sesi pengguna dan menginvalidasi token JWT.

- Method: POST
- Endpoint: `/logout`
- Authentication: Required.

### Success Response

HTTP 200 OK.

Response berisi:
- success
- message

---

## 5. Get All Media

Mengambil seluruh daftar konten.

- Method: GET
- Endpoint: `/media`
- Authentication: Tidak diperlukan.

### Success Response

HTTP 200 OK.

Response berisi daftar media.

---

## 6. Get Media Detail

Mengambil detail satu konten.

- Method: GET
- Endpoint: `/media/{id}`
- Authentication: Tidak diperlukan.

### Path Parameter

`id`: ID konten.

---

## 7. Create Media

Menambahkan konten baru.

- Method: POST
- Endpoint: `/media`
- Authentication: Required.
- Role: Creator.

### Request Body

```json
{
  "title": "Contoh Konten",
  "type": "Movie",
  "genre": "Action",
  "description": "Deskripsi konten",
  "release_year": 2026
}
```

### Validation
- Title wajib diisi.
- Type wajib diisi.
- Genre wajib diisi.
- Release year wajib diisi.
- Title harus unik.

---

## 8. Update Media

Memperbarui informasi konten.

- Method: PUT atau PATCH
- Endpoint: `/media/{id}`
- Authentication: Required.
- Role: Creator.

### Request Body

```json
{
  "title": "Contoh Konten Updated",
  "type": "Movie",
  "genre": "Adventure",
  "description": "Deskripsi terbaru",
  "release_year": 2026
}
```

---

## 9. Delete Media

Menghapus konten.

- Method: DELETE
- Endpoint: `/media/{id}`
- Authentication: Required.
- Role: Creator.

---

## 10. Creator Dashboard

Mengambil informasi dashboard Creator.

- Method: GET
- Endpoint: `/creator/dashboard`
- Authentication: Required.
- Role: Creator.

---

## 11. Upload Media

Mengunggah file media.

- Method: POST
- Endpoint: `/creator/upload`
- Authentication: Required.
- Role: Creator.
- Content-Type: `multipart/form-data`

### Form Data

| Field | Type | Required |
|---|---|---|
| file | File | Yes |

Ukuran maksimal file: 20 MB.

---

## HTTP Status Code

| Status | Description |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 401 | Tidak terautentikasi |
| 403 | Tidak memiliki hak akses |
| 404 | Data tidak ditemukan |
| 422 | Validasi gagal |
| 500 | Internal server error |

## Role Access

| Feature | Guest | User | Creator |
|---|---|---|---|
| Home | Yes | Yes | Yes |
| Register | Yes | No | No |
| Login | Yes | No | No |
| View Media | Yes | Yes | Yes |
| Creator Dashboard | No | No | Yes |
| Create Media | No | No | Yes |
| Update Media | No | No | Yes |
| Delete Media | No | No | Yes |
| Upload Media | No | No | Yes |
