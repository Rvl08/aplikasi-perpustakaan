<?php

namespace Database\Seeders;

use App\Models\Buku;
use Illuminate\Database\Seeder;

class BukuSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['judul_buku' => 'Clean Code',                        'penerbit' => 'Prentice Hall',   'dimensi' => '18 x 23.5 cm', 'stock' => 5],
            ['judul_buku' => 'The Pragmatic Programmer',          'penerbit' => 'Addison-Wesley',  'dimensi' => '17 x 23 cm',   'stock' => 4],
            ['judul_buku' => 'Design Patterns',                   'penerbit' => 'Addison-Wesley',  'dimensi' => '18 x 24 cm',   'stock' => 3],
            ['judul_buku' => 'Refactoring',                       'penerbit' => 'Addison-Wesley',  'dimensi' => '18 x 23.5 cm', 'stock' => 4],
            ['judul_buku' => 'Domain-Driven Design',              'penerbit' => 'Addison-Wesley',  'dimensi' => '19 x 24 cm',   'stock' => 4],
            ['judul_buku' => 'The Mythical Man-Month',            'penerbit' => 'Addison-Wesley',  'dimensi' => '14 x 21 cm',   'stock' => 3],
            ['judul_buku' => 'Introduction to Algorithms',        'penerbit' => 'MIT Press',       'dimensi' => '21 x 27.5 cm', 'stock' => 3],
            ['judul_buku' => "You Don't Know JS",                 'penerbit' => "O'Reilly",        'dimensi' => '15 x 23 cm',   'stock' => 5],
            ['judul_buku' => 'Eloquent JavaScript',               'penerbit' => 'No Starch Press', 'dimensi' => '17 x 23 cm',   'stock' => 2],
            ['judul_buku' => 'Structure and Interpretation of CS','penerbit' => 'MIT Press',       'dimensi' => '17 x 24 cm',   'stock' => 3],
        ];

        foreach ($data as $row) {
            Buku::create($row);
        }
    }
}
