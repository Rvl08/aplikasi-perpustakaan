export default function StatCard({ label, value, icon, iconBg, valueColor }) {
    return (
        <div className="bg-surface-card border border-border rounded-xl p-card-padding flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
                {icon && (
                    <div className={`w-8 h-8 rounded-md flex items-center justify-center ${iconBg ?? 'bg-surface-subtle'}`}>
                        <span className="material-symbols-outlined text-[18px] text-text-secondary">
                            {icon}
                        </span>
                    </div>
                )}
                <span className="font-body-sm text-body-sm text-text-muted">{label}</span>
            </div>
            <div className={`font-heading text-[28px] leading-tight font-semibold ${valueColor ?? 'text-text-primary'}`}>
                {value}
            </div>
        </div>
    );
}
