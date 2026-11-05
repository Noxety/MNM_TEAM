import {
    Compass,
    GitBranch,
    MonitorSmartphone,
    Rocket,
    Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/public/reveal';
import { cn } from '@/lib/utils';
import type { SiteContent } from '@/types';

const icons: LucideIcon[] = [Compass, GitBranch, MonitorSmartphone, Rocket];

const accents = [
    'text-blame-lime',
    'text-blame-pink',
    'text-blame-cyan',
    'text-blame-violet',
];

const glows = [
    'from-blame-lime/12',
    'from-blame-pink/12',
    'from-blame-cyan/12',
    'from-blame-violet/14',
];

export function ExpertiseSection({
    content,
}: {
    content: Pick<
        SiteContent['home'],
        'expertise_heading' | 'expertise_intro' | 'expertise'
    >;
}) {
    return (
        <section
            id="expertise"
            className="relative mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28"
        >
            <div className="grid gap-8 border-b border-white/8 pb-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
                <div>
                    <p className="font-mono text-[9px] tracking-[0.22em] text-white/35 uppercase">
                        Capabilities · 02
                    </p>
                    <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] font-black tracking-[-0.055em] text-white">
                        {content.expertise_heading}
                    </h2>
                </div>
                <div className="lg:pb-1">
                    {content.expertise_intro && (
                        <p className="text-sm leading-7 text-white/45">
                            {content.expertise_intro}
                        </p>
                    )}
                    <div className="mt-4 flex items-center gap-2 font-mono text-[8px] tracking-[0.16em] text-white/25 uppercase">
                        <Sparkles className="size-3 text-blame-lime/60" />
                        All engagements include one honest estimate
                    </div>
                </div>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-12">
                {content.expertise.map((item, index) => {
                    const Icon = icons[index % icons.length];
                    const accent = accents[index % accents.length];
                    const glow = glows[index % glows.length];
                    const wide = index % 4 === 0 || index % 4 === 3;

                    return (
                        <Reveal
                            key={`${item.title}-${index}`}
                            delay={index * 70}
                            className={cn(
                                wide ? 'lg:col-span-7' : 'lg:col-span-5',
                                'h-full',
                            )}
                        >
                            <article className="group relative flex h-full min-h-[290px] flex-col overflow-hidden rounded-[1.6rem] border border-white/9 bg-blame-panel/60 p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-white/18 sm:p-8">
                                <div
                                    className={cn(
                                        'pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100',
                                        glow,
                                    )}
                                />
                                <div className="fine-grid pointer-events-none absolute inset-0 opacity-[0.04]" />

                                <div className="relative flex items-start justify-between gap-4">
                                    <span className="font-mono text-[9px] tracking-[0.2em] text-white/28 uppercase">
                                        Service /{' '}
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    {item.tag && (
                                        <span className="rounded-full border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-[8px] tracking-[0.12em] text-white/45 uppercase">
                                            {item.tag}
                                        </span>
                                    )}
                                </div>

                                <Icon
                                    className={cn(
                                        'relative mt-10 size-7 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]',
                                        accent,
                                    )}
                                    strokeWidth={1.5}
                                />

                                <h3 className="relative mt-4 max-w-md text-[1.55rem] leading-[1.05] font-bold tracking-[-0.035em] text-white sm:text-[1.8rem]">
                                    {item.title}
                                </h3>
                                <p className="relative mt-3 max-w-lg text-[13px] leading-6 text-white/42">
                                    {item.description}
                                </p>

                                <div className="relative mt-auto flex items-center justify-between border-t border-white/7 pt-4">
                                    <span className="font-mono text-[8px] tracking-[0.16em] text-white/22 uppercase">
                                        Terms: vibes-based
                                    </span>
                                    <span className="inline-flex size-7 items-center justify-center rounded-full border border-white/10 text-white/35 transition group-hover:border-blame-lime/40 group-hover:text-blame-lime">
                                        <Icon className="size-3" />
                                    </span>
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
