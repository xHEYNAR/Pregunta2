<?php

namespace App\Http\Controllers;

use App\Models\ContenidoPregunta;
use Illuminate\Http\Request;

class ContenidoPreguntaController extends Controller
{
    public function index()
    {
        return response()->json(
            ContenidoPregunta::with('pregunta')->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'pregunta_id' => 'required|exists:preguntas,id',
            'seccion' => 'required|in:pregunta,explicacion',
            'contenido' => 'required|string'
        ]);

        $contenido = ContenidoPregunta::create($validated);

        return response()->json($contenido, 201);
    }

    public function show(ContenidoPregunta $contenidoPregunta)
    {
        return response()->json(
            $contenidoPregunta->load('pregunta')
        );
    }

    public function update(Request $request, ContenidoPregunta $contenidoPregunta)
    {
        $validated = $request->validate([
            'seccion' => 'sometimes|in:pregunta,explicacion',
            'contenido' => 'sometimes|string'
        ]);

        $contenidoPregunta->update($validated);

        return response()->json($contenidoPregunta);
    }

    public function destroy(ContenidoPregunta $contenidoPregunta)
    {
        $contenidoPregunta->delete();

        return response()->json(['message' => 'Contenido eliminado']);
    }
}
