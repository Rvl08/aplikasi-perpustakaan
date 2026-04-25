const STYLES = {
    dipinjam:    'bg-amber-50 text-status-warning',
    dikembalikan:'bg-[#f4f4f5] text-status-returned',
    'stok-0':    'bg-[#fee2e2] text-error',
    'stok-rendah':'bg-[#fef9c3] text-status-warning',
    'stok-ok':   'bg-[#dcfce7] text-status-active',
};

const LABELS = {
    dipinjam:    'Dipinjam',
    dikembalikan:'Dikembalikan',
};

export default function Badge({ variant, children }) {
    return (
        <span
            className={[
                'inline-flex items-center justify-center px-2 py-0.5 rounded-full',
                'font-label text-[10px] uppercase font-bold whitespace-nowrap',
                STYLES[variant] ?? 'bg-surface-subtle text-text-muted',
            ].join(' ')}
        >
            {children ?? LABELS[variant] ?? variant}
        </span>
    );
}
