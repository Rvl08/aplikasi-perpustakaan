<?php

namespace Database\Seeders;

use App\Models\Anggota;
use Illuminate\Database\Seeder;

class AnggotaSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['nama' => 'Budi Santoso',    'tanggal_lahir' => '1995-03-15'],
            ['nama' => 'Siti Rahayu',     'tanggal_lahir' => '1998-07-22'],
            ['nama' => 'Ahmad Fauzi',     'tanggal_lahir' => '1990-11-08'],
            ['nama' => 'Dewi Kurniawati', 'tanggal_lahir' => '2001-01-30'],
            ['nama' => 'Rizky Pratama',   'tanggal_lahir' => '1993-09-14'],
        ];

        foreach ($data as $row) {
            Anggota::create($row);
        }
    }
}
