<?php

namespace Database\Seeders;

use App\Enums\StatusPinjaman;
use App\Models\Anggota;
use App\Models\Buku;
use App\Models\Pinjaman;
use Illuminate\Database\Seeder;

class PinjamanSeeder extends Seeder
{
    public function run(): void
    {
        $anggota = Anggota::orderBy('id')->get()->values();
        $buku    = Buku::orderBy('id')->get()->values();

        // [anggota_idx, buku_idx, pinjam_days_ago, status, kembali_days_ago|null]
        $records = [
            [0, 0, 6, StatusPinjaman::Dikembalikan, 4],
            [1, 1, 6, StatusPinjaman::Dikembalikan, 3],
            [2, 2, 5, StatusPinjaman::Dikembalikan, 2],
            [3, 3, 4, StatusPinjaman::Dipinjam,     null],
            [4, 4, 3, StatusPinjaman::Dipinjam,     null],
            [0, 5, 2, StatusPinjaman::Dikembalikan, 1],
            [1, 6, 1, StatusPinjaman::Dipinjam,     null],
            [2, 7, 0, StatusPinjaman::Dipinjam,     null],
        ];

        foreach ($records as [$anggotaIdx, $bukuIdx, $daysAgo, $status, $kembaliDaysAgo]) {
            Pinjaman::create([
                'anggota_id'      => $anggota[$anggotaIdx]->id,
                'buku_id'         => $buku[$bukuIdx]->id,
                'tanggal_pinjam'  => now()->subDays($daysAgo)->toDateString(),
                'status'          => $status,
                'tanggal_kembali' => $kembaliDaysAgo !== null
                    ? now()->subDays($kembaliDaysAgo)->toDateString()
                    : null,
            ]);

            if ($status === StatusPinjaman::Dipinjam) {
                $buku[$bukuIdx]->decrement('stock');
                $anggota[$anggotaIdx]->increment('buku_dipinjam');
            }
        }
    }
}
