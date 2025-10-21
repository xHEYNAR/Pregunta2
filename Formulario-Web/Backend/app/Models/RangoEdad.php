<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RangoEdad extends Model
{
    protected $table = 'rangos_edad';

    // ✅ Incluye los nuevos campos en fillable
    protected $fillable = [
        'edad_minima',
        'edad_maxima',
        'descripcion'
    ];

    // Relación con preguntas
    public function preguntas()
    {
        return $this->hasMany(Pregunta::class);
    }
}
