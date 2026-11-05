import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import { FormField } from '@/components/admin/form-field';
import { FormSection } from '@/components/admin/form-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type {
    AdminDepartment,
    AdminTeamLevel,
    TaxonomyFormData,
} from '@/types';

const badgeOptions = [
    {
        value: 'lime',
        label: 'Lime',
        className: 'border-blame-lime/40 bg-blame-lime/10 text-blame-lime',
    },
    {
        value: 'violet',
        label: 'Violet',
        className: 'border-blame-violet/40 bg-blame-violet/10 text-[#c4b5fd]',
    },
    {
        value: 'cyan',
        label: 'Cyan',
        className: 'border-blame-cyan/40 bg-blame-cyan/10 text-blame-cyan',
    },
    {
        value: 'amber',
        label: 'Amber',
        className: 'border-blame-amber/40 bg-blame-amber/10 text-[#ffd37a]',
    },
    {
        value: 'pink',
        label: 'Pink',
        className: 'border-blame-pink/40 bg-blame-pink/10 text-[#ff9ab4]',
    },
    {
        value: 'slate',
        label: 'Slate',
        className: 'border-white/20 bg-white/5 text-white/65',
    },
];

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

type TaxonomyItem = AdminTeamLevel | AdminDepartment;

export function TaxonomyForm({
    kind,
    item,
    showBadge = false,
}: {
    kind: 'level' | 'department';
    item?: TaxonomyItem;
    showBadge?: boolean;
}) {
    const isEditing = Boolean(item);
    const [slugTouched, setSlugTouched] = useState(isEditing);
    const label = kind === 'level' ? 'team level' : 'department';
    const basePath =
        kind === 'level' ? '/admin/team-levels' : '/admin/departments';

    const form = useForm<TaxonomyFormData>({
        name: item?.name ?? '',
        slug: item?.slug ?? '',
        description: item?.description ?? '',
        badge_style: item?.badge_style ?? 'slate',
        display_order:
            item && 'display_order' in item ? (item.display_order ?? 0) : 0,
        is_active: item?.is_active ?? true,
    });

    const errors = form.errors as unknown as Record<string, string | undefined>;

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (item) {
            form.put(`${basePath}/${item.id}`, { preserveScroll: true });

            return;
        }

        form.post(basePath, { preserveScroll: true });
    };

    return (
        <form onSubmit={submit} className="max-w-3xl space-y-5">
            <FormSection
                title={isEditing ? `Edit ${label}` : `New ${label}`}
                description={
                    showBadge
                        ? 'The badge style controls the coloured pill shown on public profiles.'
                        : 'Departments group the team for filters and profile labels.'
                }
            >
                <div className="grid gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                            label="Name"
                            htmlFor="name"
                            error={errors.name}
                            required
                        >
                            <Input
                                id="name"
                                value={form.data.name}
                                onChange={(event) => {
                                    form.setData('name', event.target.value);

                                    if (!slugTouched) {
                                        form.setData(
                                            'slug',
                                            slugify(event.target.value),
                                        );
                                    }
                                }}
                                placeholder={
                                    kind === 'level' ? 'Senior' : 'Backend'
                                }
                            />
                        </FormField>

                        <FormField
                            label="Slug"
                            htmlFor="slug"
                            error={errors.slug}
                            hint="Used in public filter URLs."
                            required
                        >
                            <Input
                                id="slug"
                                value={form.data.slug}
                                onChange={(event) => {
                                    setSlugTouched(true);
                                    form.setData(
                                        'slug',
                                        slugify(event.target.value),
                                    );
                                }}
                                placeholder={
                                    kind === 'level' ? 'senior' : 'backend'
                                }
                            />
                        </FormField>
                    </div>

                    <FormField
                        label="Description"
                        htmlFor="description"
                        error={errors.description}
                        hint="A short internal/public description. Optional."
                    >
                        <Textarea
                            id="description"
                            value={form.data.description}
                            onChange={(event) =>
                                form.setData('description', event.target.value)
                            }
                            rows={3}
                            placeholder="A brief, workplace-safe description…"
                        />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField
                            label="Display order"
                            htmlFor="display_order"
                            error={errors.display_order}
                            hint="Lower numbers appear first."
                        >
                            <Input
                                id="display_order"
                                type="number"
                                min={0}
                                max={9999}
                                value={form.data.display_order}
                                onChange={(event) =>
                                    form.setData(
                                        'display_order',
                                        Number(event.target.value),
                                    )
                                }
                            />
                        </FormField>

                        <label className="flex items-start justify-between gap-4 self-end rounded-lg border border-border p-3">
                            <span>
                                <span className="block text-sm font-medium">
                                    Active
                                </span>
                                <span className="mt-0.5 block text-[11px] leading-5 text-muted-foreground">
                                    Inactive {label}s are hidden from the public
                                    filters.
                                </span>
                            </span>
                            <Switch
                                checked={form.data.is_active}
                                onCheckedChange={(checked) =>
                                    form.setData('is_active', checked)
                                }
                            />
                        </label>
                    </div>

                    {showBadge && (
                        <FormField
                            label="Badge style"
                            error={errors.badge_style}
                            hint="Preview shown on a dark surface, as it appears publicly."
                        >
                            <div className="grid gap-2 rounded-lg bg-blame-void p-4 sm:grid-cols-3">
                                {badgeOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'badge_style',
                                                option.value,
                                            )
                                        }
                                        className={cn(
                                            'rounded-lg border px-3 py-2 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition',
                                            option.className,
                                            form.data.badge_style ===
                                                option.value
                                                ? 'ring-2 ring-white/50 ring-offset-2 ring-offset-blame-void'
                                                : 'opacity-60 hover:opacity-100',
                                        )}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </FormField>
                    )}
                </div>
            </FormSection>

            <div className="flex flex-wrap items-center gap-2">
                <Button type="submit" disabled={form.processing}>
                    {form.processing ? (
                        <Loader2 className="animate-spin" />
                    ) : (
                        <Save />
                    )}
                    {isEditing ? 'Save changes' : `Create ${label}`}
                </Button>
                <Button asChild type="button" variant="ghost">
                    <Link href={basePath}>
                        <ArrowLeft />
                        Cancel
                    </Link>
                </Button>
            </div>
        </form>
    );
}
