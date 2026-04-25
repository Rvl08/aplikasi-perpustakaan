<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('buku', function (Blueprint $table) {
            $table->id();
            $table->string('id_buku', 10)->unique();
            $table->string('judul_buku', 200);
            $table->string('penerbit', 100);
            $table->string('dimensi', 50);
            $table->integer('stock')->default(0);
            $table->timestamps();
        });

        DB::statement('ALTER TABLE buku ADD CONSTRAINT chk_buku_stock_non_negative CHECK (stock >= 0)');
    }

    public function down(): void
    {
        Schema::dropIfExists('buku');
    }
};
