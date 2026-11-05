import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyForm } from '@/components/admin/taxonomy-form';
import type { AdminTeamLevel, BreadcrumbItem } from '@/types';

export default function EditTeamLevel({ level }: { level: AdminTeamLevel }) {
    return (
        <>
            <Head title={`Edit ${level.name}`} />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title={`Edit ${level.name}`}
                    description="Rename the tier, adjust its badge, or deactivate it. Deactivating hides its members from public filters."
                />

                <TaxonomyForm kind="level" item={level} showBadge />
            </div>
        </>
    );
}

EditTeamLevel.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team levels', href: '/admin/team-levels' },
        { title: 'Edit level', href: '/admin/team-levels' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
