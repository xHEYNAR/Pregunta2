<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateRangosEdadTable extends Migration
{
    public function up(): void
    {
        Schema::create('rangos_edad', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->integer('edad_minima');
            $table->integer('edad_maxima');
            $table->string('descripcion', 50); // Ej: "6 a 8 años"
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rangos_edad');
    }
}
