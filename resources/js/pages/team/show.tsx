import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowUpRight,
    AtSign,
    BriefcaseBusiness,
    Bug,
    Github,
    Globe2,
    Linkedin,
    Quote,
    Sparkles,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/public/reveal';
import { LevelBadge } from '@/components/team/level-badge';
import { MemberPortrait } from '@/components/team/member-portrait';
import { TeamMemberCard } from '@/components/team/team-member-card';
import { TeamPhotoGallery } from '@/components/team/team-photo-gallery';
import type { TeamMember } from '@/types';

const socialIcons: Record<string, { label: string; icon: LucideIcon }> = {
    github: { label: 'GitHub', icon: Github },
    linkedin: { label: 'LinkedIn', icon: Linkedin },
    x: { label: 'X', icon: AtSign },
    website: { label: 'Website', icon: Globe2 },
};

export default function TeamShow({
    member,
    related,
}: {
    member: TeamMember;
    related: TeamMember[];
}) {
    const socialEntries = Object.entries(member.social_links).filter(
        ([, url]) => Boolean(url),
    );
    const description =
        member.tagline ??
        `${member.name} is ${member.job_title} at BlameVerse.`;

    return (
        <>
            <Head title={`${member.name} — BlameVerse`}>
                <meta name="description" content={description} />
                <meta property="og:type" content="profile" />
                <meta property="og:site_name" content="BlameVerse" />
                <meta
                    property="og:title"
                    content={`${member.name} — ${member.job_title}`}
                />
                <meta property="og:description" content={description} />
                <meta
                    property="og:image"
                    content={member.profile_photo_url ?? '/og-image.png'}
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content={`${member.name} — ${member.job_title}`}
                />
                <meta name="twitter:description" content={description} />
                <meta
                    name="twitter:image"
                    content={member.profile_photo_url ?? '/og-image.png'}
                />
            </Head>

            <section className="relative mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-14">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 -z-10 size-[26rem] rounded-full bg-blame-lime/6 blur-[110px]"
                />

                <Reveal>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href="/team"
                            className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase transition hover:text-white/60"
                        >
                            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
                            Back to the line-up
                        </Link>
                        <span className="font-mono text-[8px] tracking-[0.16em] text-white/20 uppercase">
                            Case file · BV-{String(member.id).padStart(4, '0')}
                        </span>
                    </div>
                </Reveal>

                <div className="mt-8 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
                    <Reveal delay={80}>
                        <div className="lg:sticky lg:top-24">
                            <div className="relative rounded-[1.8rem] border border-white/10 bg-blame-panel p-2 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)]">
                                <MemberPortrait
                                    member={member}
                                    eager
                                    className="aspect-[4/5] rounded-[1.35rem]"
                                />

                                <div className="pointer-events-none absolute inset-2 rounded-[1.35rem] bg-gradient-to-t from-black/90 via-transparent to-black/10" />

                                <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3">
                                    <LevelBadge
                                        name={member.level.name}
                                        style={member.level.badge_style}
                                    />
                                    {member.is_featured && (
                                        <span className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-blame-lime backdrop-blur-md">
                                            <Sparkles className="size-4" />
                                        </span>
                                    )}
                                </div>

                                <div className="absolute inset-x-5 bottom-5">
                                    {member.current_status && (
                                        <div className="flex items-center gap-2 rounded-full border border-white/12 bg-black/45 py-2 pr-3.5 pl-3 backdrop-blur-md">
                                            <span className="relative flex size-1.5 shrink-0">
                                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blame-lime opacity-50" />
                                                <span className="relative inline-flex size-1.5 rounded-full bg-blame-lime" />
                                            </span>
                                            <span className="truncate font-mono text-[9px] tracking-[0.05em] text-white/70">
                                                {member.current_status}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <a
                                    href={`/team?level=${member.level.slug}`}
                                    className="group rounded-xl border border-white/9 bg-white/[0.025] px-4 py-3 transition hover:border-white/18"
                                >
                                    <p className="font-mono text-[8px] tracking-[0.16em] text-white/25 uppercase">
                                        Level
                                    </p>
                                    <p className="mt-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-white/65 group-hover:text-white">
                                        {member.level.name}
                                        <ArrowUpRight className="size-3 text-white/25 transition group-hover:text-blame-lime" />
                                    </p>
                                </a>
                                {member.department ? (
                                    <a
                                        href={`/team?department=${member.department.slug}`}
                                        className="group rounded-xl border border-white/9 bg-white/[0.025] px-4 py-3 transition hover:border-white/18"
                                    >
                                        <p className="font-mono text-[8px] tracking-[0.16em] text-white/25 uppercase">
                                            Department
                                        </p>
                                        <p className="mt-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-white/65 group-hover:text-white">
                                            {member.department.name}
                                            <ArrowUpRight className="size-3 text-white/25 transition group-hover:text-blame-lime" />
                                        </p>
                                    </a>
                                ) : (
                                    <div className="rounded-xl border border-white/9 bg-white/[0.025] px-4 py-3">
                                        <p className="font-mono text-[8px] tracking-[0.16em] text-white/25 uppercase">
                                            Department
                                        </p>
                                        <p className="mt-1.5 text-xs font-semibold text-white/40">
                                            Independently blamed
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Reveal>

                    <div className="min-w-0">
                        <Reveal delay={130}>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/4 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-white/45 uppercase">
                                    <BriefcaseBusiness className="size-3" />
                                    {member.department?.name ?? 'Unassigned'}
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-blame-lime/20 bg-blame-lime/6 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-blame-lime/80 uppercase">
                                    <span className="size-1 rounded-full bg-blame-lime" />
                                    On the record
                                </span>
                            </div>

                            <h1 className="mt-5 text-[clamp(3rem,6.5vw,5.6rem)] leading-[0.9] font-black tracking-[-0.065em] text-balance text-white">
                                {member.name}
                            </h1>
                            <p className="mt-3 text-base font-medium text-white/50 sm:text-lg">
                                {member.job_title}
                            </p>
                        </Reveal>

                        {member.tagline && (
                            <Reveal delay={200}>
                                <blockquote className="mt-7 flex gap-3 border-l-2 border-blame-lime/50 pl-5">
                                    <Quote className="mt-1 size-4 shrink-0 text-blame-lime/60" />
                                    <p className="text-lg leading-8 font-medium tracking-[-0.015em] text-white/72 sm:text-xl">
                                        {member.tagline}
                                    </p>
                                </blockquote>
                            </Reveal>
                        )}

                        {member.bio && (
                            <Reveal delay={260}>
                                <div className="mt-8">
                                    <p className="font-mono text-[9px] tracking-[0.2em] text-white/28 uppercase">
                                        The official story
                                    </p>
                                    <p className="mt-3 text-sm leading-7 whitespace-pre-line text-white/45">
                                        {member.bio}
                                    </p>
                                </div>
                            </Reveal>
                        )}

                        {member.skills.length > 0 && (
                            <Reveal delay={320}>
                                <div className="mt-8">
                                    <p className="font-mono text-[9px] tracking-[0.2em] text-white/28 uppercase">
                                        Alleged competencies
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {member.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[11px] font-medium text-white/55"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        )}

                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            {member.favorite_excuse && (
                                <Reveal delay={360}>
                                    <div className="group relative h-full overflow-hidden rounded-2xl border border-blame-pink/15 bg-blame-pink/[0.045] p-5">
                                        <Bug className="size-4 text-blame-pink/70" />
                                        <p className="mt-4 font-mono text-[8px] tracking-[0.16em] text-blame-pink/60 uppercase">
                                            Favourite excuse
                                        </p>
                                        <p className="mt-2 text-sm leading-6 font-medium text-white/65">
                                            “{member.favorite_excuse}”
                                        </p>
                                    </div>
                                </Reveal>
                            )}

                            {member.superpower && (
                                <Reveal delay={400}>
                                    <div className="group relative h-full overflow-hidden rounded-2xl border border-blame-cyan/15 bg-blame-cyan/[0.045] p-5">
                                        <Zap className="size-4 text-blame-cyan/70" />
                                        <p className="mt-4 font-mono text-[8px] tracking-[0.16em] text-blame-cyan/60 uppercase">
                                            Superpower
                                        </p>
                                        <p className="mt-2 text-sm leading-6 font-medium text-white/65">
                                            {member.superpower}
                                        </p>
                                    </div>
                                </Reveal>
                            )}
                        </div>

                        {socialEntries.length > 0 && (
                            <Reveal delay={440}>
                                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/8 pt-6">
                                    <span className="mr-2 font-mono text-[8px] tracking-[0.16em] text-white/25 uppercase">
                                        Follow the paper trail
                                    </span>
                                    {socialEntries.map(([key, url]) => {
                                        const meta = socialIcons[key] ?? {
                                            label: key,
                                            icon: Globe2,
                                        };
                                        const Icon = meta.icon;

                                        return (
                                            <a
                                                key={key}
                                                href={url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[11px] font-medium text-white/50 transition hover:border-blame-lime/30 hover:text-blame-lime"
                                            >
                                                <Icon className="size-3.5" />
                                                {meta.label}
                                            </a>
                                        );
                                    })}
                                </div>
                            </Reveal>
                        )}
                    </div>
                </div>
            </section>

            <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
                <TeamPhotoGallery photos={member.gallery} />
            </div>

            {related.length > 0 && (
                <section className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
                    <div className="flex items-end justify-between gap-4 border-b border-white/8 pb-6">
                        <div>
                            <p className="font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase">
                                Known associates
                            </p>
                            <h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl">
                                Also in the group chat.
                            </h2>
                        </div>
                        <Link
                            href="/team"
                            className="group hidden items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-xs font-semibold text-white/55 transition hover:border-white/25 hover:text-white sm:inline-flex"
                        >
                            View all suspects
                            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </div>

                    <div className="mt-7 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((person, index) => (
                            <Reveal key={person.id} delay={index * 80}>
                                <TeamMemberCard member={person} />
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}
