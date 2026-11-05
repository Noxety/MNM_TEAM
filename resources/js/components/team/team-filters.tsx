import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type {
    Department,
    TeamFilters as TeamFiltersData,
    TeamLevel,
} from '@/types';

type Props = {
    filters: TeamFiltersData;
    levels: TeamLevel[];
    departments: Department[];
    total: number;
};

export function TeamFilters({ filters, levels, departments, total }: Props) {
    const [search, setSearch] = useState(filters.search);

    useEffect(() => {
        setSearch(filters.search);
    }, [filters.search]);

    const applyFilters = (overrides: Partial<TeamFiltersData>) => {
        const next = { ...filters, ...overrides, search };
        const params: Record<string, string> = {};

        if (next.search.trim() !== '') {
            params.search = next.search.trim();
        }

        if (next.level !== '') {
            params.level = next.level;
        }

        if (next.department !== '') {
            params.department = next.department;
        }

        if (next.featured) {
            params.featured = '1';
        }

        router.get('/team', params, {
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

            if (filters.featured) {
                params.featured = '1';
            }

            router.get('/team', params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 350);

        return () => window.clearTimeout(timer);
    }, [
        search,
        filters.search,
        filters.level,
        filters.department,
        filters.featured,
    ]);

    const activeFilters =
        (filters.search !== '' ? 1 : 0) +
        (filters.level !== '' ? 1 : 0) +
        (filters.department !== '' ? 1 : 0) +
        (filters.featured ? 1 : 0);

    return (
        <div className="relative rounded-[1.6rem] border border-white/10 bg-blame-panel/55 p-4 backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/25" />
                        <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by name, role, or excuse…"
                            aria-label="Search the team"
                            className="h-11 rounded-xl border-white/12 bg-black/20 pr-10 pl-10 text-sm text-white placeholder:text-white/25 focus-visible:border-blame-lime/50 focus-visible:ring-blame-lime/15"
                        />
                        {search !== '' && (
                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                className="absolute top-1/2 right-2.5 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-white/35 transition hover:bg-white/8 hover:text-white"
                                aria-label="Clear search"
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 xl:flex xl:items-center">
                        <Select
                            value={filters.level || 'all'}
                            onValueChange={(value) =>
                                applyFilters({
                                    level: value === 'all' ? '' : value,
                                })
                            }
                        >
                            <SelectTrigger className="h-11 w-full rounded-xl border-white/12 bg-black/20 text-xs text-white/70 xl:w-[150px]">
                                <SelectValue placeholder="All levels" />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-blame-panel text-white">
                                <SelectItem value="all">All levels</SelectItem>
                                {levels.map((level) => (
                                    <SelectItem
                                        key={level.id}
                                        value={level.slug}
                                    >
                                        {level.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select
                            value={filters.department || 'all'}
                            onValueChange={(value) =>
                                applyFilters({
                                    department: value === 'all' ? '' : value,
                                })
                            }
                        >
                            <SelectTrigger className="h-11 w-full rounded-xl border-white/12 bg-black/20 text-xs text-white/70 xl:w-[170px]">
                                <SelectValue placeholder="All departments" />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-blame-panel text-white">
                                <SelectItem value="all">
                                    All departments
                                </SelectItem>
                                {departments.map((department) => (
                                    <SelectItem
                                        key={department.id}
                                        value={department.slug}
                                    >
                                        {department.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                applyFilters({ featured: !filters.featured })
                            }
                            aria-pressed={filters.featured}
                            className={cn(
                                'inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition xl:flex-none',
                                filters.featured
                                    ? 'border-blame-lime/40 bg-blame-lime/12 text-blame-lime'
                                    : 'border-white/12 bg-black/20 text-white/50 hover:border-white/20 hover:text-white/75',
                            )}
                        >
                            <Star
                                className={cn(
                                    'size-3.5',
                                    filters.featured && 'fill-current',
                                )}
                            />
                            Featured
                        </button>

                        {activeFilters > 0 && (
                            <button
                                type="button"
                                onClick={() =>
                                    router.get(
                                        '/team',
                                        {},
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                            replace: true,
                                        },
                                    )
                                }
                                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-white/12 px-3.5 text-xs font-semibold text-white/45 transition hover:border-white/20 hover:text-white/75"
                            >
                                <X className="size-3.5" />
                                Reset
                                <span className="font-mono text-[9px] text-white/25">
                                    {activeFilters}
                                </span>
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/7 pt-3">
                    <div className="inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-white/28 uppercase">
                        <SlidersHorizontal className="size-3" />
                        Showing {total} {total === 1 ? 'suspect' : 'suspects'}
                    </div>
                    <span className="font-mono text-[8px] tracking-[0.14em] text-white/20 uppercase">
                        Filters are not an admission of guilt
                    </span>
                </div>
            </div>
        </div>
    );
}
