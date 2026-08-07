<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\AboutController;
use App\Http\Controllers\PrivacyController;

/*
|--------------------------------------------------------------------------
| Language Switcher
|--------------------------------------------------------------------------
*/
Route::get('/locale/{lang}', function (string $lang) {
    $allowed = ['en', 'id'];
    if (in_array($lang, $allowed)) {
        session(['locale' => $lang]);
    }
    return redirect()->back()->withInput();
})->name('locale.switch');

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [AboutController::class, 'index'])->name('about');
Route::get('/privacy', [PrivacyController::class, 'index'])->name('privacy');
