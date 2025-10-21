<?php

namespace App\Http\Controllers;

use App\Models\Dificultad;
use Illuminate\Http\Request;

class DificultadController extends Controller
{
    public function index()
    {
        return response()->json(Dificultad::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:50',
            'nivel' => 'required|string|max:50|unique:dificultades,nivel',
        ]);

        $dificultad = Dificultad::create($validated);

        return response()->json($dificultad, 201);
    }

    public function show(Dificultad $dificultad)
    {
        return response()->json($dificultad);
    }

    public function update(Request $request, Dificultad $dificultad)
    {
        $validated = $request->validate([
            'nombre' => 'sometimes|required|string|max:50',
            'nivel' => 'sometimes|required|string|max:50|unique:dificultades,nivel,' . $dificultad->id,
        ]);

        $dificultad->update($validated);

        return response()->json($dificultad);
    }

    public function destroy(Dificultad $dificultad)
    {
        $dificultad->delete();

        return response()->json(['message' => 'Dificultad eliminada']);
    }
}
