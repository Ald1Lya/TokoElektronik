<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// COntroller AUTH
use App\Http\Controllers\Api\Auth\AuthController;


// Controller Admin
use App\Http\Controllers\Api\Admin\BerandaController;
use App\Http\Controllers\Api\Admin\BrandController;
use App\Http\Controllers\Api\Admin\KategoriController;
use App\Http\Controllers\Api\Admin\ProdukController;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// TAMBAHKAN INI (Route Publik untuk dashboard-user.vue, tanpa login)
Route::get('/beranda', [BerandaController::class, 'index']);


Route::prefix('auth')->group(function(){
    Route::get('/check-admin', [AuthController::class, 'checkAdmin']); // <-- Endpoint cek ketersediaan admin
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});



Route::middleware('auth:sanctum')->prefix('admin')->group(function () {

    Route::apiResource('kategori', KategoriController::class);
    
    Route::apiResource('brand', BrandController::class);
    
    Route::apiResource('produk', ProdukController::class);
    
    Route::apiResource('beranda', BerandaController::class);
});