<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CreatorController;

// MEDIA - Public access
Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{medium}', [MediaController::class, 'show']);

// MEDIA - Creator only
Route::middleware(['auth:api', 'role:creator'])->group(function () {
    Route::post('/media', [MediaController::class, 'store']);
    Route::put('/media/{medium}', [MediaController::class, 'update']);
    Route::patch('/media/{medium}', [MediaController::class, 'update']);
    Route::delete('/media/{medium}', [MediaController::class, 'destroy']);
});

// MEMBERS - Modul 4
Route::apiResource('members', MemberController::class)
    ->only(['index', 'show']);

Route::post('/members/{member}/collection/{media}', [MemberController::class, 'attachMedia']);
Route::delete('/members/{member}/collection/{media}', [MemberController::class, 'detachMedia']);

// AUTHENTICATION - Modul 5
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

// CREATOR STUDIO
Route::middleware(['auth:api', 'role:creator'])->group(function () {
    Route::get('/creator/dashboard', [CreatorController::class, 'dashboard']);
    Route::post('/creator/upload', [CreatorController::class, 'upload']);
});
