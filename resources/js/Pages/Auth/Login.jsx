import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <>
            <Head title="Masuk — Pustaka" />

            <div className="dot-pattern min-h-screen flex items-center justify-center p-4 bg-surface font-body-sm text-text-primary antialiased">
                <main className="w-full max-w-[420px] bg-surface-card border border-border rounded-[10px] p-page-padding shadow-[0_1px_3px_rgba(0,0,0,0.06)] relative overflow-hidden">
                    {/* Header */}
                    <header className="flex flex-col items-center text-center mb-gap-xl">
                        <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-border mb-gap-md shadow-sm">
                            <span className="material-symbols-outlined text-[24px] text-primary-container">
                                menu_book
                            </span>
                        </div>
                        <h1 className="font-display text-display text-text-primary mb-1">Pustaka</h1>
                        <p className="font-body-sm text-body-sm text-text-secondary">
                            Sistem Manajemen Perpustakaan
                        </p>
                    </header>

                    {status && (
                        <div className="mb-4 text-[13px] font-medium text-status-active text-center">
                            {status}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={submit} className="flex flex-col gap-gap-md">
                        {/* Email */}
                        <div className="flex flex-col gap-gap-xs">
                            <label
                                htmlFor="email"
                                className="font-body-sm text-[13px] font-medium text-text-primary"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                autoComplete="email"
                                autoFocus
                                placeholder="admin@pustaka.id"
                                onChange={(e) => setData('email', e.target.value)}
                                className={[
                                    'w-full h-10 px-3 bg-surface-card border rounded-[6px]',
                                    'font-body-sm text-[14px] text-text-primary placeholder:text-text-muted',
                                    'focus:outline-none focus:ring-[3px] transition-shadow duration-150',
                                    errors.email
                                        ? 'border-error focus:border-error focus:ring-error/10'
                                        : 'border-border focus:border-primary-container focus:ring-primary-container/10',
                                ].join(' ')}
                            />
                            {errors.email && (
                                <p className="text-[12px] text-error">{errors.email}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-gap-xs">
                            <label
                                htmlFor="password"
                                className="font-body-sm text-[13px] font-medium text-text-primary"
                            >
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={[
                                        'w-full h-10 pl-3 pr-10 bg-surface-card border rounded-[6px]',
                                        'font-body-sm text-[14px] text-text-primary placeholder:text-text-muted',
                                        'focus:outline-none focus:ring-[3px] transition-shadow duration-150',
                                        errors.password
                                            ? 'border-error focus:border-error focus:ring-error/10'
                                            : 'border-border focus:border-primary-container focus:ring-primary-container/10',
                                    ].join(' ')}
                                />
                                <button
                                    type="button"
                                    aria-label="Toggle password visibility"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
                                >
                                    <span className="material-symbols-outlined text-[18px]">
                                        {showPassword ? 'visibility' : 'visibility_off'}
                                    </span>
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-[12px] text-error">{errors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full h-10 mt-gap-sm bg-primary-container hover:bg-primary-hover text-on-primary rounded-[6px] font-body-sm text-body-sm font-medium transition-all duration-150 ease-in-out active:scale-[0.98] shadow-sm flex items-center justify-center disabled:opacity-60"
                        >
                            {processing ? 'Masuk...' : 'Masuk'}
                        </button>
                    </form>

                    {/* Decorative line */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-border to-transparent opacity-50" />
                </main>
            </div>
        </>
    );
}
