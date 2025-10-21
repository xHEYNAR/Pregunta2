<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateContenidoPreguntaTable extends Migration
{
    public function up(): void
    {
        Schema::create('contenido_pregunta', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->unsignedBigInteger('pregunta_id');

            // ✅ NUEVO: para saber si es parte de la explicación o de la pregunta
            $table->enum('seccion', ['explicacion', 'pregunta']);

            // ✅ Aquí guardas HTML enriquecido desde React Quill
            $table->longText('contenido');

            $table->timestamps();

            // Llave foránea
            $table->foreign('pregunta_id')->references('id')->on('preguntas')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contenido_pregunta');
    }
}
