<?php

namespace App\Http\Controllers;

use App\Models\Respuesta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class RespuestaController extends Controller
{
    public function index()
    {
        return response()->json(Respuesta::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'pregunta_id'      => 'required|exists:preguntas,id',
            'imagen'           => 'nullable|image|max:2048',
            'es_secuencia'     => 'required|boolean',
            'transformaciones' => 'nullable|array', // debe ser array de strings
        ]);

        $imagenUrl = null;
        if ($request->hasFile('imagen')) {
            $ruta = $request->file('imagen')->store('respuestas', 'public');
            $imagenUrl = Storage::url($ruta);
        }

        $respuesta = Respuesta::create([
            'pregunta_id'      => $request->pregunta_id,
            'imagen_url'       => $imagenUrl,
            'es_secuencia'     => $request->es_secuencia,
            'transformaciones' => $request->transformaciones ?? [],
        ]);

        return response()->json($respuesta, 201);
    }

    public function show($id)
    {
        return response()->json(Respuesta::findOrFail($id));
    }

    public function update(Request $request, Respuesta $respuesta)
    {
        $request->validate([
            'imagen'           => 'nullable|image|max:2048',
            'es_secuencia'     => 'boolean',
            'transformaciones' => 'nullable|array',
        ]);

        if ($request->hasFile('imagen')) {
            if ($respuesta->imagen_url) {
                $oldPath = str_replace('/storage/', '', $respuesta->imagen_url);
                Storage::disk('public')->delete($oldPath);
            }
            $ruta = $request->file('imagen')->store('respuestas', 'public');
            $respuesta->imagen_url = Storage::url($ruta);
        }

        if ($request->has('es_secuencia')) {
            $respuesta->es_secuencia = $request->es_secuencia;
        }

        if ($request->has('transformaciones')) {
            $respuesta->transformaciones = $request->transformaciones;
        }

        $respuesta->save();

        return response()->json($respuesta);
    }

    public function destroy(Respuesta $respuesta)
    {
        if ($respuesta->imagen_url) {
            $oldPath = str_replace('/storage/', '', $respuesta->imagen_url);
            Storage::disk('public')->delete($oldPath);
        }

        $respuesta->delete();

        return response()->json(['message' => 'Respuesta eliminada']);
    }
}
