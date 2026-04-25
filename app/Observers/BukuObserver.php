<?php

namespace App\Observers;

use App\Models\Buku;

class BukuObserver
{
    public function creating(Buku $buku): void
    {
        $latest = Buku::max('id') ?? 0;
        $buku->id_buku = 'BKU-' . str_pad($latest + 1, 4, '0', STR_PAD_LEFT);
    }
}
