<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\laporan;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'dari' => ['nullable', 'date'],
            'sampai' => ['nullable', 'date', ...($request->filled('dari') ? ['after_or_equal:dari'] : [])],
        ]);

        $dari = $validated['dari'] ?? null;
        $sampai = $validated['sampai'] ?? null;

        $base = laporan::query()
            ->when($dari, fn (Builder $q) => $q->whereDate('tanggal', '>=', $dari))
            ->when($sampai, fn (Builder $q) => $q->whereDate('tanggal', '<=', $sampai));

        $rataOmzet = (clone $base)->avg('total_omzet');

        $ringkasan = [
            'total_omzet' => (clone $base)->sum('total_omzet'),
            'total_pesanan' => (clone $base)->sum('total_pesanan'),
            'total_hari' => (clone $base)->count(),
            'rata_omzet' => $rataOmzet ? (int) round($rataOmzet) : 0,
        ];

        $laporan = (clone $base)
            ->orderByDesc('tanggal')
            ->paginate(10)
            ->withQueryString();

        return response()->json([
            'data' => $laporan,
            'summary' => $ringkasan,
            'filter' => [
                'dari' => $dari,
                'sampai' => $sampai,
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        return $this->tidakDidukung();
    }

    public function show(laporan $laporan): JsonResponse
    {
        return response()->json(['data' => $laporan]);
    }

    public function update(Request $request, laporan $laporan): JsonResponse
    {
        return $this->tidakDidukung();
    }

    public function destroy(laporan $laporan): JsonResponse
    {
        return $this->tidakDidukung();
    }

    private function tidakDidukung(): JsonResponse
    {
        return response()->json(['message' => 'Laporan hanya dapat dibaca.'], 405);
    }
}
