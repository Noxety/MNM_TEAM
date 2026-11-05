import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Crown,
    FolderSearch,
    ShieldAlert,
    Users,
} from 'lucide-react';
import { Pagination } from '@/components/pagination';
import { Reveal } from '@/components/public/reveal';
import { TeamFilters } from '@/components/team/team-filters';
import { TeamMemberCard } from '@/components/team/team-member-card';
import type {
    Department,
    Paginated,
    TeamFilters as TeamFiltersData,
    TeamLevel,
    TeamMember,
} from '@/types';

type Props = {
    members: Paginated<TeamMember>;
    levels: TeamLevel[];
    departments: Department[];
    filters: TeamFiltersData;
};

export default function TeamIndex({
    members,
    levels,
    departments,
    filters,
}: Props) {
    const { site } = usePage().props;
    const team = site.team;

    const isBoss = (member: TeamMember) =>
        member.level?.display_order === 1 ||
        member.level?.slug === 'management' ||
        member.job_title.toLowerCase().includes('director');

    const bossMembers = members.data.filter(isBoss);
    const otherMembers = members.data.filter((member) => !isBoss(member));

    return (
        <>
            <Head title={site.seo.team_title}>
                <meta name="description" content={site.seo.team_description} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BlameVerse" />
                <meta property="og:title" content={site.seo.team_title} />
                <meta
                    property="og:description"
                    content={site.seo.team_description}
                />
                <meta property="og:image" content="/og-image.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={site.seo.team_title} />
                <meta
                    name="twitter:description"
                    content={site.seo.team_description}
                />
                <meta name="twitter:image" content="/og-image.png" />
            </Head>

            <section className="relative mx-auto max-w-7xl px-5 pt-10 pb-10 sm:px-8 sm:pt-16">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 -z-10 size-[28rem] rounded-full bg-blame-violet/10 blur-[110px]"
                />

                <Reveal>
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-white/30 uppercase transition hover:text-white/60"
                    >
                        <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" />
                        Back to the scene
                    </Link>
                </Reveal>

                <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.46fr] lg:items-end">
                    <div>
                        <Reveal delay={60}>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pr-3.5 pl-2">
                                <span className="inline-flex size-5 items-center justify-center rounded-full bg-blame-lime/10 text-blame-lime">
                                    <FolderSearch className="size-3" />
                                </span>
                                <span className="font-mono text-[9px] tracking-[0.14em] text-white/45 uppercase">
                                    {team.eyebrow}
                                </span>
                            </div>
                        </Reveal>

                        <Reveal delay={120}>
                            <h1 className="mt-7 max-w-3xl text-[clamp(3rem,7vw,6rem)] leading-[0.88] font-black tracking-[-0.065em] text-balance text-white">
                                {team.headline}
                            </h1>
                        </Reveal>

                        <Reveal delay={200}>
                            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/45 sm:text-[15px]">
                                {team.intro}
                            </p>
                        </Reveal>
                    </div>

                    <Reveal delay={280}>
                        <div className="glass-panel rounded-2xl p-5">
                            <div className="flex items-center justify-between border-b border-white/8 pb-3">
                                <span className="font-mono text-[8px] tracking-[0.18em] text-white/30 uppercase">
                                    Case file summary
                                </span>
                                <ShieldAlert className="size-4 text-blame-amber/70" />
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-3xl font-black tracking-[-0.05em] text-white">
                                        {String(members.total).padStart(2, '0')}
                                    </p>
                                    <p className="mt-1 font-mono text-[8px] tracking-[0.14em] text-white/30 uppercase">
                                        Active suspects
                                    </p>
                                </div>
                                <div>
                                    <p className="text-3xl font-black tracking-[-0.05em] text-white">
                                        {String(levels.length).padStart(2, '0')}
                                    </p>
                                    <p className="mt-1 font-mono text-[8px] tracking-[0.14em] text-white/30 uppercase">
                                        Seniority tiers
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2 border-t border-white/8 pt-3">
                                <Users className="size-3.5 text-blame-lime/70" />
                                <span className="font-mono text-[8px] tracking-[0.12em] text-white/28 uppercase">
                                    {departments.length} departments · 1 shared
                                    alibi
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {bossMembers.length > 0 && (
                <section className="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
                    <Reveal>
                        <div className="relative overflow-hidden rounded-[2rem] border border-blame-amber/40 bg-gradient-to-br from-blame-amber/15 via-blame-panel to-blame-void p-6 shadow-[0_40px_120px_-50px_rgba(255,176,32,0.5)] sm:p-8">
                            <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="font-mono text-[9px] tracking-[0.22em] text-blame-amber/70 uppercase">
                                        The one who signs the blame
                                    </p>
                                    <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.4rem)] font-black tracking-[-0.05em] text-white">
                                        Big Boss energy.
                                    </h2>
                                </div>
                                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-blame-amber/40 bg-blame-amber/15 px-3 py-1.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#ffd37a] uppercase">
                                    <Crown className="size-3.5" />
                                    Crowned by acclamation
                                </span>
                            </div>
                            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                                {bossMembers.map((member) => (
                                    <div
                                        key={member.id}
                                        className="mx-auto w-full max-w-md"
                                    >
                                        <TeamMemberCard member={member} />
                                    </div>
                                ))}
                            </div>
                            <p className="mt-5 text-center font-mono text-[9px] tracking-[0.16em] text-white/30 uppercase">
                                Meme certified · Not legally responsible
                            </p>
                        </div>
                    </Reveal>
                </section>
            )}

            <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
                <TeamFilters
                    filters={filters}
                    levels={levels}
                    departments={departments}
                    total={members.total}
                />

                {otherMembers.length > 0 ? (
                    <>
                        <div className="mt-8 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                            {otherMembers.map((member, index) => (
                                <Reveal
                                    key={member.id}
                                    delay={(index % 3) * 80}
                                >
                                    <TeamMemberCard member={member} />
                                </Reveal>
                            ))}
                        </div>

                        <div className="mt-12 flex flex-col items-center gap-4">
                            <Pagination paginator={members} tone="public" />
                            <p className="font-mono text-[8px] tracking-[0.16em] text-white/20 uppercase">
                                Page {members.current_page} of{' '}
                                {members.last_page} · {members.total} suspects
                                on file
                            </p>
                        </div>
                    </>
                ) : bossMembers.length === 0 ? (
                    <Reveal className="mt-8">
                        <div className="relative overflow-hidden rounded-[1.6rem] border border-dashed border-white/12 bg-white/[0.018] px-6 py-20 text-center">
                            <div className="mx-auto inline-flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white/35">
                                <FolderSearch className="size-6" />
                            </div>
                            <h2 className="mt-5 text-xl font-bold tracking-[-0.03em] text-white/80">
                                {team.empty_state}
                            </h2>
                            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-white/35">
                                The filter is doing its best. Try a broader
                                search, or reset the case entirely.
                            </p>
                            <Link
                                href="/team"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blame-lime px-4 py-2.5 text-xs font-bold text-blame-void transition-transform hover:-translate-y-0.5"
                            >
                                Reset all filters
                            </Link>
                        </div>
                    </Reveal>
                ) : null}
            </section>
        </>
    );
}
