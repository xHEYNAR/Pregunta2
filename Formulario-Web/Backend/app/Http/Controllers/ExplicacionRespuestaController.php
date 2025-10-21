<?php

namespace App\Http\Controllers;

use App\Models\ExplicacionRespuesta;
use Illuminate\Http\Request;

class ExplicacionRespuestaController extends Controller
{
    // Obtener todas las explicaciones
    public function index()
    {
        return response()->json(ExplicacionRespuesta::all());
    }

    // Crear una nueva explicación
    public function store(Request $request)
    {
        $request->validate([
            'pregunta_id' => 'required|exists:preguntas,id',
            'contenido' => 'required|string',
        ]);

        $explicacion = ExplicacionRespuesta::create([
            'pregunta_id' => $request->pregunta_id,
            'contenido' => $request->contenido,
        ]);

        return response()->json($explicacion, 201);
    }

    // Mostrar una explicación específica
    public function show($id)
    {
        $explicacion = ExplicacionRespuesta::find($id);

        if (!$explicacion) {
            return response()->json(['message' => 'Explicación no encontrada'], 404);
        }

        return response()->json($explicacion);
    }

    // Actualizar una explicación existente
    public function update(Request $request, $id)
    {
        $explicacion = ExplicacionRespuesta::find($id);

        if (!$explicacion) {
            return response()->json(['message' => 'Explicación no encontrada'], 404);
        }

        $request->validate([
            'contenido' => 'required|string',
        ]);

        $explicacion->update([
            'contenido' => $request->contenido,
        ]);

        return response()->json($explicacion);
    }

    // Eliminar una explicación
    public function destroy($id)
    {
        $explicacion = ExplicacionRespuesta::find($id);

        if (!$explicacion) {
            return response()->json(['message' => 'Explicación no encontrada'], 404);
        }

        $explicacion->delete();

        return response()->json(['message' => 'Explicación eliminada']);
    }
}
