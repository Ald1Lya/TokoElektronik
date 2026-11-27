<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\brand;
use Illuminate\Http\Request;

class BrandController extends Controller
{

    public function index()
    {
        $brands = Brand::latest()->paginate(5);

        return response()->json([
            'success' => true,
            'message' => 'List Data Brand',
            'data'    => $brands
        ]);
    }



    public function store(Request $request)
    {
         $validated= $request->validate([
            'name' => 'required|string|max:255|unique:kategoris,name',
        ]);

        $brand = Brand::create($validated);

            
        return response()->json([
            'massage' => 'Brand Berhasil Ditambah',
            'data' => $brand,
        ], 201);
    }


    
    public function show($id)
    {
            $brand = Brand::find($id);

            if (!$brand) {
                return response()->json(['message' => 'Data kategori tidak ditemukan'], 404);
            }

            return response()->json(['data' => $brand]);
    }



    public function update(Request $request, brand $brand)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:kategoris,name,'. $brand->id,
            'deskripsi' => 'nullable|string',
        ]);

        $brand->update($validated);

        return response()->json([
            'massage'=> 'Kategori Berhasil DI Ubah',
            'data' => $brand,
        ]);
    }


    public function destroy(brand $brand)
    {
        $brand->delete();
        return response()->json(['massage'=>'Kategori Berhasil DIhapus']);
    }
}
