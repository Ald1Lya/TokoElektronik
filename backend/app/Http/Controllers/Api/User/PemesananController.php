<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\pemesanan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PemesananController extends Controller
{
public function index(Request $request)
{
    $search = $request->query('search');
    $search = is_string($search) ? mb_substr(trim($search), 0, 100) : '';

    $produkId = $request->query('produk_id');

    $pemesanan = pemesanan::query()
        ->with(['produk'])
        ->where('user_id', Auth::id())
        ->when($search !== '', function (Builder $query) use ($search) {
            $query->where(function (Builder $q) use ($search) {
                $q->whereHas('produk', function (Builder $qp) use ($search) {
                    $qp->where('name', 'like', "%{$search}%");
                })
                  ->orWhere('no_admin', 'like', "%{$search}%");
            });
        })
        ->when($produkId, fn (Builder $q) => $q->where('produk_id', $produkId))
        ->latest()
        ->paginate(5);

    return response()->json([
        'data' => $pemesanan,
        'search' => $search,
    ]);
}

    // HANDLER CREATE: opsi yang dipakai form pemesanan
    public function create(): JsonResponse
    {
        return response()->json([
            'data' => [
                'opsi' => ['tukar_tambah'], // null = tidak tukar tambah
                'status' => ['pending', 'batal', 'konfirmasi'],
                'gambar' => ['gambar1', 'gambar2', 'gambar3'],
                'nohp' => 'wajib diisi jika opsi = tukar_tambah',
                'keterangan' => 'gambar1/2/3 wajib diupload jika opsi = tukar_tambah',
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'produk_id' => ['required', 'exists:produks,id'],
            'opsi' => ['nullable', 'in:tukar_tambah'],
            'nohp' => ['nullable', 'string', 'max:20', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah')],
            'gambar1' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah')],
            'gambar2' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah')],
            'gambar3' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah')],
        ]);

        $validated['opsi'] = $validated['opsi'] ?? null;

        // Store Gambar dengan Handler WebP (hanya dipakai untuk tukar tambah)
        foreach (['gambar1', 'gambar2', 'gambar3'] as $field) {
            if ($validated['opsi'] === 'tukar_tambah' && $request->hasFile($field)) {
                $path = $this->uploadWebp($request->file($field));
                if (! $path) {
                    return response()->json(['message' => 'Format gambar tidak didukung!'], 422);
                }
                $validated[$field] = $path;
            } else {
                $validated[$field] = null;
            }
        }

        // user_id dan status tidak diambil dari request
        $validated['user_id'] = Auth::id();
        $validated['status'] = 'pending';
        // no_admin sengaja tidak diset: kolom nullable, nanti diisi admin

        if ($validated['opsi'] === null) {
            $validated['nohp'] = null;
        }

        $pemesanan = pemesanan::create($validated);

        return response()->json([
            'message' => 'Pemesanan Berhasil Ditambah',
            'data' => $pemesanan->load('produk'),
        ], 201);
    }

    public function show($id): JsonResponse
    {
        $pemesanan = pemesanan::with('produk')->find($id);

        if (! $pemesanan) {
            return response()->json(['message' => 'Data pemesanan tidak ditemukan'], 404);
        }

        $this->pastikanPemilik($pemesanan);

        return response()->json(['data' => $pemesanan]);
    }

    // HANDLER EDIT: data pemesanan + opsi untuk form edit
    public function edit($id): JsonResponse
    {
        $pemesanan = pemesanan::with('produk')->find($id);

        if (! $pemesanan) {
            return response()->json(['message' => 'Data pemesanan tidak ditemukan'], 404);
        }

        $this->pastikanPemilik($pemesanan);

        return response()->json([
            'data' => [
                'pemesanan' => $pemesanan,
                'opsi' => ['tukar_tambah'], // null = tidak tukar tambah
                'status' => ['pending', 'batal', 'konfirmasi'],
                'gambar' => ['gambar1', 'gambar2', 'gambar3'],
                'nohp' => 'wajib diisi jika opsi = tukar_tambah',
                'keterangan' => 'gambar1/2/3 wajib diupload jika opsi = tukar_tambah',
            ],
        ]);
    }

    public function update(Request $request, pemesanan $pemesanan): JsonResponse
    {
        $this->pastikanPemilik($pemesanan);

        abort_if(
            $pemesanan->status !== 'pending',
            422,
            'Pesanan yang sudah diproses tidak dapat diubah.'
        );

        $validated = $request->validate([
            'opsi' => ['sometimes', 'nullable', 'in:tukar_tambah'],
            'nohp' => ['sometimes', 'nullable', 'string', 'max:20', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah')],
            'status' => ['sometimes', 'in:pending,batal,konfirmasi'],
            'gambar1' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah' && $pemesanan->opsi !== 'tukar_tambah')],
            'gambar2' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah' && $pemesanan->opsi !== 'tukar_tambah')],
            'gambar3' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048', Rule::requiredIf(fn () => $request->input('opsi') === 'tukar_tambah' && $pemesanan->opsi !== 'tukar_tambah')],
        ]);

        if (isset($validated['status']) && $validated['status'] === 'konfirmasi') {
            return response()->json(['message' => 'Status konfirmasi hanya bisa diubah admin!'], 403);
        }

        if (array_key_exists('opsi', $validated)) {
            $validated['opsi'] = $validated['opsi'] ?? null;
        }

        $opsiSekarang = array_key_exists('opsi', $validated)
            ? $validated['opsi']
            : $pemesanan->opsi;

        if ($opsiSekarang === null) {
            $validated['nohp'] = null;
        } elseif (blank($validated['nohp'] ?? $pemesanan->nohp)) {
            return response()->json(['message' => 'No. HP wajib diisi untuk tukar tambah.'], 422);
        }

        foreach (['gambar1', 'gambar2', 'gambar3'] as $field) {
            if ($opsiSekarang === null) {
                // Hapus sisa gambar lama saat user beralih ke beli biasa
                if ($pemesanan->{$field} && Storage::disk('public')->exists($pemesanan->{$field})) {
                    Storage::disk('public')->delete($pemesanan->{$field});
                }

                $validated[$field] = null;
                continue;
            }

            if ($request->hasFile($field)) {
                $path = $this->uploadWebp($request->file($field));
                if (! $path) {
                    return response()->json(['message' => 'Format gambar tidak didukung!'], 422);
                }

                // Hapus gambar lama setelah gambar baru berhasil dikonversi
                if ($pemesanan->{$field} && Storage::disk('public')->exists($pemesanan->{$field})) {
                    Storage::disk('public')->delete($pemesanan->{$field});
                }

                $validated[$field] = $path;
            } else {
                unset($validated[$field]);
            }
        }

        $pemesanan->update($validated);

        return response()->json([
            'message' => 'Pemesanan Berhasil Diperbarui',
            'data' => $pemesanan->load('produk'),
        ]);
    }

    public function destroy(pemesanan $pemesanan): JsonResponse
    {
        $this->pastikanPemilik($pemesanan);

        abort_if(
            $pemesanan->status === 'konfirmasi',
            422,
            'Pesanan yang sudah dikonfirmasi tidak dapat dihapus.'
        );

        foreach (['gambar1', 'gambar2', 'gambar3'] as $field) {
            if ($pemesanan->{$field} && Storage::disk('public')->exists($pemesanan->{$field})) {
                Storage::disk('public')->delete($pemesanan->{$field});
            }
        }

        $pemesanan->delete();

        return response()->json([
            'message' => 'Pemesanan Berhasil Dihapus',
        ]);
    }


// HANDLER UNTUK KONVERSI GAMBAR KE WEBP
    private function uploadWebp(UploadedFile $file): ?string
    {
        $fileName = time() . '_' . Str::random(10) . '.webp';
        $destinationPath = storage_path('app/public/pemesanan');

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

        return 'pemesanan/' . $fileName;
    }


    // HANDLER CEK KEPEMILIKAN PESANAN
    private function pastikanPemilik(pemesanan $pemesanan): void
    {
        abort_unless(
            (int) $pemesanan->user_id === (int) Auth::id(),
            403,
            'Anda tidak memiliki akses ke pesanan ini.'
        );
    }

}
