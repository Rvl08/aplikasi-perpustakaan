import AppLayout from '@/Layouts/AppLayout';
import Input from '@/Components/ui/Input';
import Button from '@/Components/ui/Button';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AnggotaForm() {
    // Baca langsung dari Inertia page store — lebih reliabel daripada component prop
    const { anggota } = usePage().props;
    const isEdit = !!anggota?.id;

    const [data, setData] = useState({
        nama:          anggota?.nama          ?? '',
        tanggal_lahir: anggota?.tanggal_lahir ?? '',
    });
    const [errors, setErrors]       = useState({});
    const [processing, setProcessing] = useState(false);

    const handleChange = (field) => (e) => {
        setData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const submit = (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        const method = isEdit ? 'put' : 'post';
        const url    = isEdit
            ? route('anggota.update', anggota.id)
            : route('anggota.store');

        router[method](url, data, {
            onError:  (errs) => { setErrors(errs); setProcessing(false); },
            onFinish: ()     => setProcessing(false),
        });
    };

    return (
        <AppLayout>
            <Head title={`${isEdit ? 'Edit' : 'Tambah'} Anggota — Pustaka`} />

            <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-gap-xl">
                <div className="w-full max-w-[520px]">
                    <div className="mb-6 text-center">
                        <h2 className="font-display text-display text-text-primary">
                            {isEdit ? 'Edit Anggota' : 'Tambah Anggota'}
                        </h2>
                        <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                            {isEdit
                                ? `Perbarui data untuk ${anggota.nama}`
                                : 'Daftarkan anggota baru ke perpustakaan.'}
                        </p>
                    </div>

                    <div className="bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                        <div className="px-6 py-4 border-b border-border">
                            <h3 className="font-heading text-[15px] font-semibold text-text-primary">
                                Informasi Anggota
                            </h3>
                        </div>

                        <form onSubmit={submit} className="p-6 flex flex-col gap-5">
                            {isEdit && (
                                <div className="flex flex-col gap-gap-xs">
                                    <label className="font-body-sm text-[13px] font-medium text-text-muted">
                                        ID Anggota
                                    </label>
                                    <div className="h-10 px-3 flex items-center bg-surface-subtle border border-border rounded-[6px] font-mono text-mono text-text-secondary">
                                        {anggota.id_anggota}
                                    </div>
                                </div>
                            )}

                            <Input
                                label="Nama Lengkap"
                                type="text"
                                name="nama"
                                value={data.nama}
                                placeholder="cth: Budi Santoso"
                                onChange={handleChange('nama')}
                                error={errors.nama}
                                required
                            />

                            <Input
                                label="Tanggal Lahir"
                                type="date"
                                name="tanggal_lahir"
                                value={data.tanggal_lahir}
                                max={new Date().toISOString().split('T')[0]}
                                onChange={handleChange('tanggal_lahir')}
                                error={errors.tanggal_lahir}
                                required
                            />

                            <div className="pt-2 border-t border-border flex flex-col gap-3">
                                <div className="flex justify-end gap-3">
                                    <Link href={route('anggota.index')}>
                                        <Button type="button" variant="secondary">
                                            Batal
                                        </Button>
                                    </Link>
                                    <Button type="submit" disabled={processing}>
                                        {processing ? 'Menyimpan...' : 'Simpan Anggota'}
                                    </Button>
                                </div>
                                {!isEdit && (
                                    <p className="text-right font-body-sm text-[12px] text-text-muted">
                                        ID Anggota akan dibuat otomatis oleh sistem.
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
