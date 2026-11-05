import { Link, router } from '@inertiajs/react';
import { Layers3, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

type TaxonomyRow = {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    display_order?: number;
    is_active: boolean;
    members_count: number;
    badge_style?: string | null;
};

const dotStyles: Record<string, string> = {
    lime: 'bg-blame-lime',
    violet: 'bg-blame-violet',
    cyan: 'bg-blame-cyan',
    amber: 'bg-blame-amber',
    pink: 'bg-blame-pink',
    slate: 'bg-slate-400',
};

export function TaxonomyTable({
    kind,
    items,
    basePath,
    addHref,
}: {
    kind: 'level' | 'department';
    items: TaxonomyRow[];
    basePath: string;
    addHref: string;
}) {
    const [deleteTarget, setDeleteTarget] = useState<TaxonomyRow | null>(null);
    const [deleting, setDeleting] = useState(false);

    const confirmDelete = () => {
        if (!deleteTarget) {
            return;
        }

        router.delete(`${basePath}/${deleteTarget.id}`, {
            preserveScroll: true,
            onStart: () => setDeleting(true),
            onFinish: () => setDeleting(false),
            onSuccess: () => setDeleteTarget(null),
        });
    };

    return (
        <>
            <div className="rounded-xl border border-border bg-card shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="ps-4">Name</TableHead>
                            <TableHead className="hidden md:table-cell">
                                Slug
                            </TableHead>
                            <TableHead className="hidden xl:table-cell">
                                Description
                            </TableHead>
                            <TableHead className="text-center">
                                Members
                            </TableHead>
                            <TableHead className="hidden text-center sm:table-cell">
                                Order
                            </TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="px-4 py-16 text-center whitespace-normal"
                                >
                                    <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
                                        <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                            <Layers3 className="size-5" />
                                        </span>
                                        <p className="text-sm font-medium">
                                            No {kind}s yet.
                                        </p>
                                        <p className="-mt-2 text-xs text-muted-foreground">
                                            Add the first one to start
                                            organising the blame.
                                        </p>
                                        <Button asChild size="sm">
                                            <Link href={addHref}>
                                                <Plus />
                                                Add {kind}
                                            </Link>
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}

                        {items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="ps-4">
                                    <div className="flex items-center gap-2">
                                        {kind === 'level' && (
                                            <span
                                                className={cn(
                                                    'size-2.5 shrink-0 rounded-full',
                                                    dotStyles[
                                                        item.badge_style ??
                                                            'slate'
                                                    ] ?? dotStyles.slate,
                                                )}
                                            />
                                        )}
                                        <span className="text-sm font-medium">
                                            {item.name}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                                    {item.slug}
                                </TableCell>
                                <TableCell className="hidden max-w-[280px] truncate text-xs text-muted-foreground xl:table-cell">
                                    {item.description || '—'}
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge variant="secondary">
                                        {item.members_count}
                                    </Badge>
                                </TableCell>
                                <TableCell className="hidden text-center font-mono text-xs text-muted-foreground sm:table-cell">
                                    {String(item.display_order ?? 0).padStart(
                                        2,
                                        '0',
                                    )}
                                </TableCell>
                                <TableCell>
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium',
                                            item.is_active
                                                ? 'border-emerald-500/25 bg-emerald-500/8 text-emerald-700 dark:text-emerald-400'
                                                : 'border-border bg-muted text-muted-foreground',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'size-1.5 rounded-full',
                                                item.is_active
                                                    ? 'bg-emerald-500'
                                                    : 'bg-muted-foreground/50',
                                            )}
                                        />
                                        {item.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center justify-end gap-1">
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="icon"
                                            className="size-8"
                                        >
                                            <Link
                                                href={`${basePath}/${item.id}/edit`}
                                            >
                                                <Pencil className="size-3.5" />
                                                <span className="sr-only">
                                                    Edit {item.name}
                                                </span>
                                            </Link>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="size-8 text-muted-foreground hover:text-destructive"
                                            onClick={() =>
                                                setDeleteTarget(item)
                                            }
                                        >
                                            <Trash2 className="size-3.5" />
                                            <span className="sr-only">
                                                Delete {item.name}
                                            </span>
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                    {items.length} {kind}
                    {items.length === 1 ? '' : 's'} ·{' '}
                    {kind === 'level'
                        ? 'reorder by display order'
                        : 'assigned members keep their history'}
                </div>
            </div>

            <ConfirmDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title={`Delete this ${kind}?`}
                description={
                    (deleteTarget?.members_count ?? 0) > 0
                        ? `${deleteTarget?.name} still has ${deleteTarget?.members_count} assigned member(s). Reassign them before deleting.`
                        : `${deleteTarget?.name} will be permanently removed. This cannot be undone.`
                }
                confirmLabel={`Delete ${kind}`}
                onConfirm={confirmDelete}
                processing={deleting}
            >
                {(deleteTarget?.members_count ?? 0) > 0 && (
                    <p className="rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-xs text-destructive">
                        The server will refuse this deletion until every member
                        is reassigned.
                    </p>
                )}
            </ConfirmDialog>
        </>
    );
}
