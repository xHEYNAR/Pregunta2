<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePreguntasTable extends Migration
{
    public function up(): void
    {
        Schema::create('preguntas', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->string('titulo', 150);
            $table->text('descripcion')->nullable();
            $table->unsignedBigInteger('usuario_id');
            $table->unsignedBigInteger('rango_edad_id');
            $table->unsignedBigInteger('dificultad_id');
            $table->timestamps();

            // Llaves foráneas
            $table->foreign('usuario_id')->references('id')->on('usuarios')->onDelete('cascade');
            $table->foreign('rango_edad_id')->references('id')->on('rangos_edad')->onDelete('restrict');
            $table->foreign('dificultad_id')->references('id')->on('dificultades')->onDelete('restrict');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('preguntas');
    }
}
