<?php

namespace App\Http\Controllers;

use App\Models\RangoEdad;
use Illuminate\Http\Request;

class RangoEdadController extends Controller
{
    public function index()
    {
        return response()->json(RangoEdad::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'edad_minima' => 'required|integer|min:0',
            'edad_maxima' => 'required|integer|gte:edad_minima',
            'descripcion' => 'required|string|max:50'
        ]);

        $rango = RangoEdad::create($validated);

        return response()->json($rango, 201);
    }

    public function show(RangoEdad $rangos_edad)
    {
        return response()->json($rangos_edad);
    }

    public function update(Request $request, RangoEdad $rangos_edad)
    {
        $validated = $request->validate([
            'edad_minima' => 'sometimes|required|integer|min:0',
            'edad_maxima' => 'sometimes|required|integer|gte:edad_minima',
            'descripcion' => 'sometimes|required|string|max:50'
        ]);

        $rangos_edad->update($validated);

        return response()->json($rangos_edad);
    }

    public function destroy(RangoEdad $rangos_edad)
    {
        $rangos_edad->delete();

        return response()->json(['message' => 'Rango eliminado']);
    }
}
