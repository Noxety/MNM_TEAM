import { cn } from '@/lib/utils';

const badgeStyles: Record<string, string> = {
    lime: 'border-blame-lime/25 bg-blame-lime/10 text-blame-lime',
    violet: 'border-blame-violet/30 bg-blame-violet/12 text-[#c4b5fd]',
    cyan: 'border-blame-cyan/25 bg-blame-cyan/10 text-blame-cyan',
    amber: 'border-blame-amber/25 bg-blame-amber/10 text-[#ffd37a]',
    pink: 'border-blame-pink/25 bg-blame-pink/10 text-[#ff9ab4]',
    slate: 'border-white/15 bg-white/6 text-white/65',
};

export function LevelBadge({
    name,
    style,
    className,
    dot = true,
}: {
    name: string;
    style?: string | null;
    className?: string;
    dot?: boolean;
}) {
    const badgeClassName = badgeStyles[style ?? 'slate'] ?? badgeStyles.slate;

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase backdrop-blur-md',
                badgeClassName,
                className,
            )}
        >
            {dot && <span className="size-1 rounded-full bg-current" />}
            {name}
        </span>
    );
}
