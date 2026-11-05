import { Head } from '@inertiajs/react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { TaxonomyForm } from '@/components/admin/taxonomy-form';
import type { AdminDepartment, BreadcrumbItem } from '@/types';

export default function EditDepartment({
    department,
}: {
    department: AdminDepartment;
}) {
    return (
        <>
            <Head title={`Edit ${department.name}`} />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Taxonomy"
                    title={`Edit ${department.name}`}
                    description="Update the department details. Deactivating it hides its members from public filters."
                />

                <TaxonomyForm kind="department" item={department} />
            </div>
        </>
    );
}

EditDepartment.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Departments', href: '/admin/departments' },
        { title: 'Edit department', href: '/admin/departments' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
