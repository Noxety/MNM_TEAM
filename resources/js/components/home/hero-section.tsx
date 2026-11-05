import { Link } from '@inertiajs/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HeroScene } from '@/components/home/hero-scene';
import { Reveal } from '@/components/public/reveal';
import { MemberPortrait } from '@/components/team/member-portrait';
import type { SiteContent, TeamMember } from '@/types';

export function HeroSection({
    content,
    featuredMembers,
}: {
    content: SiteContent['home'];
    featuredMembers: TeamMember[];
}) {
    const words = content.headline.trim().split(/\s+/);

    return (
        <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-10 sm:px-8 sm:pt-20 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
                <div className="max-w-[680px]">
                    <Reveal>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pr-3.5 pl-2">
                            <span className="inline-flex size-5 items-center justify-center rounded-full bg-blame-lime/10 text-blame-lime">
                                <Sparkles className="size-3" />
                            </span>
                            <span className="font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                                {content.eyebrow}
                            </span>
                        </div>
                    </Reveal>

                    <h1
                        aria-label={content.headline}
                        className="mt-7 text-[clamp(3.25rem,7.2vw,6.8rem)] leading-[0.87] font-black tracking-[-0.07em] text-balance text-white"
                    >
                        {words.map((word, index) => (
                            <span key={`${word}-${index}`} aria-hidden="true">
                                <span
                                    className={`hero-word ${
                                        index === words.length - 1
                                            ? 'relative text-blame-lime'
                                            : ''
                                    }`}
                                    style={{
                                        animationDelay: `${140 + index * 80}ms`,
                                    }}
                                >
                                    {word}
                                </span>
                                {index < words.length - 1 ? ' ' : ''}
                            </span>
                        ))}
                    </h1>

                    <Reveal delay={260}>
                        <p className="mt-7 max-w-[530px] text-[15px] leading-7 text-white/50 sm:text-base">
                            {content.supporting_text}
                        </p>
                    </Reveal>

                    <Reveal delay={360}>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href="/team"
                                prefetch
                                className="group inline-flex items-center gap-2.5 rounded-full bg-blame-lime px-5 py-3.5 text-sm font-bold text-blame-void transition-transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                {content.primary_cta_label}
                                <span className="inline-flex size-5 items-center justify-center rounded-full bg-blame-void/10">
                                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </span>
                            </Link>
                            <a
                                href="#expertise"
                                className="group inline-flex items-center gap-2.5 rounded-full border border-white/13 px-5 py-3.5 text-sm font-semibold text-white/70 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
                            >
                                {content.secondary_cta_label}
                                <ArrowDown className="size-3.5 text-white/35 transition-transform group-hover:translate-y-0.5" />
                            </a>
                        </div>
                    </Reveal>

                    <Reveal delay={460}>
                        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-white/8 pt-5">
                            <div className="flex -space-x-2.5">
                                {featuredMembers.slice(0, 4).map((member) => (
                                    <MemberPortrait
                                        key={member.id}
                                        member={member}
                                        className="size-9 rounded-full border-2 border-blame-void ring-1 ring-white/10"
                                    />
                                ))}
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-white/70">
                                    The usual suspects
                                </p>
                                <p className="mt-0.5 font-mono text-[9px] tracking-[0.12em] text-white/30 uppercase">
                                    Developers · designers · problem explainers
                                </p>
                            </div>
                            <div className="ml-auto hidden items-center gap-2 sm:flex">
                                <span className="size-1.5 rounded-full bg-blame-lime" />
                                <span className="font-mono text-[8px] tracking-[0.13em] text-white/32 uppercase">
                                    {content.hero_status}
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={220} className="lg:pt-4">
                    <HeroScene />
                </Reveal>
            </div>

            <Reveal delay={600}>
                <div className="mt-10 flex items-center justify-between border-t border-white/6 pt-5 sm:mt-16">
                    <p className="font-mono text-[8px] tracking-[0.2em] text-white/22 uppercase">
                        Scroll to open the case file
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
                        <span className="font-mono text-[8px] tracking-[0.16em] text-white/22 uppercase">
                            BV / 001
                        </span>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
