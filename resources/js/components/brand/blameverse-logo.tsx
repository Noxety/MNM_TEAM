import { cn } from '@/lib/utils';

type BlameVerseLogoProps = {
    className?: string;
    showTagline?: boolean;
    markOnly?: boolean;
};

export function BlameVerseMark({ className }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                'relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-blame-lime text-blame-void shadow-[0_0_30px_-8px_rgba(200,255,61,0.65)]',
                className,
            )}
        >
            <svg
                viewBox="0 0 32 32"
                className="size-[22px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M16 8.2a6 6 0 0 1 6 6v2.6a6 6 0 0 1-12 0v-2.6a6 6 0 0 1 6-6Z"
                    fill="currentColor"
                />
                <path
                    d="M10.2 15H4.8M21.8 15h5.4M10.4 20.4l-4.8 2.7M21.6 20.4l4.8 2.7M11 11.5 6.7 7.8M21 11.5l4.3-3.7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <circle cx="16" cy="14" r="1.6" fill="#c8ff3d" />
            </svg>
        </span>
    );
}

export function BlameVerseLogo({
    className,
    showTagline = false,
    markOnly = false,
}: BlameVerseLogoProps) {
    return (
        <span className={cn('inline-flex items-center gap-2.5', className)}>
            <BlameVerseMark />
            {!markOnly && (
                <span className="flex flex-col">
                    <span className="text-[15px] leading-none font-black tracking-[-0.045em] text-white">
                        BLAME<span className="text-blame-lime">VERSE</span>
                        <span className="ml-0.5 align-super text-[7px] font-medium text-white/35">
                            ®
                        </span>
                    </span>
                    {showTagline && (
                        <span className="mt-1.5 font-mono text-[8px] tracking-[0.2em] text-white/35 uppercase">
                            We Code. You Blame.
                        </span>
                    )}
                </span>
            )}
        </span>
    );
}
