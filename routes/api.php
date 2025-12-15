<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\StudentController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// --- PERBAIKAN DI SINI ---
// Kita tambahkan ->name('api.') agar nama rutenya beda
// Jadi namanya nanti: 'api.students.index', 'api.students.store', dll.
Route::name('api.')->middleware('auth:sanctum')->group(function () {
    Route::apiResource('students', StudentController::class);
});