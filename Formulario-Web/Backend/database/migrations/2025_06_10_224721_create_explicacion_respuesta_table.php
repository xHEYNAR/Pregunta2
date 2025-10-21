<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateExplicacionRespuestaTable extends Migration
{
    public function up(): void
    {
        Schema::create('explicacion_respuesta', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->unsignedBigInteger('pregunta_id')->unique(); // Relación uno a uno
            $table->text('contenido'); // Texto con la explicación
            $table->timestamps();

            // Llave foránea
            $table->foreign('pregunta_id')->references('id')->on('preguntas')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('explicacion_respuesta');
    }
}
