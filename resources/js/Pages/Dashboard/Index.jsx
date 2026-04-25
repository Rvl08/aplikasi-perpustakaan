import AppLayout from '@/Layouts/AppLayout';
import PageHeader from '@/Components/ui/PageHeader';
import StatCard from '@/Components/ui/StatCard';
import Badge from '@/Components/ui/Badge';
import { Head } from '@inertiajs/react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer,
} from 'recharts';

function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-[#09090b] text-white text-[12px] font-body-sm px-3 py-1.5 rounded-[6px] shadow">
            <p className="text-text-muted/60 text-[11px] mb-0.5">{label}</p>
            <p className="font-medium">{payload[0].value} peminjaman</p>
        </div>
    );
}

function formatDate(str) {
    if (!str) return '—';
    const [y, m, d] = str.split('T')[0].split('-');
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
    return `${d} ${months[parseInt(m, 10) - 1]} ${y}`;
}

export default function Dashboard({ stats, chart, recent }) {
    return (
        <AppLayout>
            <Head title="Dashboard — Pustaka" />

            <div className="flex flex-col gap-gap-xl pt-gap-lg">
                <PageHeader
                    title="Dashboard"
                    subtitle="Selamat datang kembali."
                />

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gap-md">
                    <StatCard
                        label="Total Buku"
                        value={stats.total_buku}
                        icon="menu_book"
                    />
                    <StatCard
                        label="Total Anggota"
                        value={stats.total_anggota}
                        icon="group"
                    />
                    <StatCard
                        label="Sedang Dipinjam"
                        value={stats.sedang_dipinjam}
                        icon="output"
                        iconBg="bg-amber-50"
                        valueColor="text-status-warning"
                    />
                </div>

                {/* Chart + Recent side by side on large screens */}
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-gap-md">
                    {/* Chart */}
                    <div className="bg-surface-card border border-border rounded-xl p-card-padding flex flex-col gap-6">
                        <div>
                            <h3 className="font-subheading text-subheading text-text-primary">
                                Peminjaman Per Minggu
                            </h3>
                            <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                                7 hari terakhir
                            </p>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <LineChart
                                data={chart}
                                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                            >
                                <CartesianGrid
                                    stroke="#f4f4f5"
                                    horizontal={true}
                                    vertical={false}
                                />
                                <XAxis
                                    dataKey="date"
                                    tick={{ fontFamily: 'Geist Mono', fontSize: 11, fill: '#a1a1aa' }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    tick={{ fontFamily: 'Geist Mono', fontSize: 11, fill: '#a1a1aa' }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip content={<ChartTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#292524"
                                    strokeWidth={2}
                                    dot={{ fill: '#ffffff', stroke: '#292524', strokeWidth: 2, r: 3 }}
                                    activeDot={{ fill: '#292524', r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-surface-card border border-border rounded-xl flex flex-col overflow-hidden">
                        <div className="px-card-padding pt-card-padding pb-4 border-b border-border">
                            <h3 className="font-subheading text-subheading text-text-primary">
                                Aktivitas Terkini
                            </h3>
                            <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                                5 peminjaman terakhir
                            </p>
                        </div>

                        <div className="flex-1 divide-y divide-surface-subtle">
                            {recent.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-text-muted">
                                    <span className="material-symbols-outlined text-[36px] mb-2 opacity-40">
                                        inbox
                                    </span>
                                    <p className="font-body-sm text-[13px]">Belum ada peminjaman</p>
                                </div>
                            ) : (
                                recent.map((item) => (
                                    <div key={item.id} className="px-card-padding py-3 hover:bg-surface transition-colors duration-150">
                                        {/* Book title */}
                                        <p className="font-medium text-[13px] text-text-primary truncate leading-snug">
                                            {item.buku?.judul_buku}
                                        </p>
                                        {/* Member */}
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="material-symbols-outlined text-[13px] text-text-muted">person</span>
                                            <span className="font-body-sm text-[12px] text-text-secondary truncate">
                                                {item.anggota?.nama}
                                            </span>
                                        </div>
                                        {/* Date + Status */}
                                        <div className="flex items-center justify-between mt-1.5">
                                            <span className="font-mono text-[11px] text-text-muted">
                                                {formatDate(item.tanggal_pinjam)}
                                            </span>
                                            <Badge variant={item.status} />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
