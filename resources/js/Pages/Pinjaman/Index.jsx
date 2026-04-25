import AppLayout from '@/Layouts/AppLayout';
import PageHeader from '@/Components/ui/PageHeader';
import DataTable from '@/Components/ui/DataTable';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import { Head, Link, router } from '@inertiajs/react';

const STATUS_TABS = [
    { label: 'Semua',        value: '' },
    { label: 'Dipinjam',     value: 'dipinjam' },
    { label: 'Dikembalikan', value: 'dikembalikan' },
];

function formatDate(str) {
    if (!str) return '—';
    const [y, m, d] = str.split('T')[0].split('-');
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
    return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

export default function PinjamanIndex({ pinjaman, activeStatus }) {
    const setFilter = (value) => {
        router.get(route('pinjaman.index'), value ? { status: value } : {}, {
            preserveState: true,
            replace: true,
        });
    };

    const columns = [
        {
            key: 'anggota',
            label: 'Anggota',
            render: (row) => (
                <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{row.anggota?.nama}</span>
                    <span className="font-mono text-mono text-text-muted">
                        {row.anggota?.id_anggota}
                    </span>
                </div>
            ),
        },
        {
            key: 'buku',
            label: 'Buku',
            render: (row) => (
                <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{row.buku?.judul_buku}</span>
                    <span className="font-mono text-mono text-text-muted">
                        {row.buku?.id_buku}
                    </span>
                </div>
            ),
        },
        {
            key: 'tanggal_pinjam',
            label: 'Tgl Pinjam',
            render: (row) => (
                <span className="text-text-secondary">{formatDate(row.tanggal_pinjam)}</span>
            ),
        },
        {
            key: 'tanggal_kembali',
            label: 'Tgl Kembali',
            render: (row) => (
                <span className="text-text-secondary">
                    {row.tanggal_kembali ? formatDate(row.tanggal_kembali) : '—'}
                </span>
            ),
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => <Badge variant={row.status} />,
        },
        {
            key: 'aksi',
            label: 'Aksi',
            render: (row) =>
                row.status === 'dipinjam' ? (
                    <Link
                        href={route('pinjaman.kembalikan', row.id)}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-primary-container hover:underline whitespace-nowrap"
                    >
                        <span className="material-symbols-outlined text-[16px]">assignment_return</span>
                        Kembalikan
                    </Link>
                ) : (
                    <span className="text-text-muted text-[13px]">—</span>
                ),
        },
    ];

    return (
        <AppLayout>
            <Head title="Peminjaman — Pustaka" />

            <div className="flex flex-col gap-gap-xl pt-gap-lg">
                <PageHeader
                    title="Peminjaman"
                    action={
                        <Link href={route('pinjaman.create')}>
                            <Button>
                                <span className="material-symbols-outlined text-[18px]">add</span>
                                Buat Peminjaman
                            </Button>
                        </Link>
                    }
                />

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 flex-wrap">
                    {STATUS_TABS.map((tab) => {
                        const isActive = (activeStatus ?? '') === tab.value;
                        return (
                            <button
                                key={tab.value}
                                onClick={() => setFilter(tab.value)}
                                className={[
                                    'px-4 py-1.5 rounded-full font-body-sm text-[13px] whitespace-nowrap transition-colors duration-150',
                                    isActive
                                        ? 'bg-primary-container text-on-primary'
                                        : 'bg-surface-card border border-border text-text-secondary hover:bg-surface-subtle',
                                ].join(' ')}
                            >
                                {tab.label}
                                {isActive && pinjaman?.total != null && (
                                    <span className="ml-1.5 opacity-70">({pinjaman.total})</span>
                                )}
                            </button>
                        );
                    })}
                </div>

                <DataTable
                    columns={columns}
                    data={pinjaman}
                    emptyMessage="Tidak ada data peminjaman."
                />
            </div>
        </AppLayout>
    );
}
