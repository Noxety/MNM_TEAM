import { Bug } from 'lucide-react';

export function MarqueeStrip({ items }: { items: string[] }) {
    const phrases = items.length > 0 ? items : ['We Code. You Blame.'];

    return (
        <section
            aria-label="BlameVerse slogans"
            className="relative mt-4 border-y border-white/8 bg-white/[0.018] py-4 sm:mt-8"
        >
            <div className="hover-marquee overflow-hidden">
                <div className="animate-marquee flex w-max items-center">
                    {[0, 1].map((copy) => (
                        <div
                            key={copy}
                            aria-hidden={copy === 1}
                            className="flex shrink-0 items-center"
                        >
                            {phrases.map((phrase, index) => (
                                <span
                                    key={`${copy}-${index}`}
                                    className="flex items-center gap-5 pr-5 font-mono text-[10px] font-medium tracking-[0.22em] whitespace-nowrap text-white/40 uppercase sm:text-[11px]"
                                >
                                    <span>{phrase}</span>
                                    <Bug className="size-3.5 shrink-0 text-blame-lime/55" />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-blame-void to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-blame-void to-transparent" />
        </section>
    );
}
