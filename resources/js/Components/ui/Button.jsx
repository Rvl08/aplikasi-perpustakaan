const VARIANTS = {
    primary:     'bg-primary-container text-on-primary hover:bg-primary-hover border-transparent shadow-sm',
    secondary:   'bg-surface-card text-primary-container border-primary-container hover:bg-surface-subtle',
    ghost:       'bg-transparent text-text-secondary border-transparent hover:bg-surface-subtle hover:text-text-primary',
    destructive: 'bg-error text-white border-transparent hover:bg-red-700 shadow-sm',
};

const SIZES = {
    sm: 'h-8 px-3 text-[13px]',
    md: 'h-10 px-4 text-[14px]',
};

export default function Button({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
}) {
    return (
        <button
            className={[
                'inline-flex items-center justify-center gap-2 font-medium border rounded-[6px]',
                'transition-all duration-150 ease-in-out focus:outline-none',
                'focus:ring-[3px] focus:ring-primary-container/15 active:scale-[0.98]',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                VARIANTS[variant] ?? VARIANTS.primary,
                SIZES[size] ?? SIZES.md,
                className,
            ].join(' ')}
            {...props}
        >
            {children}
        </button>
    );
}
