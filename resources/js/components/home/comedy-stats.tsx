import { Reveal } from '@/components/public/reveal';
import type { SiteContent } from '@/types';

export function ComedyStats({
    stats,
}: {
    stats: SiteContent['home']['stats'];
}) {
    if (stats.length === 0) {
        return null;
    }

    return (
        <section
            aria-label="Company statistics, loosely defined"
            className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
        >
            <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <p className="font-mono text-[9px] tracking-[0.22em] text-blame-lime/70 uppercase">
                        Metrics that matter
                    </p>
                    <h2 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-white/80">
                        Numbers we are willing to stand behind.
                    </h2>
                </div>
                <p className="hidden font-mono text-[9px] tracking-[0.14em] text-white/25 uppercase sm:block">
                    Audited by nobody
                </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/9 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Reveal
                        key={`${stat.value}-${stat.label}`}
                        delay={index * 80}
                        className="group relative overflow-hidden bg-blame-void p-6 sm:p-7"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[8px] tracking-[0.2em] text-white/25 uppercase">
                                Metric / {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="size-1.5 rounded-full bg-blame-lime/50 transition-colors duration-300 group-hover:bg-blame-lime" />
                        </div>

                        <p className="mt-10 text-[clamp(2.7rem,5vw,4.2rem)] leading-none font-black tracking-[-0.06em] text-white transition-colors duration-300 group-hover:text-blame-lime">
                            {stat.value}
                        </p>
                        <p className="mt-4 text-sm leading-5 font-semibold text-white/72">
                            {stat.label}
                        </p>
                        {stat.note && (
                            <p className="mt-1.5 text-[11px] leading-5 text-white/32">
                                {stat.note}
                            </p>
                        )}

                        <span className="absolute right-5 bottom-5 font-mono text-[8px] text-white/12">
                            BV-{String(index + 1).padStart(3, '0')}
                        </span>
                        <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-blame-lime via-blame-lime/40 to-transparent transition-all duration-700 group-hover:w-full" />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
