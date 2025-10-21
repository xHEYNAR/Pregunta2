<?php

namespace App\Http\Controllers;

use App\Models\Pregunta;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class PreguntaController extends Controller
{
    public function index()
    {
        try {
            $usuario = JWTAuth::parseToken()->authenticate(); // obtiene el usuario desde el token
            $preguntas = Pregunta::with(['usuario', 'rangoEdad', 'dificultad'])
                ->where('usuario_id', $usuario->id) // solo las del usuario logueado
                ->get();

            return response()->json($preguntas);
        }   catch (\Exception $e) {
            return response()->json(['error' => 'Token inválido o expirado'], 401);
    }
    }   


    public function store(Request $request)
    {
        $request->validate([
            'titulo' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'usuario_id' => 'required|exists:usuarios,id',
            'rango_edad_id' => 'required|exists:rangos_edad,id',
            'dificultad_id' => 'required|exists:dificultades,id',
        ]);

        $pregunta = Pregunta::create($request->all());

        return response()->json($pregunta, 201);
    }

    public function show(Pregunta $pregunta)
    {
        return response()->json($pregunta->load(['usuario', 'rangoEdad', 'dificultad']));
    }

    public function update(Request $request, Pregunta $pregunta)
    {
        $request->validate([
            'titulo' => 'sometimes|required|string|max:255',
            'descripcion' => 'sometimes|required|string',
            'usuario_id' => 'sometimes|required|exists:usuarios,id',
            'rango_edad_id' => 'sometimes|required|exists:rangos_edad,id',
            'dificultad_id' => 'sometimes|required|exists:dificultades,id',
        ]);

        $pregunta->update($request->all());

        return response()->json($pregunta);
    }

    public function destroy(Pregunta $pregunta)
    {
        $pregunta->delete();

        return response()->json(['message' => 'Pregunta eliminada']);
    }

    // ✅ NUEVO MÉTODO: Obtener pregunta completa
    public function verCompleta($id)
    {
        $pregunta = Pregunta::with([
            'usuario',
            'rangoEdad',
            'dificultad',
            'contenidoPregunta',
            'respuestas',
            'explicacionRespuesta'
        ])->findOrFail($id);

        // Separar contenido por sección
        $explicacion = $pregunta->contenidoPregunta->where('seccion', 'explicacion')->values();
        $enunciado = $pregunta->contenidoPregunta->where('seccion', 'pregunta')->values();

        return response()->json([
            'id' => $pregunta->id,
            'titulo' => $pregunta->titulo,
            'descripcion' => $pregunta->descripcion,
            'usuario' => $pregunta->usuario,
            'rango_edad' => $pregunta->rangoEdad,
            'dificultad' => $pregunta->dificultad,
            'explicacion' => $explicacion,
            'pregunta' => $enunciado,
            'respuestas' => $pregunta->respuestas,
            'explicacion_respuesta' => $pregunta->explicacionRespuesta
        ]);
    }
    public function eliminarCompleta($id)
    {
        $pregunta = Pregunta::with([
            'contenidoPregunta',
            'respuestas',
            'explicacionRespuesta'
        ])->findOrFail($id);

        // Eliminar relaciones hijas
        $pregunta->contenidoPregunta()->delete();
        $pregunta->respuestas()->delete();
        $pregunta->explicacionRespuesta()->delete();

        // Eliminar la pregunta principal
        $pregunta->delete();

        return response()->json(['message' => 'Pregunta y sus contenidos eliminados correctamente']);
    }
}
