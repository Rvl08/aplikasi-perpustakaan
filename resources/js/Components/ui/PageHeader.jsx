export default function PageHeader({ title, subtitle, action }) {
    return (
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div>
                <h2 className="font-display text-display text-text-primary">{title}</h2>
                {subtitle && (
                    <p className="font-body-sm text-body-sm text-text-secondary mt-0.5">
                        {subtitle}
                    </p>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
