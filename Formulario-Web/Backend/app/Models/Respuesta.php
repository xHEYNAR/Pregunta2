<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Respuesta extends Model
{
    protected $table = 'respuestas';

    protected $fillable = [
        'pregunta_id',
        'imagen_url',
        'es_secuencia',
        'transformaciones',
    ];

    protected $casts = [
        'es_secuencia' => 'boolean',
        'transformaciones' => 'array', // Esto permite acceder como array de strings
    ];

    public function pregunta()
    {
        return $this->belongsTo(Pregunta::class, 'pregunta_id');
    }
}
