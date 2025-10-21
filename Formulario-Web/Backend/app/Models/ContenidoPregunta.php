<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContenidoPregunta extends Model
{
    protected $table = 'contenido_pregunta';

    protected $fillable = [
        'pregunta_id',
        'seccion',     // ✅ campo que sí existe ahora
        'contenido'
    ];

    // Relación con la tabla preguntas
    public function pregunta()
    {
        return $this->belongsTo(Pregunta::class, 'pregunta_id');
    }
}
