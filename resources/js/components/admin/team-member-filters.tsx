import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { AdminTeamMemberFilters, Department, TeamLevel } from '@/types';

export function AdminTeamMemberFilters({
    filters,
    levels,
    departments,
}: {
    filters: AdminTeamMemberFilters;
    levels: Pick<TeamLevel, 'id' | 'name' | 'slug' | 'is_active'>[];
    departments: Pick<Department, 'id' | 'name' | 'slug' | 'is_active'>[];
}) {
    const [search, setSearch] = useState(filters.search);

    useEffect(() => {
        setSearch(filters.search);
    }, [filters.search]);

    const apply = (overrides: Partial<AdminTeamMemberFilters>) => {
        const next = { ...filters, ...overrides, search };
        const params: Record<string, string> = {};

        if (next.search.trim() !== '') {
            params.search = next.search.trim();
        }

        if (next.level !== '' && next.level !== 'all') {
            params.level = next.level;
        }

        if (next.department !== '' && next.department !== 'all') {
            params.department = next.department;
        }

        if (next.status !== '' && next.status !== 'all') {
            params.status = next.status;
        }

        if (next.featured === 'yes') {
            params.featured = 'yes';
        }

        router.get('/admin/team-members', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    useEffect(() => {
        if (search === filters.search) {
            return;
        }

        const timer = window.setTimeout(() => {
            const params: Record<string, string> = {};

            if (search.trim() !== '') {
                params.search = search.trim();
            }

            if (filters.level !== '') {
                params.level = filters.level;
            }

            if (filters.department !== '') {
                params.department = filters.department;
            }

            if (filters.status !== '') {
                params.status = filters.status;
            }

            if (filters.featured === 'yes') {
                params.featured = 'yes';
            }

            router.get('/admin/team-members', params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 350);

        return () => window.clearTimeout(timer);
    }, [search, filters]);

    const hasFilters =
        filters.search !== '' ||
        filters.level !== '' ||
        filters.department !== '' ||
        filters.status !== '' ||
        filters.featured === 'yes';

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm lg:flex-row lg:items-center">
            <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search name, role, or slug…"
                    className="pl-9"
                    aria-label="Search team members"
                />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Select
                    value={filters.level || 'all'}
                    onValueChange={(value) =>
                        apply({ level: value === 'all' ? '' : value })
                    }
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All levels</SelectItem>
                        {levels.map((level) => (
                            <SelectItem key={level.id} value={String(level.id)}>
                                {level.name}
                                {!level.is_active ? ' (inactive)' : ''}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={filters.department || 'all'}
                    onValueChange={(value) =>
                        apply({ department: value === 'all' ? '' : value })
                    }
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All departments</SelectItem>
                        {departments.map((department) => (
                            <SelectItem
                                key={department.id}
                                value={String(department.id)}
                            >
                                {department.name}
                                {!department.is_active ? ' (inactive)' : ''}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={filters.status || 'all'}
                    onValueChange={(value) =>
                        apply({ status: value === 'all' ? '' : value })
                    }
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Hidden</SelectItem>
                    </SelectContent>
                </Select>

                <Select
                    value={filters.featured === 'yes' ? 'yes' : 'all'}
                    onValueChange={(value) =>
                        apply({ featured: value === 'yes' ? 'yes' : '' })
                    }
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Featured" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All profiles</SelectItem>
                        <SelectItem value="yes">Featured only</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {hasFilters && (
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                        router.get(
                            '/admin/team-members',
                            {},
                            {
                                preserveState: true,
                                preserveScroll: true,
                                replace: true,
                            },
                        )
                    }
                >
                    <X />
                    Clear
                </Button>
            )}
        </div>
    );
}
