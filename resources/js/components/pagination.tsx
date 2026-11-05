import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types';

function cleanLabel(label: string): string {
    return label.replaceAll('&laquo;', '').replaceAll('&raquo;', '').trim();
}

export function Pagination<T>({
    paginator,
    tone = 'admin',
}: {
    paginator: Paginated<T>;
    tone?: 'admin' | 'public';
}) {
    if (paginator.last_page <= 1) {
        return null;
    }

    const pages = paginator.links.slice(1, -1);
    const isPublic = tone === 'public';
    const baseLink = isPublic
        ? 'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-white/10 px-2 font-mono text-[10px] text-white/45 transition hover:border-white/20 hover:text-white'
        : 'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-2 text-xs text-muted-foreground transition hover:bg-accent hover:text-accent-foreground';
    const activeLink = isPublic
        ? 'border-blame-lime/40 bg-blame-lime/12 text-blame-lime'
        : 'border-primary/30 bg-primary/10 text-foreground';
    const disabledLink = isPublic
        ? 'pointer-events-none opacity-30'
        : 'pointer-events-none opacity-40';

    return (
        <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center justify-center gap-2"
        >
            <Link
                href={paginator.prev_page_url ?? '#'}
                preserveScroll
                className={cn(
                    baseLink,
                    !paginator.prev_page_url && disabledLink,
                )}
                aria-label="Previous page"
            >
                <ChevronLeft className="size-3.5" />
            </Link>

            {pages.map((link, index) =>
                link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        href={link.url}
                        preserveScroll
                        className={cn(baseLink, link.active && activeLink)}
                        aria-current={link.active ? 'page' : undefined}
                    >
                        {cleanLabel(link.label)}
                    </Link>
                ) : (
                    <span
                        key={`${link.label}-${index}`}
                        className={cn(baseLink, disabledLink)}
                    >
                        …
                    </span>
                ),
            )}

            <Link
                href={paginator.next_page_url ?? '#'}
                preserveScroll
                className={cn(
                    baseLink,
                    !paginator.next_page_url && disabledLink,
                )}
                aria-label="Next page"
            >
                <ChevronRight className="size-3.5" />
            </Link>
        </nav>
    );
}
