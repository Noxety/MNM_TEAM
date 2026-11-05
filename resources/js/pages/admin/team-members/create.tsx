import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TeamMemberForm } from '@/components/admin/team-member-form';
import type { BreadcrumbItem, Department, TeamLevel } from '@/types';

export default function CreateTeamMember({
    levels,
    departments,
}: {
    levels: Pick<TeamLevel, 'id' | 'name' | 'slug' | 'badge_style'>[];
    departments: Pick<Department, 'id' | 'name' | 'slug'>[];
}) {
    return (
        <>
            <Head title="Add team member" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="New case file"
                    title="Add a team member"
                    description="Create the public profile, upload a portrait, and decide whether the world is ready."
                />

                <TeamMemberForm levels={levels} departments={departments} />
            </div>
        </>
    );
}

CreateTeamMember.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team members', href: '/admin/team-members' },
        { title: 'Add member', href: '/admin/team-members/create' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
