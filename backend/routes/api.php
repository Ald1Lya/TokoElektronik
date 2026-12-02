<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// COntroller AUTH
use App\Http\Controllers\Api\Auth\AuthController;


// Controller Admin
use App\Http\Controllers\Api\Admin\BerandaController;
use App\Http\Controllers\Api\Admin\BrandController;
use App\Http\Controllers\Api\Admin\KategoriController;
use App\Http\Controllers\Api\Admin\LaporanController;
use App\Http\Controllers\Api\Admin\PemesananAdminController;
use App\Http\Controllers\Api\Admin\ProdukController;


// COntroller User 
use App\Http\Controllers\Api\User\PemesananController;



Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


// TAMBAHKAN Routeuntuk Public User Bukan Admin dan Untuk narik data only read 
Route::get('/beranda', [BerandaController::class, 'index']);
Route::get('/produk', [ProdukController::class, 'index']);
Route::get('/brand', [BrandController::class, 'index']);


Route::prefix('auth')->group(function(){
    Route::get('/check-admin', [AuthController::class, 'checkAdmin']); // <-- Endpoint cek ketersediaan admin
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
});


// APi Untuk Admin
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {

    Route::apiResource('kategori', KategoriController::class);
    
    Route::apiResource('brand', BrandController::class);
    
    Route::apiResource('produk', ProdukController::class);
    
    Route::apiResource('beranda', BerandaController::class);

    Route::apiResource('laporan', LaporanController::class);

    Route::apiResource('pemesanan', PemesananAdminController::class);
});



// API Untuk User
Route::middleware('auth:sanctum')->prefix('user')->group(function(){
   
Route::apiResource('pemesanan', PemesananController::class);

});