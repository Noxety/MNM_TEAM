import { Link } from '@inertiajs/react';
import { ArrowUpRight, Crown, Users } from 'lucide-react';
import { Reveal } from '@/components/public/reveal';
import { TeamMemberCard } from '@/components/team/team-member-card';
import type { SiteContent, TeamMember } from '@/types';

export function FeaturedTeam({
    content,
    members,
}: {
    content: Pick<
        SiteContent['home'],
        'featured_heading' | 'featured_intro' | 'primary_cta_label'
    >;
    members: TeamMember[];
}) {
    const isBoss = (member: TeamMember) =>
        member.level?.display_order === 1 ||
        member.level?.slug === 'management' ||
        member.job_title.toLowerCase().includes('director');

    const bossMembers = members.filter(isBoss);
    const otherMembers = members.filter((member) => !isBoss(member));

    return (
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
            <div className="flex flex-col gap-6 border-b border-white/8 pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                        <span className="inline-flex size-8 items-center justify-center rounded-full border border-blame-lime/20 bg-blame-lime/8 text-blame-lime">
                            <Users className="size-3.5" />
                        </span>
                        <p className="font-mono text-[9px] tracking-[0.22em] text-white/35 uppercase">
                            Open case files · 01
                        </p>
                    </div>
                    <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] font-black tracking-[-0.055em] text-white">
                        {content.featured_heading}
                    </h2>
                    {content.featured_intro && (
                        <p className="mt-4 max-w-xl text-sm leading-7 text-white/45">
                            {content.featured_intro}
                        </p>
                    )}
                </div>

                <Link
                    href="/team"
                    prefetch
                    className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 px-4 py-2.5 text-xs font-semibold text-white/65 transition hover:border-blame-lime/35 hover:bg-blame-lime/8 hover:text-blame-lime"
                >
                    {content.primary_cta_label}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
            </div>

            {members.length > 0 ? (
                <>
                    {bossMembers.length > 0 && (
                        <div className="mt-8">
                            <Reveal>
                                <div className="relative overflow-hidden rounded-[2rem] border border-blame-amber/40 bg-gradient-to-br from-blame-amber/15 via-blame-panel to-blame-void p-6 shadow-[0_40px_120px_-50px_rgba(255,176,32,0.5)] sm:p-8">
                                    <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                                        <div>
                                            <p className="font-mono text-[9px] tracking-[0.22em] text-blame-amber/70 uppercase">
                                                The one who signs the blame
                                            </p>
                                            <h3 className="mt-2 text-[clamp(1.6rem,3.5vw,2.6rem)] font-black tracking-[-0.05em] text-white">
                                                Big Boss energy.
                                            </h3>
                                        </div>
                                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-blame-amber/40 bg-blame-amber/15 px-3 py-1.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#ffd37a] uppercase">
                                            <Crown className="size-3.5" />
                                            Crowned by acclamation
                                        </span>
                                    </div>
                                    <div className="mt-6 flex justify-center">
                                        {bossMembers.map((member) => (
                                            <div
                                                key={member.id}
                                                className="w-full max-w-md"
                                            >
                                                <TeamMemberCard
                                                    member={member}
                                                    compact
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    )}

                    {otherMembers.length > 0 && (
                        <div className="mt-8 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
                            {otherMembers.map((member, index) => (
                                <Reveal key={member.id} delay={index * 90}>
                                    <TeamMemberCard member={member} compact />
                                </Reveal>
                            ))}
                        </div>
                    )}
                </>
            ) : (
                <Reveal className="mt-8">
                    <div className="rounded-2xl border border-dashed border-white/12 bg-white/[0.02] px-6 py-14 text-center">
                        <p className="text-sm font-semibold text-white/65">
                            The team is currently between alibis.
                        </p>
                        <p className="mt-2 text-xs text-white/35">
                            Check back after the next sprint retrospective.
                        </p>
                    </div>
                </Reveal>
            )}
        </section>
    );
}
