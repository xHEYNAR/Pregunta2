<?php

namespace App\Http\Controllers;

use App\Models\Usuario;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UsuarioController extends Controller
{
    public function index()
    {
        return response()->json(Usuario::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:100',
            'email' => 'required|email|unique:usuarios,email',
            'password' => 'required|min:6',
            'rol' => 'required|in:estudiante,profesor,admin',
        ]);

        $usuario = Usuario::create([
            'nombre' => trim($request->nombre),
            'email' => trim($request->email),
            'password_hash' => Hash::make($request->password),
            'rol' => strtolower(trim($request->rol)), // <- ✅ aquí el fix
        ]);

        return response()->json($usuario, 201);
    }

    public function show(Usuario $usuario)
    {
        return response()->json($usuario);
    }

    public function update(Request $request, Usuario $usuario)
    {
        $request->validate([
            'nombre' => 'required|string|max:100',
            'email' => 'required|email|unique:usuarios,email,' . $usuario->id,
            'rol' => 'required|in:estudiante,profesor,admin',
        ]);

        $usuario->update([
            'nombre' => trim($request->nombre),
            'email' => trim($request->email),
            'rol' => strtolower(trim($request->rol)), // <- ✅ también aquí
        ]);

        return response()->json($usuario);
    }

    public function destroy(Usuario $usuario)
    {
        $usuario->delete();
        return response()->json(['message' => 'Usuario eliminado']);
    }
}
