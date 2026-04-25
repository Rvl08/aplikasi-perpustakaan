<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Anggota extends Model
{
    protected $table = 'anggota';

    protected $fillable = [
        'id_anggota',
        'nama',
        'tanggal_lahir',
        'buku_dipinjam',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_lahir' => 'date',
            'buku_dipinjam' => 'integer',
        ];
    }

    public function pinjaman(): HasMany
    {
        return $this->hasMany(Pinjaman::class);
    }
}
