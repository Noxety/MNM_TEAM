import { Link } from '@inertiajs/react';
import { ArrowUpRight, Bug, Mail } from 'lucide-react';
import { Reveal } from '@/components/public/reveal';
import type { SiteContent } from '@/types';

export function ContactCta({
    content,
    email,
}: {
    content: Pick<
        SiteContent['home'],
        'cta_heading' | 'cta_text' | 'cta_button_label'
    >;
    email: string | null;
}) {
    const href = email
        ? `mailto:${email}?subject=Project%20inquiry%20(no%20blame%20yet)`
        : '/team';

    return (
        <section
            id="contact"
            className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
        >
            <Reveal>
                <div className="relative overflow-hidden rounded-[2rem] bg-blame-lime px-6 py-12 text-blame-void sm:px-10 sm:py-16 lg:px-14">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(7,8,11,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(7,8,11,0.18)_1px,transparent_1px)] [background-size:32px_32px] opacity-30"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-16 size-80 rounded-full border-[40px] border-blame-void/8"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-24 size-64 rounded-full bg-blame-void/8 blur-2xl"
                    />
                    <Bug
                        aria-hidden="true"
                        className="animate-float absolute right-10 bottom-10 hidden size-24 text-blame-void/10 lg:block"
                        strokeWidth={1}
                    />

                    <div className="relative max-w-3xl">
                        <p className="font-mono text-[9px] font-semibold tracking-[0.22em] text-blame-void/55 uppercase">
                            New business · old excuses
                        </p>
                        <h2 className="mt-5 text-[clamp(2.5rem,6vw,5.4rem)] leading-[0.88] font-black tracking-[-0.065em] text-balance">
                            {content.cta_heading}
                        </h2>
                        {content.cta_text && (
                            <p className="mt-5 max-w-xl text-sm leading-7 font-medium text-blame-void/65 sm:text-[15px]">
                                {content.cta_text}
                            </p>
                        )}

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href={href}
                                className="group inline-flex items-center gap-2.5 rounded-full bg-blame-void px-5 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                <Mail className="size-4 text-blame-lime" />
                                {content.cta_button_label}
                                <ArrowUpRight className="size-3.5 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                            <Link
                                href="/team"
                                prefetch
                                className="group inline-flex items-center gap-2 rounded-full border border-blame-void/20 px-5 py-3.5 text-sm font-semibold text-blame-void/75 transition hover:border-blame-void/40 hover:bg-blame-void/5 hover:text-blame-void"
                            >
                                Inspect the suspects
                                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>

                        <p className="mt-8 font-mono text-[8px] tracking-[0.16em] text-blame-void/40 uppercase">
                            Estimates are free · accountability is a separate
                            engagement
                        </p>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
