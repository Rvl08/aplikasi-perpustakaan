import Button from './Button';

export default function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = 'Konfirmasi',
    variant = 'primary',
    processing = false,
}) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
            <div
                className="relative bg-surface-card border border-border rounded-[10px] shadow-xl w-full max-w-[400px] p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="font-heading text-heading text-text-primary mb-2">{title}</h3>
                {description && (
                    <p className="font-body-sm text-body-sm text-text-secondary mb-6">
                        {description}
                    </p>
                )}
                <div className="flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} disabled={processing}>
                        Batal
                    </Button>
                    <Button variant={variant} onClick={onConfirm} disabled={processing}>
                        {processing ? 'Memproses...' : confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}
