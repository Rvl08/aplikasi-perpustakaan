<?php

namespace App\Http\Controllers;

use App\Enums\StatusPinjaman;
use App\Http\Requests\StorePinjamanRequest;
use App\Models\Anggota;
use App\Models\Buku;
use App\Models\Pinjaman;
use App\Services\PinjamanService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PinjamanController extends Controller
{
    public function __construct(private readonly PinjamanService $service) {}

    public function index(Request $request): Response
    {
        $query = Pinjaman::latest('tanggal_pinjam');

        if ($request->filled('status') && StatusPinjaman::tryFrom($request->status)) {
            $query->where('status', $request->status);
        }

        return Inertia::render('Pinjaman/Index', [
            'pinjaman'     => $query->paginate(15)->withQueryString(),
            'activeStatus' => $request->status,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Pinjaman/Create', [
            'anggota' => Anggota::orderBy('nama')->get(['id', 'id_anggota', 'nama']),
            'buku'    => Buku::where('stock', '>', 0)
                ->orderBy('judul_buku')
                ->get(['id', 'id_buku', 'judul_buku', 'stock']),
        ]);
    }

    public function store(StorePinjamanRequest $request): RedirectResponse
    {
        $this->service->pinjam($request->validated());

        return redirect()->route('pinjaman.index')
            ->with('success', 'Peminjaman berhasil dicatat.');
    }

    public function kembalikan(Pinjaman $pinjaman): Response
    {
        return Inertia::render('Pinjaman/Pengembalian', [
            'pinjaman' => $pinjaman,
        ]);
    }

    public function konfirmasiKembalikan(Pinjaman $pinjaman): RedirectResponse
    {
        $this->service->kembalikan($pinjaman);

        return redirect()->route('pinjaman.index')
            ->with('success', 'Buku berhasil dikembalikan.');
    }
}
