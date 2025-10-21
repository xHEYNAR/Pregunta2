<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateRespuestasTable extends Migration
{
    public function up(): void
    {
        Schema::create('respuestas', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->unsignedBigInteger('pregunta_id');
            $table->string('imagen_url')->nullable(); // Ruta o URL base (puede ser null si solo hay transformaciones)
            $table->boolean('es_secuencia')->default(true); // Nueva forma de validar (en vez de es_correcta)
            $table->json('transformaciones')->nullable();   // Ej: ["CRI", "CEAH", "CRD"]
            $table->timestamps();

            // Llave foránea
            $table->foreign('pregunta_id')
                ->references('id')->on('preguntas')
                ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('respuestas');
    }
}
