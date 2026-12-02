<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\laporan;
use App\Models\pemesanan;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PemesananAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $search = $request->query('search');
        $search = is_string($search) ? mb_substr(trim($search), 0, 100) : '';

        $status = $request->query('status');
        $status = in_array($status, ['pending', 'batal', 'konfirmasi'], true) ? $status : null;

        $pemesanan = pemesanan::query()
            ->with(['user:id,name,email', 'produk:id,name,harga,gambar'])
            ->when($search !== '', function (Builder $query) use ($search) {
                $query->where(function (Builder $q) use ($search) {
                    $q->whereHas('user', function (Builder $qu) use ($search) {
                        $qu->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    })
                        ->orWhereHas('produk', function (Builder $qp) use ($search) {
                            $qp->where('name', 'like', "%{$search}%");
                        })
                        ->orWhere('no_admin', 'like', "%{$search}%");
                });
            })
            ->when($status, fn (Builder $q) => $q->where('status', $status))
            ->orderByDesc('created_at')
            ->paginate(10)
            ->withQueryString();

        return response()->json([
            'data' => $pemesanan,
            'filter' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function update(Request $request, pemesanan $pemesanan): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:batal,konfirmasi'],
            'no_admin' => ['required_if:status,konfirmasi', 'nullable', 'string', 'max:100'],
        ]);

        if ($pemesanan->status !== 'pending') {
            return response()->json(['message' => 'Pesanan yang sudah diproses tidak dapat diubah.'], 422);
        }

        $pemesanan->load('produk');

        DB::transaction(function () use ($validated, $pemesanan) {
            $pemesanan->update([
                'status' => $validated['status'],
                'no_admin' => $validated['no_admin'] ?? $pemesanan->no_admin,
            ]);

            if ($validated['status'] === 'konfirmasi') {
                $laporan = laporan::firstOrCreate(
                    ['tanggal' => $pemesanan->created_at->toDateString()],
                    ['total_pesanan' => 0, 'total_omzet' => 0]
                );

                $laporan->increment('total_pesanan');
                $laporan->increment('total_omzet', (int) $pemesanan->produk->harga);
            }
        });

        return response()->json([
            'message' => 'Status pemesanan berhasil diperbarui.',
            'data' => $pemesanan->load(['user:id,name,email', 'produk:id,name,harga,gambar']),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        return $this->tidakDidukung('Admin tidak membuat pesanan dari halaman ini.');
    }

    public function show(pemesanan $pemesanan): JsonResponse
    {
        return response()->json([
            'data' => $pemesanan->load(['user:id,name,email', 'produk:id,name,harga,gambar']),
        ]);
    }

    public function destroy(pemesanan $pemesanan): JsonResponse
    {
        return $this->tidakDidukung('Pesanan tidak dihapus dari halaman ini.');
    }

    private function tidakDidukung(string $message): JsonResponse
    {
        return response()->json(['message' => $message], 405);
    }
}
