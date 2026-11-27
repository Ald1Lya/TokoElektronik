<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\kategori;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;


class KategoriController extends Controller
{

 public function index(){
        $kategoris = Kategori::withCount('produk')
                ->latest()
                ->paginate(5);

            return response()->json([
                'success' => true,
                'message' => 'List Data Kategori',
                'data'    => $kategoris
            ]);
    }


    public function store(Request $request)
    {
        $validated= $request->validate([
            'name' => 'required|string|max:255|unique:kategoris,name',
            'deskripsi' => 'nullable|string'
        ]);

        $kategori = Kategori::create($validated);

            
        return response()->json([
            'massage' => 'Kategori Berhasil Ditambah',
            'data' => $kategori,
        ], 201);
    }


// untuk nampilin data ke vue misal untuk edit
public function show($id)
{
    $kategori = Kategori::find($id);

    if (!$kategori) {
        return response()->json(['message' => 'Data kategori tidak ditemukan'], 404);
    }

    return response()->json(['data' => $kategori]);
}



    public function update(Request $request, kategori $kategori)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:kategoris,name,'. $kategori->id,
            'deskripsi' => 'nullable|string',
        ]);

        $kategori->update($validated);

        return response()->json([
            'massage'=> 'Kategori Berhasil DI Ubah',
            'data' => $kategori,
        ]);
    }


    public function destroy(kategori $kategori)
    {
        $kategori->delete();
        return response()->json(['massage'=>'Kategori Berhasil DIhapus']);
    }
}
