<?php

namespace App\Services;

use App\Enums\StatusPinjaman;
use App\Models\Anggota;
use App\Models\Buku;
use App\Models\Pinjaman;
use Illuminate\Support\Facades\DB;

class PinjamanService
{
    public function pinjam(array $data): Pinjaman
    {
        return DB::transaction(function () use ($data): Pinjaman {
            $buku = Buku::lockForUpdate()->findOrFail($data['buku_id']);

            throw_if($buku->stock < 1, new \RuntimeException('Stok buku habis.'));

            $buku->decrement('stock');

            Anggota::findOrFail($data['anggota_id'])->increment('buku_dipinjam');

            return Pinjaman::create([
                'anggota_id'     => $data['anggota_id'],
                'buku_id'        => $data['buku_id'],
                'tanggal_pinjam' => $data['tanggal_pinjam'],
                'status'         => StatusPinjaman::Dipinjam,
            ]);
        });
    }

    public function kembalikan(Pinjaman $pinjaman): Pinjaman
    {
        return DB::transaction(function () use ($pinjaman): Pinjaman {
            throw_if(
                $pinjaman->status === StatusPinjaman::Dikembalikan,
                new \RuntimeException('Buku sudah dikembalikan.')
            );

            $pinjaman->buku->increment('stock');
            $pinjaman->anggota->decrement('buku_dipinjam');

            return tap($pinjaman)->update([
                'tanggal_kembali' => now()->toDateString(),
                'status'          => StatusPinjaman::Dikembalikan,
            ]);
        });
    }
}
