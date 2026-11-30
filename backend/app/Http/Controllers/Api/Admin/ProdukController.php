<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Produk;
use App\Models\Brand;
use App\Models\Kategori;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;

class ProdukController extends Controller
{
public function index(Request $request)
{
    $search = $request->query('search');
    $search = is_string($search) ? mb_substr(trim($search), 0, 100) : '';

    $kategoriId = $request->query('kategori_id');
    $brandId = $request->query('brand_id');

    $produk = Produk::query()
        ->with(['kategori', 'brand'])
        ->when($search !== '', function (Builder $query) use ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhereHas('kategori', function (Builder $qk) use ($search) {
                      $qk->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('brand', function (Builder $qb) use ($search) {
                      $qb->where('name', 'like', "%{$search}%");
                  });
            });
        })
        ->when($brandId, fn (Builder $q) => $q->where('brand_id', $brandId))
        ->when($kategoriId, fn (Builder $q) => $q->where('kategori_id', $kategoriId))
        ->latest()
        ->paginate(5);

    return response()->json([
        'data' => $produk,
        'search' => $search,
    ]);
}

    
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'kategori_id' => ['required', 'exists:kategoris,id'],
            'brand_id' => ['required', 'exists:brands,id'],
            'harga' => ['required', 'numeric', 'min:0'],
            'stok' => ['required', 'integer', 'min:0'],
            'batas_stok' => ['required', 'integer', 'min:0'],
            'gambar' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
            'status' => ['required', 'in:aktif,nonaktif'],
              // 'sku' dihapus dari validasi karena dibuat otomatis
            'grade' => ['required', 'in:likenew,good,minus'],
            'deskripsi' => ['nullable', 'string', 'max:255'],
        ]);

        // Store Gambar dengan Handler WEbp 
        if ($request->hasFile('gambar')) {
            $path = $this->uploadWebp($request->file('gambar'));
            if (! $path) {
                return response()->json(['message' => 'Format gambar tidak didukung!'], 422);
            }
            $validated['gambar'] = $path;
        }

        // Store SKU Logic Dengan Handler Dibawah Logicnya
        // Generate SKU otomatis sebelum simpan
        $validated['sku'] = $this->generateSku(
            $validated['kategori_id'],
            $validated['brand_id'],
            $validated['grade']
        );

        $produk = Produk::create($validated);

        return response()->json([
            'message' => 'Produk Berhasil Ditambah',
            'data' => $produk->load('kategori','brand'),
        ], 201);
    }



    public function show($id): JsonResponse
    {
        $produk = Produk::with('kategori','brand')->find($id);

        if (! $produk) {
            return response()->json(['message' => 'Data produk tidak ditemukan'], 404);
        }

        return response()->json(['data' => $produk]);
    }



    public function update(Request $request, Produk $produk): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'kategori_id' => ['required', 'exists:kategoris,id'],
            'brand_id' => ['required', 'exists:brands,id'],
            'harga' => ['required', 'numeric', 'min:0'],
            'stok' => ['required', 'integer', 'min:0'],
            'batas_stok' => ['required', 'integer', 'min:0'],
            'gambar' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
            'status' => ['required', 'in:aktif,nonaktif'],
         // 'sku' dihapus dari validasi karena dibuat otomatis
            'grade' => ['required', 'in:likenew,good,minus'],
            'deskripsi' => ['nullable', 'string', 'max:255'],
        ]);

        if ($request->hasFile('gambar')) {
            $path = $this->uploadWebp($request->file('gambar'));
            if (! $path) {
                return response()->json(['message' => 'Format gambar tidak didukung!'], 422);
            }

            // Hapus gambar lama setelah gambar baru berhasil dikonversi
            if ($produk->gambar && Storage::disk('public')->exists($produk->gambar)) {
                Storage::disk('public')->delete($produk->gambar);
            }

            $validated['gambar'] = $path;
        } else {
            unset($validated['gambar']);
        }


        // Regenerate SKU hanya jika kategori, brand, atau grade berubah
        if (
            $produk->kategori_id != $validated['kategori_id'] ||
            $produk->brand_id != $validated['brand_id'] ||
            $produk->grade !== $validated['grade']
        ) {
            $validated['sku'] = $this->generateSku(
                $validated['kategori_id'],
                $validated['brand_id'],
                $validated['grade']
            );
        }


        $produk->update($validated);

        return response()->json([
            'message' => 'Produk Berhasil Diperbarui',
            'data' => $produk->load('kategori','brand'),
        ]);
    }

    
    public function destroy(Produk $produk): JsonResponse
    {
        if ($produk->gambar && Storage::disk('public')->exists($produk->gambar)) {
            Storage::disk('public')->delete($produk->gambar);
        }

        $produk->delete();

        return response()->json([
            'message' => 'Produk Berhasil Dihapus',
        ]);
    }



// HANDLER UNTUK KONVERSI GAMBAR KE WEBP
    private function uploadWebp(UploadedFile $file): ?string
    {
        $fileName = time() . '_' . Str::random(10) . '.webp';
        $destinationPath = storage_path('app/public/produk');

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

        return 'produk/' . $fileName;
    }


    // HANDLER GENERATE SKU OTOMATIS
    private function generateSku(int $kategoriId, int $brandId, string $grade): string
    {
        $kategori = Kategori::findOrFail($kategoriId);
        $brand = Brand::findOrFail($brandId);

        // Sesuaikan 'name' jika nama kolom di tabel kategoris/brand adalah 'nama'
        $hurufKategori = strtoupper(mb_substr(trim($kategori->name), 0, 1));
        $hurufBrand = strtoupper(mb_substr(trim($brand->name), 0, 1));
        $hurufGrade = strtoupper(mb_substr(trim($grade), 0, 1));

        // Format: Kategori-Brand-Grade (contoh: L-A-L)
        $prefix = "{$hurufKategori}-{$hurufBrand}-{$hurufGrade}";

        // Ambil SKU terakhir dengan prefix yang sama agar nomor urut tidak bentrok jika ada data dihapus
        $lastProduk = Produk::where('sku', 'like', "{$prefix}-%")
            ->orderByDesc('sku')
            ->first();

        $nextNumber = 1;
        if ($lastProduk) {
            $lastNumber = (int) Str::afterLast($lastProduk->sku, '-');
            $nextNumber = $lastNumber + 1;
        }

        return sprintf('%s-%03d', $prefix, $nextNumber);
    }



}