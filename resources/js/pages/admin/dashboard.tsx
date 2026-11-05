import { Head, Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    CalendarDays,
    FolderCog,
    Layers3,
    LayoutGrid,
    PenLine,
    Plus,
    Sparkles,
    Star,
    Users,
    UserCheck,
    Globe2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

type RecentMember = {
    id: number;
    name: string;
    job_title: string;
    profile_photo_url: string | null;
    level: string;
    is_active: boolean;
    updated_at: string | null;
};

type Stats = {
    total_members: number;
    active_members: number;
    featured_members: number;
    departments: number;
    levels: number;
};

function initials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
}

const quickActions = [
    {
        title: 'Add a team member',
        description: 'Open a new case file for a colleague.',
        href: '/admin/team-members/create',
        icon: Plus,
    },
    {
        title: 'Manage team levels',
        description: 'Reorder seniority and badge treatments.',
        href: '/admin/team-levels',
        icon: Layers3,
    },
    {
        title: 'Manage departments',
        description: 'Keep the org chart plausibly current.',
        href: '/admin/departments',
        icon: FolderCog,
    },
    {
        title: 'Edit website content',
        description: 'Rewrite headline copy, stats, and excuses.',
        href: '/admin/content',
        icon: PenLine,
    },
];

export default function AdminDashboard({
    stats,
    recentMembers,
    admin,
    today,
}: {
    stats: Stats;
    recentMembers: RecentMember[];
    admin: string | null;
    today: string;
}) {
    const cards: {
        label: string;
        value: number;
        hint: string;
        icon: LucideIcon;
        className: string;
    }[] = [
        {
            label: 'Total members',
            value: stats.total_members,
            hint: 'Including archived profiles',
            icon: Users,
            className: 'bg-primary/8 text-primary',
        },
        {
            label: 'Active on site',
            value: stats.active_members,
            hint: 'Publicly visible suspects',
            icon: UserCheck,
            className:
                'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Featured',
            value: stats.featured_members,
            hint: 'Currently on the homepage',
            icon: Star,
            className: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Departments',
            value: stats.departments,
            hint: 'Independent blame centres',
            icon: FolderCog,
            className: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
        },
        {
            label: 'Team levels',
            value: stats.levels,
            hint: 'Seniority, loosely defined',
            icon: Layers3,
            className: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
        },
    ];

    return (
        <>
            <Head title="Admin dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Admin console"
                    title={`Welcome back, ${admin ?? 'operator'}.`}
                    description={`${today} · The blame graph is current. No unresolved ownership detected.`}
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <Link href="/" target="_blank">
                                    <Globe2 />
                                    View site
                                </Link>
                            </Button>
                            <Button asChild>
                                <Link href="/admin/team-members/create">
                                    <Plus />
                                    Add member
                                </Link>
                            </Button>
                        </>
                    }
                />

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                    {cards.map((card) => (
                        <div
                            key={card.label}
                            className="rounded-xl border border-border bg-card p-4 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground">
                                        {card.label}
                                    </p>
                                    <p className="mt-2 text-3xl font-semibold tracking-tight">
                                        {card.value}
                                    </p>
                                </div>
                                <span
                                    className={cn(
                                        'inline-flex size-9 items-center justify-center rounded-lg',
                                        card.className,
                                    )}
                                >
                                    <card.icon className="size-4" />
                                </span>
                            </div>
                            <p className="mt-3 border-t border-border pt-2 text-[11px] text-muted-foreground">
                                {card.hint}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
                    <section className="rounded-xl border border-border bg-card shadow-sm">
                        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border px-5 py-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <LayoutGrid className="size-4 text-muted-foreground" />
                                    <h2 className="text-sm font-semibold">
                                        Recently updated profiles
                                    </h2>
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    The latest edits, alibi revisions, and photo
                                    swaps.
                                </p>
                            </div>
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/admin/team-members">
                                    View all
                                    <ArrowUpRight />
                                </Link>
                            </Button>
                        </div>

                        {recentMembers.length > 0 ? (
                            <div className="divide-y divide-border">
                                {recentMembers.map((member) => (
                                    <div
                                        key={member.id}
                                        className="flex items-center gap-3 px-5 py-3.5"
                                    >
                                        <Avatar className="size-10 rounded-lg border border-border">
                                            {member.profile_photo_url && (
                                                <AvatarImage
                                                    src={
                                                        member.profile_photo_url
                                                    }
                                                    alt={member.name}
                                                    className="object-cover"
                                                />
                                            )}
                                            <AvatarFallback className="rounded-lg text-xs font-semibold">
                                                {initials(member.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2">
                                                <p className="truncate text-sm font-medium">
                                                    {member.name}
                                                </p>
                                                <Badge
                                                    variant="outline"
                                                    className={cn(
                                                        'text-[10px]',
                                                        member.is_active
                                                            ? 'border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                                                            : 'text-muted-foreground',
                                                    )}
                                                >
                                                    {member.is_active
                                                        ? 'Active'
                                                        : 'Hidden'}
                                                </Badge>
                                            </div>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {member.job_title} ·{' '}
                                                {member.level}
                                            </p>
                                        </div>
                                        <div className="hidden text-right sm:block">
                                            <p className="text-[11px] text-muted-foreground">
                                                {member.updated_at ??
                                                    'Just now'}
                                            </p>
                                            <Link
                                                href={`/admin/team-members/${member.id}/edit`}
                                                className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-foreground hover:underline"
                                            >
                                                Edit
                                                <ArrowUpRight className="size-3" />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="px-5 py-12 text-center text-sm text-muted-foreground">
                                No profiles yet. Add the first suspect.
                            </div>
                        )}
                    </section>

                    <div className="flex flex-col gap-6">
                        <section className="rounded-xl border border-border bg-card shadow-sm">
                            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                                <Sparkles className="size-4 text-muted-foreground" />
                                <h2 className="text-sm font-semibold">
                                    Quick actions
                                </h2>
                            </div>
                            <div className="divide-y divide-border">
                                {quickActions.map((action) => (
                                    <Link
                                        key={action.href}
                                        href={action.href}
                                        className="group flex items-start gap-3 px-5 py-3.5 transition hover:bg-muted/50"
                                    >
                                        <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition group-hover:bg-primary group-hover:text-primary-foreground">
                                            <action.icon className="size-4" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-sm font-medium">
                                                {action.title}
                                            </span>
                                            <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                                                {action.description}
                                            </span>
                                        </span>
                                        <ArrowUpRight className="ml-auto size-3.5 shrink-0 text-muted-foreground/40 transition group-hover:text-foreground" />
                                    </Link>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-5 shadow-sm">
                            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                <CalendarDays className="size-4" />
                                Release etiquette
                            </div>
                            <p className="mt-3 text-sm leading-6 font-medium">
                                It is not Friday. You are technically allowed to
                                deploy.
                            </p>
                            <p className="mt-2 text-xs leading-5 text-muted-foreground">
                                Always keep the previous release warm and a
                                rollback plan within reach.
                            </p>
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="mt-4"
                            >
                                <Link href="/admin/content">
                                    Review website copy
                                    <ArrowUpRight />
                                </Link>
                            </Button>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin',
        },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
