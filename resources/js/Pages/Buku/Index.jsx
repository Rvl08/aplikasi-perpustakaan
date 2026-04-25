import AppLayout from '@/Layouts/AppLayout';
import PageHeader from '@/Components/ui/PageHeader';
import DataTable from '@/Components/ui/DataTable';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

function stockVariant(stock) {
    if (stock === 0) return 'stok-0';
    if (stock <= 3)  return 'stok-rendah';
    return 'stok-ok';
}

export default function BukuIndex({ buku }) {
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [processing, setProcessing] = useState(false);

    const confirmDelete = () => {
        setProcessing(true);
        router.delete(route('buku.destroy', deleteTarget.id), {
            onFinish: () => {
                setProcessing(false);
                setDeleteTarget(null);
            },
        });
    };

    const columns = [
        {
            key: 'id_buku',
            label: 'ID Buku',
            render: (row) => (
                <span className="font-mono text-mono whitespace-nowrap">{row.id_buku}</span>
            ),
        },
        {
            key: 'judul_buku',
            label: 'Judul Buku',
            render: (row) => <span className="font-medium">{row.judul_buku}</span>,
        },
        {
            key: 'penerbit',
            label: 'Penerbit',
            render: (row) => <span className="text-text-secondary">{row.penerbit}</span>,
        },
        {
            key: 'dimensi',
            label: 'Dimensi',
            render: (row) => <span className="text-text-secondary">{row.dimensi}</span>,
        },
        {
            key: 'stock',
            label: 'Stok',
            render: (row) => (
                <div className="flex justify-end">
                    <Badge variant={stockVariant(row.stock)}>{row.stock}</Badge>
                </div>
            ),
        },
        {
            key: 'aksi',
            label: 'Aksi',
            render: (row) => (
                <div className="flex items-center justify-end gap-1">
                    <Link
                        href={route('buku.edit', row.id)}
                        className="p-1 text-text-muted hover:text-text-primary transition-colors duration-150"
                    >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                    </Link>
                    <button
                        onClick={() => setDeleteTarget(row)}
                        className="p-1 text-text-muted hover:text-error transition-colors duration-150"
                    >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AppLayout>
            <Head title="Buku — Pustaka" />

            <div className="flex flex-col gap-gap-xl pt-gap-lg">
                <PageHeader
                    title="Buku"
                    action={
                        <Link href={route('buku.create')}>
                            <Button>
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Tambah Buku
                            </Button>
                        </Link>
                    }
                />

                <DataTable
                    columns={columns}
                    data={buku}
                    emptyMessage="Belum ada buku dalam katalog."
                />
            </div>

            <ConfirmDialog
                isOpen={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={confirmDelete}
                title="Hapus Buku?"
                description={`Buku "${deleteTarget?.judul_buku}" akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
                confirmLabel="Hapus"
                variant="destructive"
                processing={processing}
            />
        </AppLayout>
    );
}
