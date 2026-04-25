import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
    { label: 'Dashboard', href: '/', icon: 'dashboard' },
    { section: 'MASTER' },
    { label: 'Anggota', href: '/anggota', icon: 'group' },
    { label: 'Buku', href: '/buku', icon: 'menu_book' },
    { section: 'TRANSAKSI' },
    { label: 'Peminjaman', href: '/pinjaman', icon: 'import_contacts' },
];

function NavItem({ item, currentUrl }) {
    const isActive = item.href === '/'
        ? currentUrl === '/'
        : currentUrl.startsWith(item.href);

    return (
        <Link
            href={item.href}
            className={[
                'flex items-center gap-3 px-3 h-9 rounded-md text-body-sm transition-colors duration-150',
                isActive
                    ? 'bg-surface-subtle text-text-primary font-medium'
                    : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary',
            ].join(' ')}
        >
            <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
                {item.icon}
            </span>
            {item.label}
        </Link>
    );
}

export default function AppLayout({ children, title }) {
    const { url, props } = usePage();
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const { success, error } = props.flash ?? {};
        if (success) setToast({ type: 'success', message: success });
        else if (error) setToast({ type: 'error', message: error });
    }, [props.flash]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 4000);
        return () => clearTimeout(t);
    }, [toast]);

    return (
        <div className="flex min-h-screen bg-surface text-text-primary font-body-sm antialiased">
            {/* Sidebar */}
            <nav className="fixed left-0 top-0 h-screen w-sidebar-width border-r border-border bg-surface-card flex flex-col z-50">
                {/* Logo */}
                <div className="px-5 py-5 border-b border-border">
                    <h1 className="font-display text-[20px] font-semibold text-text-primary tracking-tight">
                        Pustaka
                    </h1>
                    <p className="font-label text-label text-text-muted uppercase mt-0.5">
                        Library System
                    </p>
                </div>

                {/* Nav Items */}
                <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-0.5">
                    {NAV_ITEMS.map((item, i) =>
                        item.section ? (
                            <p
                                key={i}
                                className="font-label text-label text-text-muted uppercase px-3 pt-4 pb-1 select-none"
                            >
                                {item.section}
                            </p>
                        ) : (
                            <NavItem key={item.href} item={item} currentUrl={url} />
                        )
                    )}
                </div>

                {/* Logout */}
                <div className="p-3 border-t border-border">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="flex items-center gap-3 px-3 h-9 w-full rounded-md text-body-sm text-text-secondary hover:bg-surface-subtle hover:text-error transition-colors duration-150"
                    >
                        <span className="material-symbols-outlined text-[20px]">logout</span>
                        Keluar
                    </Link>
                </div>
            </nav>

            {/* Main */}
            <main className="ml-sidebar-width flex-1 min-h-screen">
                <div className="max-w-content-max-width mx-auto p-page-padding">
                    {children}
                </div>
            </main>

            {/* Toast */}
            {toast && (
                <div
                    className={[
                        'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-[8px] shadow-lg text-body-sm font-medium border transition-all duration-300',
                        toast.type === 'success'
                            ? 'bg-white border-border text-text-primary'
                            : 'bg-white border-error/30 text-error',
                    ].join(' ')}
                >
                    <span className={`material-symbols-outlined text-[20px] ${toast.type === 'success' ? 'text-status-active' : 'text-error'}`}>
                        {toast.type === 'success' ? 'check_circle' : 'error'}
                    </span>
                    {toast.message}
                    <button
                        onClick={() => setToast(null)}
                        className="ml-2 text-text-muted hover:text-text-primary transition-colors"
                    >
                        <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                </div>
            )}
        </div>
    );
}
