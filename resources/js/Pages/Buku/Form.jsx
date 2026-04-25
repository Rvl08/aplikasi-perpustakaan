import AppLayout from '@/Layouts/AppLayout';
import Input from '@/Components/ui/Input';
import Button from '@/Components/ui/Button';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function BukuForm({ buku }) {
    const isEdit = !!buku;

    const { data, setData, post, put, processing, errors } = useForm({
        judul_buku: '',
        penerbit:   '',
        dimensi:    '',
        stock:      0,
    });

    useEffect(() => {
        if (buku) {
            setData({
                judul_buku: buku.judul_buku ?? '',
                penerbit:   buku.penerbit   ?? '',
                dimensi:    buku.dimensi    ?? '',
                stock:      buku.stock      ?? 0,
            });
        }
    }, [buku]);

    const submit = (e) => {
        e.preventDefault();
        isEdit
            ? put(route('buku.update', buku.id))
            : post(route('buku.store'));
    };

    return (
        <AppLayout>
            <Head title={`${isEdit ? 'Edit' : 'Tambah'} Buku — Pustaka`} />

            <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-gap-xl">
                <div className="w-full max-w-[520px]">
                    {/* Page title above card */}
                    <div className="mb-6 text-center">
                        <h2 className="font-display text-display text-text-primary">
                            {isEdit ? 'Edit Buku' : 'Tambah Buku'}
                        </h2>
                        <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                            {isEdit
                                ? `Perbarui data untuk ${buku.judul_buku}`
                                : 'Tambahkan buku baru ke katalog perpustakaan.'}
                        </p>
                    </div>

                    <div className="bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                        <div className="px-6 py-4 border-b border-border">
                            <h3 className="font-heading text-[15px] font-semibold text-text-primary">
                                Informasi Buku
                            </h3>
                        </div>

                        <form onSubmit={submit} className="p-6 flex flex-col gap-5">
                            {isEdit && (
                                <div className="flex flex-col gap-gap-xs">
                                    <label className="font-body-sm text-[13px] font-medium text-text-muted">
                                        ID Buku
                                    </label>
                                    <div className="h-10 px-3 flex items-center bg-surface-subtle border border-border rounded-[6px] font-mono text-mono text-text-secondary">
                                        {buku.id_buku}
                                    </div>
                                </div>
                            )}

                            <Input
                                label="Judul Buku"
                                type="text"
                                name="judul_buku"
                                value={data.judul_buku}
                                placeholder="cth: Laskar Pelangi"
                                onChange={(e) => setData('judul_buku', e.target.value)}
                                error={errors.judul_buku}
                                required
                            />

                            <Input
                                label="Penerbit"
                                type="text"
                                name="penerbit"
                                value={data.penerbit}
                                placeholder="cth: Bentang Pustaka"
                                onChange={(e) => setData('penerbit', e.target.value)}
                                error={errors.penerbit}
                                required
                            />

                            <Input
                                label="Dimensi"
                                type="text"
                                name="dimensi"
                                value={data.dimensi}
                                placeholder="cth: 14 x 21 cm"
                                onChange={(e) => setData('dimensi', e.target.value)}
                                error={errors.dimensi}
                            />

                            <Input
                                label="Stok"
                                type="number"
                                name="stock"
                                value={data.stock}
                                min={0}
                                onChange={(e) => setData('stock', parseInt(e.target.value, 10) || 0)}
                                error={errors.stock}
                                required
                            />

                            <div className="pt-2 border-t border-border flex flex-col gap-3">
                                <div className="flex justify-end gap-3">
                                    <Link href={route('buku.index')}>
                                        <Button type="button" variant="secondary">
                                            Batal
                                        </Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Menyimpan...' : 'Simpan Buku'}
                                    </Button>
                                </div>
                                {!isEdit && (
                                    <p className="text-right font-body-sm text-[12px] text-text-muted">
                                        ID Buku akan dibuat otomatis oleh sistem.
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
