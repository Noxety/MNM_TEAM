import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyForm } from '@/components/admin/taxonomy-form';
import type { BreadcrumbItem } from '@/types';

export default function CreateDepartment() {
    return (
        <>
            <Head title="Add department" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title="Add a department"
                    description="Create a new home for responsibilities to be distributed to."
                />

                <TaxonomyForm kind="department" />
            </div>
        </>
    );
}

CreateDepartment.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Departments', href: '/admin/departments' },
        { title: 'Add department', href: '/admin/departments/create' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
