import { Quote } from 'lucide-react';
import { Reveal } from '@/components/public/reveal';
import type { SiteContent } from '@/types';

export function PrinciplesSection({
    content,
}: {
    content: Pick<
        SiteContent['home'],
        'principles_heading' | 'principles_intro' | 'principles'
    >;
}) {
    return (
        <section
            id="principles"
            className="relative scroll-mt-24 border-y border-white/8 bg-white/[0.018]"
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 -left-24 size-72 -translate-y-1/2 rounded-full bg-blame-violet/10 blur-[100px]" />
            </div>

            <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <p className="font-mono text-[9px] tracking-[0.22em] text-white/35 uppercase">
                        Operating system · 03
                    </p>
                    <h2 className="mt-5 max-w-md text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] font-black tracking-[-0.055em] text-white">
                        {content.principles_heading}
                    </h2>
                    {content.principles_intro && (
                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                            {content.principles_intro}
                        </p>
                    )}

                    <div className="mt-8 inline-flex max-w-sm items-start gap-3 rounded-2xl border border-white/9 bg-black/20 p-4">
                        <Quote className="mt-0.5 size-4 shrink-0 text-blame-lime/70" />
                        <p className="text-xs leading-5 text-white/45">
                            Ratified in a meeting that could have been an email.
                            Subject to change after the next incident review.
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-white/8">
                    {content.principles.map((principle, index) => (
                        <Reveal
                            key={`${principle.title}-${index}`}
                            delay={index * 80}
                        >
                            <article className="group grid gap-4 py-7 sm:grid-cols-[64px_1fr] sm:gap-6 sm:py-8">
                                <span className="font-mono text-[10px] tracking-[0.2em] text-white/22 transition-colors group-hover:text-blame-lime">
                                    /{String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="max-w-xl text-xl leading-tight font-bold tracking-[-0.025em] text-white/85 transition-colors group-hover:text-white sm:text-2xl">
                                        {principle.title}
                                    </h3>
                                    <p className="mt-2.5 max-w-xl text-[13px] leading-6 text-white/38 transition-colors group-hover:text-white/55">
                                        {principle.description}
                                    </p>
                                </div>
                            </article>
                        </Reveal>
                    ))}

                    <div className="flex flex-col gap-2 py-6 font-mono text-[8px] tracking-[0.18em] text-white/22 uppercase sm:flex-row sm:items-center sm:justify-between">
                        <span>Signed: definitely the whole team</span>
                        <span>Version 4.0.4 · still unreviewed</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
