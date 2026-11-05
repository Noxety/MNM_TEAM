import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Bug, Heart } from 'lucide-react';
import { BlameVerseLogo } from '@/components/brand/blameverse-logo';

export function SiteFooter() {
    const { site } = usePage().props;
    const year = new Date().getFullYear();

    return (
        <footer className="relative mt-24 border-t border-white/8 sm:mt-32">
            <div className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-blame-void/80" />

            <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8">
                <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
                    <div className="max-w-sm">
                        <BlameVerseLogo showTagline />
                        <p className="mt-5 text-sm leading-6 text-white/50">
                            {site.brand.short_description}
                        </p>
                        <div className="mt-6 flex items-center gap-2">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blame-lime opacity-40" />
                                <span className="relative inline-flex size-2 rounded-full bg-blame-lime" />
                            </span>
                            <span className="font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                                Accepting new alibis
                            </span>
                        </div>
                    </div>

                    <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-white/30 uppercase">
                            Navigate
                        </p>
                        <div className="mt-4 flex flex-col gap-3 text-sm text-white/55">
                            <Link
                                href="/"
                                className="w-fit transition hover:text-blame-lime"
                            >
                                Home
                            </Link>
                            <Link
                                href="/team"
                                className="w-fit transition hover:text-blame-lime"
                            >
                                The whole team
                            </Link>
                            <Link
                                href="/#expertise"
                                className="w-fit transition hover:text-blame-lime"
                            >
                                Our “expertise”
                            </Link>
                            <Link
                                href="/#principles"
                                className="w-fit transition hover:text-blame-lime"
                            >
                                Principles
                            </Link>
                        </div>
                    </div>

                    <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-white/30 uppercase">
                            Find us
                        </p>
                        <div className="mt-4 flex flex-col gap-3 text-sm text-white/55">
                            {site.brand.social_links.map((link) => (
                                <a
                                    key={`${link.label}-${link.url}`}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group inline-flex w-fit items-center gap-1.5 transition hover:text-blame-lime"
                                >
                                    {link.label}
                                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            ))}
                            {site.brand.contact_email && (
                                <a
                                    href={`mailto:${site.brand.contact_email}`}
                                    className="mt-2 font-mono text-[11px] text-blame-lime/80 transition hover:text-blame-lime"
                                >
                                    {site.brand.contact_email}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="relative mt-20 overflow-hidden border-y border-white/6 py-6">
                    <p className="text-[clamp(3.4rem,12vw,10rem)] leading-[0.75] font-black tracking-[-0.07em] text-white/[0.045] select-none">
                        BLAMEVERSE
                    </p>
                    <div className="absolute inset-0 flex items-center">
                        <div className="flex w-full items-center gap-3 px-1">
                            <Bug className="size-5 shrink-0 text-blame-lime/60" />
                            <p className="truncate text-sm text-white/55">
                                {site.brand.footer_joke}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-4 pt-7 text-[11px] text-white/30 sm:flex-row sm:items-center">
                    <p>
                        © {year} BlameVerse Collective. All rights reserved
                        except responsibility.
                    </p>
                    <p className="inline-flex items-center gap-1.5">
                        Built with{' '}
                        <Heart className="size-3 text-blame-pink/70" /> Laravel,
                        React &amp; unresolved merge conflicts.
                    </p>
                </div>
            </div>
        </footer>
    );
}
