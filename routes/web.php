<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia; 

// HALAMAN DEPAN (Redirect ke Home)
Route::get('/', function () {
    return redirect()->route('home');
});

Route::middleware(['auth', 'verified'])->group(function () {
    
    // --- MENU BARU (TAMBAHKAN INI) ---
    Route::get('/home', function () {
        return Inertia::render('Home');
    })->name('home');

    Route::get('/about', function () {
        return Inertia::render('About');
    })->name('about');

    Route::get('/contact', function () {
        return Inertia::render('Contact');
    })->name('contact');
    // ---------------------------------

    // CRUD MAHASISWA
    Route::resource('students', StudentController::class);

    // PROFILE
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

// Rute sementara untuk bikin token API
Route::get('/create-token', function () {
    $user = \Illuminate\Support\Facades\Auth::user();
    if (!$user) {
        return "Anda harus login dulu di browser!";
    }
    // Hapus token lama biar bersih
    $user->tokens()->delete();
    // Buat token baru
    $token = $user->createToken('TokenPraktikum')->plainTextToken;
    
    return "Silakan copy Token ini ke Postman:<br><br><b>$token</b>";
})->middleware('auth');