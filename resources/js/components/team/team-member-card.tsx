import { Link } from '@inertiajs/react';
import { ArrowUpRight, Crown, Sparkles } from 'lucide-react';
import { LevelBadge } from '@/components/team/level-badge';
import { MemberPortrait } from '@/components/team/member-portrait';
import { cn } from '@/lib/utils';
import type { TeamMember } from '@/types';

export function TeamMemberCard({
    member,
    className,
    compact = false,
}: {
    member: TeamMember;
    className?: string;
    compact?: boolean;
}) {
    const isBoss = Boolean(
        member.level?.display_order === 1 ||
        member.level?.slug === 'management' ||
        member.level?.name?.toLowerCase().includes('management') ||
        member.job_title.toLowerCase().includes('director'),
    );

    return (
        <Link
            href={`/team/${member.slug}`}
            className={cn(
                'group relative flex min-w-0 flex-col outline-none',
                isBoss && 'lg:col-span-1',
                className,
            )}
            aria-label={`View ${member.name}'s profile`}
        >
            <div
                className={cn(
                    'relative overflow-hidden rounded-[1.6rem] border bg-blame-panel shadow-[0_30px_90px_-45px_rgba(0,0,0,0.95)] transition-[transform,border-color] duration-500 group-hover:-translate-y-1.5 group-focus-visible:ring-2 group-focus-visible:ring-blame-lime/70',
                    isBoss
                        ? 'border-blame-amber/60 bg-gradient-to-b from-blame-amber/12 to-blame-panel shadow-[0_30px_100px_-40px_rgba(255,176,32,0.7)] ring-2 ring-blame-amber/30 group-hover:border-blame-amber/80'
                        : 'border-white/10 group-hover:border-white/20',
                )}
            >
                {isBoss && (
                    <Crown
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-4 -right-4 size-28 rotate-12 text-blame-amber/15"
                    />
                )}
                <div
                    className={cn(
                        'relative aspect-[4/5] overflow-hidden',
                        compact && 'aspect-[4/4.6]',
                    )}
                >
                    <MemberPortrait
                        member={member}
                        className="absolute inset-0 size-full"
                        imageClassName="group-hover:scale-[1.045]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-black/5" />

                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
                        {isBoss ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-blame-amber/40 bg-blame-amber/15 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-[#ffd37a] uppercase backdrop-blur-md">
                                <Crown className="size-3.5" />
                                Big Boss
                            </span>
                        ) : (
                            <LevelBadge
                                name={member.level?.name ?? 'Level'}
                                style={member.level?.badge_style}
                            />
                        )}
                        {member.is_featured && (
                            <span className="inline-flex size-7 items-center justify-center rounded-full border border-white/15 bg-black/35 text-blame-lime backdrop-blur-md">
                                <Sparkles className="size-3.5" />
                            </span>
                        )}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4">
                        {member.current_status && (
                            <div className="mb-3 flex w-fit max-w-full items-center gap-2 rounded-full border border-white/10 bg-black/45 py-1.5 pr-3 pl-2.5 backdrop-blur-md">
                                <span className="relative flex size-1.5 shrink-0">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-blame-lime opacity-50" />
                                    <span className="relative inline-flex size-1.5 rounded-full bg-blame-lime" />
                                </span>
                                <span className="truncate font-mono text-[9px] tracking-[0.06em] text-white/70">
                                    {member.current_status}
                                </span>
                            </div>
                        )}
                        <div className="flex items-end justify-between gap-3">
                            <div className="min-w-0">
                                <h3
                                    className={cn(
                                        'truncate leading-tight font-bold tracking-[-0.035em] text-white',
                                        isBoss
                                            ? 'text-[1.6rem] text-blame-amber'
                                            : 'text-[1.35rem]',
                                    )}
                                >
                                    {member.name}
                                </h3>
                                <p className="mt-1 truncate text-[11px] text-white/50">
                                    {member.job_title}
                                </p>
                            </div>
                            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/6 text-white/70 backdrop-blur-md transition-all duration-300 group-hover:rotate-6 group-hover:border-blame-lime/50 group-hover:bg-blame-lime group-hover:text-blame-void">
                                <ArrowUpRight className="size-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {isBoss ? (
                <p className="mt-4 line-clamp-2 px-1 text-[13px] leading-5 text-blame-amber/70 transition-colors duration-300 group-hover:text-blame-amber">
                    “{member.tagline ?? 'I approved this. Probably.'}” — signed,
                    the boss
                </p>
            ) : (
                member.tagline && (
                    <p className="mt-4 line-clamp-2 px-1 text-[13px] leading-5 text-white/42 transition-colors duration-300 group-hover:text-white/65">
                        “{member.tagline}”
                    </p>
                )
            )}
        </Link>
    );
}
