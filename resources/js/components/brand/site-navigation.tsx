import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';
import { BlameVerseLogo } from '@/components/brand/blameverse-logo';
import { cn } from '@/lib/utils';

const navItems = [
    { label: 'Home', href: '/' },
    { label: 'The Team', href: '/team' },
    { label: '“Expertise”', href: '/#expertise' },
    { label: 'About', href: '/#principles' },
    { label: 'Contact', href: '/#contact' },
];

export function SiteNavigation() {
    const page = usePage();
    const { auth, site } = page.props;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const path = new URL(page.url, 'http://localhost').pathname;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [page.url]);

    const isActive = (href: string) =>
        href === '/'
            ? path === '/'
            : href === '/team'
              ? path.startsWith('/team')
              : false;

    return (
        <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
            <div
                className={cn(
                    'mx-auto max-w-7xl rounded-2xl border px-3 transition-all duration-500 sm:px-4',
                    scrolled
                        ? 'border-white/12 bg-blame-void/85 shadow-[0_18px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
                        : 'border-white/8 bg-blame-void/55 backdrop-blur-xl',
                )}
            >
                <div className="flex h-14 items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="group inline-flex items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blame-lime/60"
                        aria-label="BlameVerse home"
                        onClick={() => setOpen(false)}
                    >
                        <BlameVerseLogo showTagline />
                    </Link>

                    <nav
                        className="hidden items-center gap-1 lg:flex"
                        aria-label="Main navigation"
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                prefetch={item.href === '/team'}
                                className={cn(
                                    'rounded-full px-3 py-2 text-[12px] font-medium transition-colors',
                                    isActive(item.href)
                                        ? 'bg-white/8 text-white'
                                        : 'text-white/55 hover:bg-white/5 hover:text-white',
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-2 lg:flex">
                        {auth.user?.is_admin && (
                            <Link
                                href="/admin"
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-2 text-[11px] font-semibold tracking-wide text-white/65 transition hover:border-blame-cyan/40 hover:text-blame-cyan"
                            >
                                <ShieldCheck className="size-3.5" />
                                Admin
                            </Link>
                        )}
                        <a
                            href={`mailto:${site.brand.contact_email ?? 'hello@blameverse.dev'}`}
                            className="group inline-flex items-center gap-2 rounded-full bg-blame-lime px-4 py-2 text-[12px] font-bold text-blame-void transition-transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Hire us
                            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </div>

                    <button
                        type="button"
                        className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:bg-white/5 lg:hidden"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        onClick={() => setOpen((current) => !current)}
                    >
                        {open ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>

                <div
                    className={cn(
                        'grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 lg:hidden',
                        open
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0',
                    )}
                >
                    <div className="min-h-0">
                        <nav
                            className="flex flex-col gap-1 border-t border-white/8 py-3"
                            aria-label="Mobile navigation"
                        >
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'flex items-center justify-between rounded-xl px-3 py-3 text-sm transition',
                                        isActive(item.href)
                                            ? 'bg-white/8 text-white'
                                            : 'text-white/65 hover:bg-white/5 hover:text-white',
                                    )}
                                >
                                    {item.label}
                                    <span className="font-mono text-[9px] text-white/25">
                                        0{navItems.indexOf(item) + 1}
                                    </span>
                                </Link>
                            ))}
                            <div className="mt-2 flex gap-2">
                                {auth.user?.is_admin && (
                                    <Link
                                        href="/admin"
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 px-3 py-3 text-xs font-semibold text-white/75"
                                    >
                                        <ShieldCheck className="size-4" />
                                        Admin
                                    </Link>
                                )}
                                <a
                                    href={`mailto:${site.brand.contact_email ?? 'hello@blameverse.dev'}`}
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blame-lime px-3 py-3 text-xs font-bold text-blame-void"
                                >
                                    Hire us
                                    <ArrowUpRight className="size-4" />
                                </a>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
}
