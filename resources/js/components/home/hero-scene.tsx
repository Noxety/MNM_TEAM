import { useRef } from 'react';
import {
    AlertTriangle,
    Bug,
    CircleDot,
    GitCommitHorizontal,
    Radio,
    Terminal,
} from 'lucide-react';

export function HeroScene() {
    const tiltRef = useRef<HTMLDivElement>(null);

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        tiltRef.current?.style.setProperty('--scene-ry', `${x * 9}deg`);
        tiltRef.current?.style.setProperty('--scene-rx', `${y * -7}deg`);
    };

    const resetTilt = () => {
        tiltRef.current?.style.setProperty('--scene-ry', '0deg');
        tiltRef.current?.style.setProperty('--scene-rx', '0deg');
    };

    return (
        <div
            className="hero-stage relative mx-auto w-full max-w-[560px] touch-pan-y select-none"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            aria-hidden="true"
        >
            <div className="absolute top-[18%] left-[4%] size-40 rounded-full bg-blame-violet/20 blur-[80px]" />
            <div className="absolute right-[2%] bottom-[12%] size-44 rounded-full bg-blame-lime/10 blur-[90px]" />

            <div className="orbit-ring animate-spin-slow absolute top-[10%] left-1/2 aspect-square w-[86%] -translate-x-1/2 opacity-70" />
            <div className="orbit-ring animate-spin-slow-reverse absolute top-[19%] left-1/2 aspect-square w-[66%] -translate-x-1/2 opacity-50" />
            <div className="absolute top-[16%] left-1/2 size-[62%] -translate-x-1/2 rounded-full border border-dashed border-white/8" />

            <div className="animate-float absolute top-[8%] right-[7%] z-20">
                <div className="glass-panel flex items-center gap-2.5 rounded-xl px-3 py-2.5">
                    <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-blame-lime opacity-50" />
                        <span className="relative inline-flex size-2 rounded-full bg-blame-lime" />
                    </span>
                    <div>
                        <p className="font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
                            Live status
                        </p>
                        <p className="mt-0.5 text-[10px] font-semibold text-white/80">
                            Accountability degraded
                        </p>
                    </div>
                </div>
            </div>

            <div className="animate-float-delayed absolute top-[12%] left-[1%] z-20 hidden sm:block">
                <div className="glass-panel w-[152px] rounded-xl p-3.5">
                    <div className="flex items-center justify-between">
                        <AlertTriangle className="size-4 text-blame-amber" />
                        <span className="font-mono text-[7px] tracking-[0.18em] text-white/25">
                            DEPLOY / 04:59 PM
                        </span>
                    </div>
                    <p className="mt-3 text-[11px] font-semibold text-white/80">
                        Friday release?
                    </p>
                    <p className="mt-1 font-mono text-[8px] leading-4 text-white/35">
                        Rollback plan: prepared.
                        <br />
                        Emotional support: pending.
                    </p>
                </div>
            </div>

            <div
                ref={tiltRef}
                className="hero-scene-tilt relative z-10 mx-auto mt-[25%] w-[92%] transition-transform duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div className="glass-panel relative overflow-hidden rounded-[1.4rem] border-white/14 bg-blame-ink/90 shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)]">
                    <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                        <div className="flex items-center gap-1.5">
                            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="size-2.5 rounded-full bg-[#febc2e]" />
                            <span className="size-2.5 rounded-full bg-[#28c840]" />
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[8px] tracking-[0.14em] text-white/30 uppercase">
                            <Terminal className="size-3" />
                            blame_report.sh
                        </div>
                        <span className="text-white/20">···</span>
                    </div>

                    <div className="relative overflow-hidden px-4 py-5 sm:px-5">
                        <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-blame-lime/8 to-transparent" />
                        <div className="space-y-4 font-mono text-[10px] leading-[1.7] sm:text-[11px]">
                            <div>
                                <span className="text-blame-lime">➜</span>{' '}
                                <span className="text-white/40">
                                    ~/blameverse
                                </span>{' '}
                                <span className="text-white/75">
                                    git log --who-touched-this
                                </span>
                                <span className="animate-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-blame-lime" />
                            </div>

                            <div className="rounded-lg border border-white/7 bg-black/25 p-3">
                                <div className="flex items-center gap-2 text-white/35">
                                    <GitCommitHorizontal className="size-3.5 text-blame-cyan" />
                                    <span>latest_commit</span>
                                    <span className="flex-1 border-b border-dotted border-white/12" />
                                    <span className="text-white/70">
                                        mateo@prod
                                    </span>
                                </div>
                                <div className="mt-2 flex items-center gap-2 text-white/35">
                                    <CircleDot className="size-3.5 text-blame-pink" />
                                    <span>responsibility</span>
                                    <span className="flex-1 border-b border-dotted border-white/12" />
                                    <span className="text-blame-pink">
                                        NOT FOUND
                                    </span>
                                </div>
                                <div className="mt-2 flex items-center gap-2 text-white/35">
                                    <Radio className="size-3.5 text-blame-lime" />
                                    <span>confidence</span>
                                    <span className="flex-1 border-b border-dotted border-white/12" />
                                    <span className="text-blame-lime">
                                        99.9%
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1 text-[9px] sm:text-[10px]">
                                <p>
                                    <span className="text-blame-lime">✓</span>{' '}
                                    <span className="text-white/45">
                                        blame graph compiled in 0.42s
                                    </span>
                                </p>
                                <p>
                                    <span className="text-blame-amber">!</span>{' '}
                                    <span className="text-white/45">
                                        1 unresolved excuse detected
                                    </span>
                                </p>
                                <p className="text-white/30">
                                    hint: check the latest commit.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-white/7 pt-3">
                            <div className="flex items-center gap-2">
                                <span className="size-1.5 rounded-full bg-blame-lime shadow-[0_0_8px_rgba(200,255,61,0.8)]" />
                                <span className="font-mono text-[8px] tracking-[0.16em] text-white/35 uppercase">
                                    Live blame feed
                                </span>
                            </div>
                            <span className="font-mono text-[8px] text-white/20">
                                incident #404
                            </span>
                        </div>
                    </div>
                </div>

                <div className="animate-float-delayed absolute -right-2 -bottom-10 z-20 sm:-right-7">
                    <div className="glass-panel w-[158px] rounded-xl p-3.5">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[8px] tracking-[0.14em] text-white/30 uppercase">
                                Team uptime
                            </span>
                            <Bug className="size-3.5 text-blame-pink" />
                        </div>
                        <p className="mt-2 text-2xl font-black tracking-tight text-white">
                            99.9<span className="text-blame-lime">%</span>
                        </p>
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                            <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-blame-lime to-blame-cyan" />
                        </div>
                        <p className="mt-2 font-mono text-[7px] text-white/30">
                            remaining 0.1%: lunch
                        </p>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-[2%] left-[2%] z-20 hidden sm:block">
                <div className="relative size-16 [perspective:500px]">
                    <div className="cube-3d size-14">
                        <span className="cube-face cube-face-front" />
                        <span className="cube-face cube-face-back" />
                        <span className="cube-face cube-face-right" />
                        <span className="cube-face cube-face-left" />
                        <span className="cube-face cube-face-top" />
                        <span className="cube-face cube-face-bottom" />
                    </div>
                </div>
            </div>

            <div className="animate-float absolute right-[17%] bottom-[1%] z-20 hidden sm:flex">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 backdrop-blur-md">
                    <span className="size-1 rounded-full bg-blame-cyan" />
                    <span className="font-mono text-[7px] tracking-[0.16em] text-white/35 uppercase">
                        cache: probably fine
                    </span>
                </div>
            </div>
        </div>
    );
}
