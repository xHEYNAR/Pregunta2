<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDificultadesTable extends Migration
{
    public function up(): void
    {
        Schema::create('dificultades', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->string('nombre', 50); // Ej: "Fácil", "Intermedio"
            $table->string('nivel', 50);  // Ej: "1", "2"
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dificultades');
    }
}
