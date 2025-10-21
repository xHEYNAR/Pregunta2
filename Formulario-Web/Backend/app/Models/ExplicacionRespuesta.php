<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExplicacionRespuesta extends Model
{
    protected $table = 'explicacion_respuesta';

    protected $fillable = [
        'pregunta_id',
        'contenido'
    ];

    public function pregunta()
    {
        return $this->belongsTo(Pregunta::class, 'pregunta_id');
    }
}
