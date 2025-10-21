<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsuariosTable extends Migration
{
    public function up(): void
    {
        Schema::create('usuarios', function (Blueprint $table) {
            $table->id(); // id BIGSERIAL PRIMARY KEY
            $table->string('nombre', 100);
            $table->string('email', 150)->unique();
            $table->string('password_hash');
            $table->enum('rol', ['estudiante', 'profesor', 'admin'])->default('estudiante');
            $table->timestamps(); // created_at y updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('usuarios');
    }
}
