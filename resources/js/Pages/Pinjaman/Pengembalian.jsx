import AppLayout from '@/Layouts/AppLayout';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

function formatDate(str) {
    if (!str) return '—';
    const [y, m, d] = str.split('T')[0].split('-');
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
    return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function InfoRow({ label, children }) {
    return (
        <div className="flex flex-col gap-1.5">
            <span className="font-label text-label text-text-muted uppercase tracking-wider">
                {label}
            </span>
            <div className="font-body-sm text-[14px] text-text-primary">{children}</div>
        </div>
    );
}

export default function Pengembalian({ pinjaman }) {
    const [processing, setProcessing] = useState(false);

    const confirm = () => {
        setProcessing(true);
        router.patch(route('pinjaman.konfirmasiKembalikan', pinjaman.id), {}, {
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AppLayout>
            <Head title="Konfirmasi Pengembalian — Pustaka" />

            <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-gap-xl">
                <div className="w-full max-w-[520px]">
                    {/* Page title above card */}
                    <div className="mb-6 text-center">
                        <h2 className="font-display text-display text-text-primary">
                            Konfirmasi Pengembalian
                        </h2>
                        <p className="font-body-sm text-body-sm text-text-secondary mt-1">
                            Periksa detail peminjaman sebelum mengkonfirmasi.
                        </p>
                    </div>

                    <div className="bg-surface-card border border-border rounded-[10px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                        <div className="px-6 py-4 border-b border-border">
                            <h3 className="font-heading text-[15px] font-semibold text-text-primary">
                                Ringkasan Peminjaman
                            </h3>
                        </div>

                        <div className="p-6 flex flex-col gap-5">
                            <InfoRow label="Anggota">
                                <span className="font-medium">{pinjaman.anggota?.nama}</span>
                                <span className="ml-2 font-mono text-mono text-text-muted">
                                    {pinjaman.anggota?.id_anggota}
                                </span>
                            </InfoRow>

                            <InfoRow label="Buku">
                                <span className="font-medium">{pinjaman.buku?.judul_buku}</span>
                                <span className="ml-2 font-mono text-mono text-text-muted">
                                    {pinjaman.buku?.id_buku}
                                </span>
                            </InfoRow>

                            <InfoRow label="Tanggal Pinjam">
                                {formatDate(pinjaman.tanggal_pinjam)}
                            </InfoRow>

                            <InfoRow label="Status Saat Ini">
                                <Badge variant={pinjaman.status} />
                            </InfoRow>

                            <div className="pt-4 border-t border-border flex flex-col gap-4">
                                <div className="flex items-start gap-3 px-3 py-2.5 bg-amber-50 border border-amber-200 rounded-[6px]">
                                    <span className="material-symbols-outlined text-[16px] text-status-warning mt-0.5 shrink-0">
                                        info
                                    </span>
                                    <p className="font-body-sm text-[12px] text-text-secondary leading-relaxed">
                                        Setelah dikonfirmasi, stok buku akan otomatis bertambah dan
                                        status peminjaman diubah menjadi <strong>dikembalikan</strong>.
                                    </p>
                                </div>

                                <div className="flex justify-end gap-3">
                                    <Link href={route('pinjaman.index')}>
                                        <Button type="button" variant="secondary">
                                            Batal
                                        </Button>
                                    </Link>
                                    <Button onClick={confirm} disabled={processing}>
                                        <span className="material-symbols-outlined text-[16px]">
                                            assignment_return
                                        </span>
                                        {processing ? 'Memproses...' : 'Konfirmasi Pengembalian'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
