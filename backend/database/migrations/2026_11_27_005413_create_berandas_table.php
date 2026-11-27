<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('berandas', function (Blueprint $table) {
            $table->id();
            $table->string('bannerjudul');
            $table->string('bannerparagraf');
            $table->string('gambar');
            $table->string('background');
            $table->string('sistemgrading1');
            $table->string('sistemgrading2');
            $table->string('sistemgrading3');
            $table->string('testimoni1');
            $table->string('testimoni2');
            $table->string('testimoni3');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berandas');
    }
};
