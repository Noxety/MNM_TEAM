import { Head, Link, router } from '@inertiajs/react';
import {
    ExternalLink,
    Pencil,
    Plus,
    Star,
    Trash2,
    UserRoundSearch,
} from 'lucide-react';
import { useState } from 'react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { AdminTeamMemberFilters as TeamMemberFiltersComponent } from '@/components/admin/team-member-filters';
import { Pagination } from '@/components/pagination';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type {
    AdminTeamMemberFilters,
    AdminTeamMemberRow,
    BreadcrumbItem,
    Department,
    Paginated,
    TeamLevel,
} from '@/types';

function initials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
}

export default function TeamMembersIndex({
    members,
    levels,
    departments,
    filters,
}: {
    members: Paginated<AdminTeamMemberRow>;
    levels: Pick<TeamLevel, 'id' | 'name' | 'slug' | 'is_active'>[];
    departments: Pick<Department, 'id' | 'name' | 'slug' | 'is_active'>[];
    filters: AdminTeamMemberFilters;
}) {
    const [deleteTarget, setDeleteTarget] = useState<AdminTeamMemberRow | null>(
        null,
    );
    const [deleting, setDeleting] = useState(false);

    const confirmDelete = () => {
        if (!deleteTarget) {
            return;
        }

        router.delete(`/admin/team-members/${deleteTarget.id}`, {
            preserveScroll: true,
            onStart: () => setDeleting(true),
            onFinish: () => setDeleting(false),
            onSuccess: () => setDeleteTarget(null),
        });
    };

    return (
        <>
            <Head title="Team members" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Roster management"
                    title="The usual suspects"
                    description="Create, publish, hide, and retire team profiles. Changes go live immediately."
                    actions={
                        <Button asChild>
                            <Link href="/admin/team-members/create">
                                <Plus />
                                Add team member
                            </Link>
                        </Button>
                    }
                />

                <TeamMemberFiltersComponent
                    filters={filters}
                    levels={levels}
                    departments={departments}
                />

                <div className="rounded-xl border border-border bg-card shadow-sm">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="ps-4">Member</TableHead>
                                <TableHead className="hidden lg:table-cell">
                                    Level
                                </TableHead>
                                <TableHead className="hidden xl:table-cell">
                                    Department
                                </TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden text-center md:table-cell">
                                    Order
                                </TableHead>
                                <TableHead className="hidden xl:table-cell">
                                    Updated
                                </TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {members.data.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="px-4 py-16 text-center whitespace-normal"
                                    >
                                        <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
                                            <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                                <UserRoundSearch className="size-5" />
                                            </span>
                                            <div>
                                                <p className="text-sm font-medium">
                                                    No suspects match this
                                                    description.
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    Adjust the filters or add a
                                                    new profile to the line-up.
                                                </p>
                                            </div>
                                            <Button
                                                asChild
                                                variant="outline"
                                                size="sm"
                                            >
                                                <Link href="/admin/team-members">
                                                    Clear filters
                                                </Link>
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}

                            {members.data.map((member) => (
                                <TableRow key={member.id}>
                                    <TableCell className="ps-4">
                                        <div className="flex items-center gap-3">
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
                                                <AvatarFallback className="rounded-lg bg-muted text-[11px] font-semibold">
                                                    {initials(member.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                    <p className="truncate text-sm font-medium">
                                                        {member.name}
                                                    </p>
                                                    {member.is_featured && (
                                                        <Star className="size-3 shrink-0 fill-amber-400 text-amber-400" />
                                                    )}
                                                </div>
                                                <p className="max-w-[220px] truncate text-xs text-muted-foreground">
                                                    {member.job_title}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden lg:table-cell">
                                        <Badge variant="outline">
                                            {member.level.name}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="hidden text-xs text-muted-foreground xl:table-cell">
                                        {member.department?.name ?? '—'}
                                    </TableCell>
                                    <TableCell>
                                        <span
                                            className={cn(
                                                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium',
                                                member.is_active
                                                    ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-700 dark:text-emerald-400'
                                                    : 'border-border bg-muted text-muted-foreground',
                                            )}
                                        >
                                            <span
                                                className={cn(
                                                    'size-1.5 rounded-full',
                                                    member.is_active
                                                        ? 'bg-emerald-500'
                                                        : 'bg-muted-foreground/50',
                                                )}
                                            />
                                            {member.is_active
                                                ? 'Published'
                                                : 'Hidden'}
                                        </span>
                                    </TableCell>
                                    <TableCell className="hidden text-center font-mono text-xs text-muted-foreground md:table-cell">
                                        {String(member.display_order).padStart(
                                            2,
                                            '0',
                                        )}
                                    </TableCell>
                                    <TableCell className="hidden text-xs text-muted-foreground xl:table-cell">
                                        {member.updated_at
                                            ? new Date(
                                                  member.updated_at,
                                              ).toLocaleDateString(undefined, {
                                                  month: 'short',
                                                  day: 'numeric',
                                                  year: 'numeric',
                                              })
                                            : '—'}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-1">
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="icon"
                                                className="size-8"
                                                title="View public profile"
                                            >
                                                <Link
                                                    href={`/team/${member.slug}`}
                                                    target="_blank"
                                                >
                                                    <ExternalLink className="size-3.5" />
                                                    <span className="sr-only">
                                                        View {member.name}
                                                    </span>
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="icon"
                                                className="size-8"
                                            >
                                                <Link
                                                    href={`/admin/team-members/${member.id}/edit`}
                                                >
                                                    <Pencil className="size-3.5" />
                                                    <span className="sr-only">
                                                        Edit {member.name}
                                                    </span>
                                                </Link>
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-muted-foreground hover:text-destructive"
                                                onClick={() =>
                                                    setDeleteTarget(member)
                                                }
                                            >
                                                <Trash2 className="size-3.5" />
                                                <span className="sr-only">
                                                    Delete {member.name}
                                                </span>
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row">
                        <p className="text-xs text-muted-foreground">
                            {members.total === 0
                                ? 'No profiles'
                                : `Showing ${members.from}-${members.to} of ${members.total}`}
                        </p>
                        <Pagination paginator={members} />
                    </div>
                </div>
            </div>

            <ConfirmDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Move this profile to witness protection?"
                description={`${deleteTarget?.name ?? 'This member'} will be soft-deleted and removed from the public site. The record can be recovered from the database.`}
                confirmLabel="Delete profile"
                onConfirm={confirmDelete}
                processing={deleting}
            />
        </>
    );
}

TeamMembersIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team members', href: '/admin/team-members' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
