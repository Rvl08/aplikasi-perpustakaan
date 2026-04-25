<?php

namespace App\Http\Controllers;

use App\Enums\StatusPinjaman;
use App\Models\Anggota;
use App\Models\Buku;
use App\Models\Pinjaman;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $weekly = Pinjaman::selectRaw('DATE(tanggal_pinjam) as date, COUNT(*) as count')
            ->where('tanggal_pinjam', '>=', now()->subDays(6)->startOfDay())
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $chart = collect(range(6, 0))->map(fn (int $i): array => [
            'date'  => now()->subDays($i)->format('D, d M'),
            'count' => $weekly->firstWhere('date', now()->subDays($i)->toDateString())?->count ?? 0,
        ]);

        $recent = Pinjaman::with(['anggota', 'buku'])
            ->latest('tanggal_pinjam')
            ->limit(5)
            ->get();

        return Inertia::render('Dashboard/Index', [
            'stats' => [
                'total_buku'      => Buku::count(),
                'total_anggota'   => Anggota::count(),
                'sedang_dipinjam' => Pinjaman::where('status', StatusPinjaman::Dipinjam->value)->count(),
            ],
            'chart'  => $chart,
            'recent' => $recent,
        ]);
    }
}
