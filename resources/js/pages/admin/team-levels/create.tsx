import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyForm } from '@/components/admin/taxonomy-form';
import type { BreadcrumbItem } from '@/types';

export default function CreateTeamLevel() {
    return (
        <>
            <Head title="Add team level" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title="Add a team level"
                    description="Define a new seniority tier. Pick a badge colour that suggests authority without promising it."
                />

                <TaxonomyForm kind="level" showBadge />
            </div>
        </>
    );
}

CreateTeamLevel.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team levels', href: '/admin/team-levels' },
        { title: 'Add level', href: '/admin/team-levels/create' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
