import AppLayout from '@/Layouts/AppLayout';
import PageHeader from '@/Components/ui/PageHeader';
import DataTable from '@/Components/ui/DataTable';
import Button from '@/Components/ui/Button';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

function formatDate(str) {
    if (!str) return '—';
    const dateOnly = str.split('T')[0];
    const [y, m, d] = dateOnly.split('-');
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
    return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

export default function AnggotaIndex({ anggota }) {
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [processing, setProcessing] = useState(false);

    const confirmDelete = () => {
        setProcessing(true);
        router.delete(route('anggota.destroy', deleteTarget.id), {
            onFinish: () => {
                setProcessing(false);
                setDeleteTarget(null);
            },
        });
    };

    const columns = [
        {
            key: 'id_anggota',
            label: 'ID Anggota',
            render: (row) => (
                <span className="font-mono text-mono whitespace-nowrap">{row.id_anggota}</span>
            ),
        },
        {
            key: 'nama',
            label: 'Nama',
            render: (row) => <span className="font-medium">{row.nama}</span>,
        },
        {
            key: 'tanggal_lahir',
            label: 'Tanggal Lahir',
            render: (row) => (
                <span className="text-text-secondary">{formatDate(row.tanggal_lahir)}</span>
            ),
        },
        {
            key: 'buku_dipinjam',
            label: 'Buku Dipinjam',
            render: (row) => (
                <span className="text-center block">{row.buku_dipinjam}</span>
            ),
        },
        {
            key: 'aksi',
            label: 'Aksi',
            render: (row) => (
                <div className="flex items-center justify-end gap-1">
                    <Link
                        href={route('anggota.edit', row.id)}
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
            <Head title="Anggota — Pustaka" />

            <div className="flex flex-col gap-gap-xl pt-gap-lg">
                <PageHeader
                    title="Anggota"
                    action={
                        <Link href={route('anggota.create')}>
                            <Button size="md">
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Tambah Anggota
                            </Button>
                        </Link>
                    }
                />

                <DataTable
                    columns={columns}
                    data={anggota}
                    emptyMessage="Belum ada anggota terdaftar."
                />
            </div>

            <ConfirmDialog
                isOpen={!!deleteTarget}
                onClose={() => setDeleteTarget(null)}
                onConfirm={confirmDelete}
                title="Hapus Anggota?"
                description={`Anggota "${deleteTarget?.nama}" akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
                confirmLabel="Hapus"
                variant="destructive"
                processing={processing}
            />
        </AppLayout>
    );
}
