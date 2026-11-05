import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TeamMemberForm } from '@/components/admin/team-member-form';
import type {
    AdminTeamMember,
    BreadcrumbItem,
    Department,
    TeamLevel,
} from '@/types';

export default function EditTeamMember({
    member,
    levels,
    departments,
}: {
    member: AdminTeamMember;
    levels: Pick<TeamLevel, 'id' | 'name' | 'slug' | 'badge_style'>[];
    departments: Pick<Department, 'id' | 'name' | 'slug'>[];
}) {
    return (
        <>
            <Head title={`Edit ${member.name}`} />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Case file amendment"
                    title={`Edit ${member.name}`}
                    description="Update the public story, swap the evidence, or quietly revise the alibi."
                />

                <TeamMemberForm
                    member={member}
                    levels={levels}
                    departments={departments}
                />
            </div>
        </>
    );
}

EditTeamMember.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team members', href: '/admin/team-members' },
        { title: 'Edit member', href: '/admin/team-members' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
