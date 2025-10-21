<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Dificultad extends Model
{
    protected $table = 'dificultades';

    // ✅ Ahora incluye también 'nombre'
    protected $fillable = ['nombre', 'nivel'];

    public function preguntas()
    {
        return $this->hasMany(Pregunta::class, 'dificultad_id');
    }
}
