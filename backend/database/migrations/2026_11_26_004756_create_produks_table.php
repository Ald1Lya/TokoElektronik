<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
    {
        Schema::create('produks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kategori_id')->constrained()->cascadeOnDelete();
            $table->foreignId('brand_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('harga');
            $table->enum('status',['aktif','nonaktif']);
            $table->string('stok');
            $table->string('batas_stok');
            $table->string('gambar');
            $table->string('sku');
            $table->enum('grade',['likenew','good','minus']);
            $table->string('deskripsi')->nullable();
            $table->timestamps();
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('produks');
    }
};
