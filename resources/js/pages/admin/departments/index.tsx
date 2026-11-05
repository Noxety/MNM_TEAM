import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyTable } from '@/components/admin/taxonomy-table';
import { Button } from '@/components/ui/button';
import type { AdminDepartment, BreadcrumbItem } from '@/types';

export default function DepartmentsIndex({
    departments,
}: {
    departments: AdminDepartment[];
}) {
    return (
        <>
            <Head title="Departments" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title="Departments"
                    description="Group the team into plausible business units. Used by public filters and profile labels."
                    actions={
                        <Button asChild>
                            <Link href="/admin/departments/create">
                                <Plus />
                                Add department
                            </Link>
                        </Button>
                    }
                />

                <TaxonomyTable
                    kind="department"
                    items={departments}
                    basePath="/admin/departments"
                    addHref="/admin/departments/create"
                />
            </div>
        </>
    );
}

DepartmentsIndex.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Departments', href: '/admin/departments' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
