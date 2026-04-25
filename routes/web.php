<?php

use App\Http\Controllers\AnggotaController;
use App\Http\Controllers\BukuController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PinjamanController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('anggota', AnggotaController::class)->except(['show'])->parameters(['anggota' => 'anggota']);
    Route::resource('buku',    BukuController::class)->except(['show']);
    Route::resource('pinjaman', PinjamanController::class)->only(['index', 'create', 'store']);

    Route::get('pinjaman/{pinjaman}/kembalikan',   [PinjamanController::class, 'kembalikan'])
        ->name('pinjaman.kembalikan');
    Route::patch('pinjaman/{pinjaman}/kembalikan', [PinjamanController::class, 'konfirmasiKembalikan'])
        ->name('pinjaman.konfirmasiKembalikan');
});

require __DIR__.'/auth.php';
