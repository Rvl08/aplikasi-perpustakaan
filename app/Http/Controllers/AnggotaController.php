<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAnggotaRequest;
use App\Http\Requests\UpdateAnggotaRequest;
use App\Models\Anggota;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AnggotaController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Anggota/Index', [
            'anggota' => Anggota::latest()->paginate(15),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Anggota/Form');
    }

    public function store(StoreAnggotaRequest $request): RedirectResponse
    {
        Anggota::create($request->validated());

        return redirect()->route('anggota.index')
            ->with('success', 'Anggota berhasil ditambahkan.');
    }

    public function edit(Anggota $anggota): Response
    {
        return Inertia::render('Anggota/Form', [
            'anggota' => [
                'id'              => $anggota->id,
                'id_anggota'      => $anggota->id_anggota,
                'nama'            => $anggota->nama,
                'tanggal_lahir'   => $anggota->tanggal_lahir?->format('Y-m-d'),
                'buku_dipinjam'   => $anggota->buku_dipinjam,
            ],
        ]);
    }

    public function update(UpdateAnggotaRequest $request, Anggota $anggota): RedirectResponse
    {
        $anggota->update($request->validated());

        return redirect()->route('anggota.index')
            ->with('success', 'Data anggota berhasil diperbarui.');
    }

    public function destroy(Anggota $anggota): RedirectResponse
    {
        if ($anggota->pinjaman()->exists()) {
            return redirect()->route('anggota.index')
                ->with('error', 'Anggota tidak dapat dihapus karena memiliki riwayat peminjaman.');
        }

        $anggota->delete();

        return redirect()->route('anggota.index')
            ->with('success', 'Anggota berhasil dihapus.');
    }
}
