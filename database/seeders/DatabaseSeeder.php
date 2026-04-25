<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name'  => 'Admin Pustaka',
            'email' => 'admin@pustaka.test',
        ]);

        $this->call([
            AnggotaSeeder::class,
            BukuSeeder::class,
            PinjamanSeeder::class,
        ]);
    }
}
