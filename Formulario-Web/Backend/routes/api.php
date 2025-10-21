<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UsuarioController;
use App\Http\Controllers\RangoEdadController;
use App\Http\Controllers\DificultadController;
use App\Http\Controllers\PreguntaController;
use App\Http\Controllers\ContenidoPreguntaController;
use App\Http\Controllers\RespuestaController;
use App\Http\Controllers\ExplicacionRespuestaController;

// rutas publicas
Route::post('/login', [AuthController::class, 'login']);
Route::apiResource('usuarios', UsuarioController::class);


//RUTAS PARA USUARIOS AUTENTICADOS
Route::middleware('auth:api')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});


//RUTAS SOLO PARA PROFESORES AUTENTICADOS
Route::middleware(['auth:api', 'rol:profesor'])->group(function () {
    Route::apiResource('preguntas', PreguntaController::class);
    Route::apiResource('contenido-pregunta', ContenidoPreguntaController::class);
    Route::apiResource('respuestas', RespuestaController::class);
    Route::apiResource('explicacion-respuesta', ExplicacionRespuestaController::class);
    Route::delete('preguntas-completas/{id}', [PreguntaController::class, 'eliminarCompleta']);
    Route::get('preguntas-completas/{id}', [PreguntaController::class, 'verCompleta']);
});

//RUTAS PARA PROFESOR Y ADMIN
Route::middleware(['auth:api', 'rol:admin,profesor'])->group(function () {
    Route::apiResource('rangos-edad', RangoEdadController::class);
    Route::apiResource('dificultades', DificultadController::class);

});

