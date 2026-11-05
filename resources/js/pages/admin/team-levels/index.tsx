import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyTable } from '@/components/admin/taxonomy-table';
import { Button } from '@/components/ui/button';
import type { AdminTeamLevel, BreadcrumbItem } from '@/types';

export default function TeamLevelsIndex({
    levels,
}: {
    levels: AdminTeamLevel[];
}) {
    return (
        <>
            <Head title="Team levels" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title="Team levels"
                    description="Manage seniority tiers, display order, and the colour of each badge."
                    actions={
                        <Button asChild>
                            <Link href="/admin/team-levels/create">
                                <Plus />
                                Add level
                            </Link>
                        </Button>
                    }
                />

                <TaxonomyTable
                    kind="level"
                    items={levels}
                    basePath="/admin/team-levels"
                    addHref="/admin/team-levels/create"
                />
            </div>
        </>
    );
}

TeamLevelsIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Team levels', href: '/admin/team-levels' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
