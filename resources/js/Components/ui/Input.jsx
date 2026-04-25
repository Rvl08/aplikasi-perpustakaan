export default function Input({ label, error, hint, className = '', ...props }) {
    return (
        <div className="flex flex-col gap-gap-xs">
            {label && (
                <label className="font-body-sm text-[13px] font-medium text-text-primary">
                    {label}
                </label>
            )}
            <input
                className={[
                    'w-full h-10 px-3 bg-surface-card border rounded-[6px]',
                    'font-body-sm text-[14px] text-text-primary placeholder:text-text-muted',
                    'focus:outline-none focus:ring-[3px] transition-shadow duration-150 ease-in-out',
                    error
                        ? 'border-error focus:border-error focus:ring-error/10'
                        : 'border-border focus:border-primary-container focus:ring-primary-container/10',
                    className,
                ].join(' ')}
                {...props}
            />
            {error && (
                <p className="font-body-sm text-[12px] text-error">{error}</p>
            )}
            {hint && !error && (
                <p className="font-body-sm text-[12px] text-text-muted">{hint}</p>
            )}
        </div>
    );
}
