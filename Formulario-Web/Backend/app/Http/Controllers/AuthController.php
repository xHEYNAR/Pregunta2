<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Usuario;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\JWTException;

class AuthController extends Controller
{
    /**
     * Iniciar sesión y obtener token JWT
     */
    public function login(Request $request)
    {   
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    if (!$token = JWTAuth::attempt($credentials)) {
        return response()->json(['error' => 'Credenciales inválidas'], 401);
    }

    $user = JWTAuth::user();

    return response()->json([
        'usuario' => [
            'id' => $user->id,
            'nombre' => $user->name,
            'rol' => $user->rol,
            'email' => $user->email,
        ],
        'token' => $token
    ]);
    }


    /**
     * Cerrar sesión e invalidar el token actual
     */
    public function logout()
    {
        try {
            JWTAuth::invalidate(JWTAuth::getToken());

            return response()->json(['message' => 'Sesión cerrada']);
        } catch (JWTException $e) {
            return response()->json(['error' => 'Token inválido o ausente'], 401);
        }
    }

    /**
     * Obtener los datos del usuario autenticado
     */
    public function me()
    {
        try {
            $usuario = JWTAuth::parseToken()->authenticate();
            return response()->json($usuario);
        } catch (JWTException $e) {
            return response()->json(['error' => 'Token inválido o expirado'], 401);
        }
    }
}
