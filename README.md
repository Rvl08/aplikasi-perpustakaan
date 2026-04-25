# Pustaka — Aplikasi Perpustakaan

Aplikasi manajemen perpustakaan berbasis web. Mencakup manajemen anggota, katalog buku, pencatatan peminjaman & pengembalian, serta dashboard dengan grafik rekap mingguan.

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Laravel 13 + PHP 8.3 |
| Frontend | React 18 + Inertia.js v2 |
| Styling | Tailwind CSS v3 |
| Database | MySQL 8.0 |
| Build | Vite 8 + pnpm |

## Fitur

- **Autentikasi** — Login dengan rate limiting (5 percobaan per IP)
- **Master Anggota** — CRUD anggota dengan ID otomatis (`AGT-0001`, `AGT-0002`, ...)
- **Master Buku** — CRUD buku dengan ID otomatis (`BKU-0001`) dan tracking stok
- **Transaksi Peminjaman** — Pencatatan peminjaman dengan validasi stok real-time
- **Transaksi Pengembalian** — Konfirmasi pengembalian + stok buku otomatis bertambah
- **Dashboard** — Statistik ringkas + grafik peminjaman 7 hari terakhir + aktivitas terkini

## Prasyarat

Pastikan sudah terinstal:
- PHP 8.3+
- Composer
- Node.js 18+ & pnpm (`npm install -g pnpm`)
- MySQL 8.0

## Instalasi

### 1. Clone repositori

```bash
git clone <url-repositori>
cd aplikasi-perpustakaan
```

### 2. Install dependensi PHP

```bash
composer install
```

### 3. Konfigurasi environment

```bash
cp .env.example .env
php artisan key:generate
```

Buka file `.env`, sesuaikan konfigurasi database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=perpustakaan
DB_USERNAME=root
DB_PASSWORD=your_password

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync
```

### 4. Buat database

Buat database baru bernama `perpustakaan` di MySQL, lalu jalankan migrasi:

```bash
php artisan migrate
```

### 5. Buat akun pengguna

#### Akun Pengguna Saat ini
Email: admin@pustaka.test
Password: password

```bash
php artisan tinker
```

Di dalam tinker:

```php
\App\Models\User::create([
    'name'     => 'Admin',
    'email'    => 'admin@example.com',
    'password' => bcrypt('password'),
    'email_verified_at' => now(),
]);
exit
```

### 6. Install dependensi JavaScript & build aset

```bash
pnpm install
pnpm run build
```

### 7. Jalankan server

```bash
php artisan serve
```

Buka browser dan akses: **http://localhost:8000**

Login menggunakan email dan password yang dibuat di langkah 5.

---

## Development

Untuk mode pengembangan dengan Hot Module Replacement (HMR):

```bash
# Terminal 1 — Laravel server
php artisan serve

# Terminal 2 — Vite dev server
pnpm dev
```

## Struktur Direktori Utama

```
app/
├── Enums/           # PHP 8.1 backed enum (StatusPinjaman)
├── Http/
│   ├── Controllers/ # Resource controllers
│   ├── Middleware/  # Inertia shared data
│   └── Requests/    # Form request validation
├── Models/          # Eloquent models
├── Observers/       # Auto-generate ID anggota & buku
└── Services/        # Business logic peminjaman

database/
└── migrations/      # Schema database

resources/
└── js/
    ├── Components/ui/  # Reusable UI components
    ├── Layouts/        # AppLayout (sidebar + toast)
    └── Pages/          # Halaman React per fitur

routes/
├── web.php          # Route utama (protected)
└── auth.php         # Route autentikasi
```
