<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pregunta extends Model
{
    protected $table = 'preguntas';

    protected $fillable = [
        'titulo',
        'descripcion',
        'usuario_id',
        'rango_edad_id',
        'dificultad_id'
    ];

    public function usuario()
    {
        return $this->belongsTo(Usuario::class);
    }

    public function rangoEdad()
    {
        return $this->belongsTo(RangoEdad::class, 'rango_edad_id');
    }

    public function dificultad()
    {
        return $this->belongsTo(Dificultad::class);
    }

    // 👇 Relaciones necesarias para obtener la pregunta completa
    public function contenidoPregunta()
    {
        return $this->hasMany(\App\Models\ContenidoPregunta::class, 'pregunta_id');
    }

    public function respuestas()
    {
        return $this->hasMany(\App\Models\Respuesta::class, 'pregunta_id');
    }

    public function explicacionRespuesta()
    {
        return $this->hasOne(\App\Models\ExplicacionRespuesta::class, 'pregunta_id');
    }
}
