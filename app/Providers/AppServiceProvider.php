<?php

namespace App\Providers;

use App\Models\Anggota;
use App\Models\Buku;
use App\Observers\AnggotaObserver;
use App\Observers\BukuObserver;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Anggota::observe(AnggotaObserver::class);
        Buku::observe(BukuObserver::class);
    }
}
