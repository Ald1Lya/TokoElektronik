<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Beranda;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BerandaController extends Controller
{
    public function index()
    {
        // Mengambil 1 data beranda pertama
        $beranda = Beranda::first();

        return response()->json([
            'success' => true,
            'message' => 'Data Beranda',
            'data'    => $beranda
        ]);
    }

    // Bisa dipakai sekaligus untuk Simpan Baru & Update (karena datanya cuma 1 baris)
    public function store(Request $request)
    {
        $validated = $request->validate([
            'bannerjudul'    => 'nullable|string|max:255',
            'bannerparagraf' => 'nullable|string|max:255',
            'background'       => 'image|mimes:jpeg,png,jpg,webp',
            'gambar'         => 'nullable|array|max:3', // Maksimal 3 foto
            'gambar.*'       => 'image|mimes:jpeg,png,jpg,webp',
            'sistemgrading1' => 'nullable|string|max:255',
            'sistemgrading2' => 'nullable|string|max:255',
            'sistemgrading3' => 'nullable|string|max:255',
            'testimoni1'     => 'nullable|string|max:255',
            'testimoni2'     => 'nullable|string|max:255',
            'testimoni3'     => 'nullable|string|max:255',
        ]);

        // Ambil data lama jika sudah ada (untuk menghapus gambar lama saat diganti)
        $berandaLama = Beranda::find(1);


        // 1. Proses 1 Gambar Background (Single)
        if ($request->hasFile('background')) {
            if ($berandaLama && $berandaLama->background) {
                Storage::disk('public')->delete($berandaLama->background);
            }

            $bgPath = $this->uploadWebp($request->file('background'));
            if (! $bgPath) {
                return response()->json(['message' => 'Format gambar background tidak didukung!'], 422);
            }
            $validated['background'] = $bgPath;
        }

        // 2. Proses Maksimal 3 Gambar (Array)
        if ($request->hasFile('gambar')) {
            // Hapus file gambar lama dari storage jika ada
            if ($berandaLama && is_array($berandaLama->gambar)) {
                foreach ($berandaLama->gambar as $oldFile) {
                    Storage::disk('public')->delete($oldFile);
                }
            }

            $paths = [];
            foreach ($request->file('gambar') as $file) {
                $path = $this->uploadWebp($file);
                if (! $path) {
                    return response()->json(['message' => 'Salah satu format gambar tidak didukung!'], 422);
                }
                $paths[] = $path;
            }
            $validated['gambar'] = $paths;
        }

        // Selalu simpan/timpa di ID = 1
        $beranda = Beranda::updateOrCreate(
            ['id' => 1],
            $validated
        );

        return response()->json([
            'success' => true,
            'message' => 'Beranda Berhasil Diperbarui',
            'data'    => $beranda
        ]);

    }

    public function show($id)
    {
        $beranda = Beranda::find($id);

        if (! $beranda) {
            return response()->json(['message' => 'Data beranda tidak ditemukan'], 404);
        }

        return response()->json(['data' => $beranda]);
    }






    private function uploadWebp(UploadedFile $file): ?string
    {
        $fileName = time() . '_' . Str::random(10) . '.webp';
        $destinationPath = storage_path('app/public/beranda');

        if (! file_exists($destinationPath)) {
            mkdir($destinationPath, 0755, true);
        }

        $imageType = strtolower($file->getClientOriginalExtension());

        switch ($imageType) {
            case 'jpeg':
            case 'jpg':
                $imageResource = imagecreatefromjpeg($file->getRealPath());
                break;
            case 'png':
                $imageResource = imagecreatefrompng($file->getRealPath());
                imagepalettetotruecolor($imageResource);
                imagealphablending($imageResource, true);
                imagesavealpha($imageResource, true);
                break;
            case 'webp':
                $imageResource = imagecreatefromwebp($file->getRealPath());
                break;
            default:
                return null;
        }

        if (! $imageResource) {
            return null;
        }

        imagewebp($imageResource, $destinationPath . '/' . $fileName, 80);
        imagedestroy($imageResource);

        return 'beranda/' . $fileName; // Sudah disesuaikan dengan folder beranda
    }
}
