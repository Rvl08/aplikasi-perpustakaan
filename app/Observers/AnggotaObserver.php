<?php

namespace App\Observers;

use App\Models\Anggota;

class AnggotaObserver
{
    public function creating(Anggota $anggota): void
    {
        $latest = Anggota::max('id') ?? 0;
        $anggota->id_anggota = 'AGT-' . str_pad($latest + 1, 4, '0', STR_PAD_LEFT);
    }
}
