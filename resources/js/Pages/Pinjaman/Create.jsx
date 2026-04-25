import AppLayout from '@/Layouts/AppLayout';
import Input from '@/Components/ui/Input';
import Select from '@/Components/ui/Select';
import Button from '@/Components/ui/Button';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function PinjamanCreate({ anggota, buku }) {
    const today = new Date().toISOString().split('T')[0];

    const { data, setData, post, processing, errors } = useForm({
        anggota_id:     '',
        buku_id:        '',
        tanggal_pinjam: today,
    });

    useEffect(() => {
        setData('tanggal_pinjam', today);
    }, []);

    const selectedBuku = buku.find((b) => b.id === parseInt(data.buku_id, 10));

    const submit = (e) => {
        e.preventDefault();
        post(route('pinjaman.store'));
    };

    return (
        <AppLayout>
            <Head title="Buat Peminjaman — Pustaka" />

            <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-gap-xl">
                <div className="w-full max-w-[520px]">
                    {/* Page title above card */}
                    <div className="mb-6 text-center">
                        <h2 className="font-display text-display text-text-primary">
                            Buat Peminjaman
                        </h2>
                        <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                            Catat peminjaman buku untuk anggota perpustakaan.
                        </p>
                    </div>

                    <div className="bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                        <div className="px-6 py-4 border-b border-border">
                            <h3 className="font-heading text-[15px] font-semibold text-text-primary">
                                Detail Peminjaman
                            </h3>
                        </div>

                        <form onSubmit={submit} className="p-6 flex flex-col gap-5">
                            <Select
                                label="Anggota"
                                name="anggota_id"
                                value={data.anggota_id}
                                placeholder="Pilih anggota..."
                                onChange={(e) => setData('anggota_id', e.target.value)}
                                error={errors.anggota_id}
                                required
                            >
                                {anggota.map((a) => (
                                    <option key={a.id} value={a.id}>
                                        {a.id_anggota} — {a.nama}
                                    </option>
                                ))}
                            </Select>

                            <Select
                                label="Buku"
                                name="buku_id"
                                value={data.buku_id}
                                placeholder="Pilih buku..."
                                onChange={(e) => setData('buku_id', e.target.value)}
                                error={errors.buku_id}
                                required
                            >
                                {buku.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.id_buku} — {b.judul_buku} (stok: {b.stock})
                                    </option>
                                ))}
                            </Select>

                            {selectedBuku?.stock === 1 && (
                                <div className="flex items-center gap-2 px-3 py-2.5 bg-amber-50 border border-amber-200 rounded-[6px] text-[13px] text-status-warning">
                                    <span className="material-symbols-outlined text-[16px]">warning</span>
                                    Stok buku ini hanya tersisa 1
                                </div>
                            )}

                            <Input
                                label="Tanggal Pinjam"
                                type="date"
                                name="tanggal_pinjam"
                                value={data.tanggal_pinjam}
                                max={today}
                                onChange={(e) => setData('tanggal_pinjam', e.target.value)}
                                error={errors.tanggal_pinjam}
                                required
                            />

                            <div className="pt-2 border-t border-border flex justify-end gap-3">
                                <Link href={route('pinjaman.index')}>
                                    <Button type="button" variant="secondary">
                                        Batal
                                    </Button>
                                </Link>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Menyimpan...' : 'Catat Peminjaman'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
