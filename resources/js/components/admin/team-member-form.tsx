import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ChevronDown,
    ChevronUp,
    ImagePlus,
    Loader2,
    Save,
    Star,
    Trash2,
} from 'lucide-react';
import { FormField } from '@/components/admin/form-field';
import { FormSection } from '@/components/admin/form-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type {
    AdminTeamMember,
    Department,
    TeamLevel,
    TeamMemberFormData,
} from '@/types';

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function NewGalleryPreview({
    file,
    caption,
    error,
    onCaptionChange,
    onRemove,
}: {
    file: File;
    caption: string;
    error?: string;
    onCaptionChange: (value: string) => void;
    onRemove: () => void;
}) {
    const [url, setUrl] = useState('');

    useEffect(() => {
        const objectUrl = URL.createObjectURL(file);
        setUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [file]);

    return (
        <div className="rounded-lg border border-border p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                {url && (
                    <img
                        src={url}
                        alt={file.name}
                        className="size-full object-cover"
                    />
                )}
                <button
                    type="button"
                    onClick={onRemove}
                    className="absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-destructive"
                    aria-label={`Remove ${file.name}`}
                >
                    <Trash2 className="size-3.5" />
                </button>
                <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-[9px] text-white">
                    New
                </span>
            </div>
            <Input
                value={caption}
                onChange={(event) => onCaptionChange(event.target.value)}
                placeholder="Funny caption (optional)"
                className="mt-2 h-8 text-xs"
                aria-label="New gallery photo caption"
            />
            {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
        </div>
    );
}

export function TeamMemberForm({
    member,
    levels,
    departments,
}: {
    member?: AdminTeamMember;
    levels: Pick<TeamLevel, 'id' | 'name' | 'slug' | 'badge_style'>[];
    departments: Pick<Department, 'id' | 'name' | 'slug'>[];
}) {
    const isEditing = Boolean(member);
    const [profilePreview, setProfilePreview] = useState<string | null>(null);
    const [profileInputKey, setProfileInputKey] = useState(0);
    const [slugTouched, setSlugTouched] = useState(isEditing);
    const [skillsText, setSkillsText] = useState(
        member?.skills.join(', ') ?? '',
    );

    const form = useForm<TeamMemberFormData>({
        name: member?.name ?? '',
        slug: member?.slug ?? '',
        job_title: member?.job_title ?? '',
        team_level_id: member?.team_level_id
            ? String(member.team_level_id)
            : '',
        department_id: member?.department_id
            ? String(member.department_id)
            : '',
        profile_photo: null,
        remove_profile_photo: false,
        tagline: member?.tagline ?? '',
        bio: member?.bio ?? '',
        favorite_excuse: member?.favorite_excuse ?? '',
        superpower: member?.superpower ?? '',
        current_status: member?.current_status ?? '',
        skills: member?.skills ?? [],
        github_url: member?.github_url ?? '',
        linkedin_url: member?.linkedin_url ?? '',
        x_url: member?.x_url ?? '',
        website_url: member?.website_url ?? '',
        gallery_photos: [],
        new_gallery_captions: [],
        gallery: member?.gallery ?? [],
        removed_gallery_ids: [],
        is_featured: member?.is_featured ?? false,
        is_active: member?.is_active ?? true,
        display_order: member?.display_order ?? 0,
    });

    const errors = form.errors as unknown as Record<string, string | undefined>;

    useEffect(() => {
        const file = form.data.profile_photo;

        if (!file) {
            setProfilePreview(null);

            return;
        }

        const objectUrl = URL.createObjectURL(file);
        setProfilePreview(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [form.data.profile_photo]);

    const displayedProfile = form.data.remove_profile_photo
        ? null
        : (profilePreview ?? member?.profile_photo_url ?? null);

    const handleNameChange = (value: string) => {
        form.setData('name', value);

        if (!slugTouched) {
            form.setData('slug', slugify(value));
        }
    };

    const handleSkillsChange = (value: string) => {
        setSkillsText(value);
        form.setData(
            'skills',
            value
                .split(',')
                .map((skill) => skill.trim())
                .filter(Boolean),
        );
    };

    const handleGalleryUpload = (files: FileList | null) => {
        if (!files) {
            return;
        }

        const incoming = Array.from(files);
        const nextFiles = [...form.data.gallery_photos, ...incoming].slice(
            0,
            6,
        );
        const nextCaptions = [...form.data.new_gallery_captions];

        while (nextCaptions.length < nextFiles.length) {
            nextCaptions.push('');
        }

        form.setData('gallery_photos', nextFiles);
        form.setData('new_gallery_captions', nextCaptions);
    };

    const removeNewGalleryPhoto = (index: number) => {
        form.setData(
            'gallery_photos',
            form.data.gallery_photos.filter(
                (_, position) => position !== index,
            ),
        );
        form.setData(
            'new_gallery_captions',
            form.data.new_gallery_captions.filter(
                (_, position) => position !== index,
            ),
        );
    };

    const updateGalleryCaption = (index: number, caption: string) => {
        form.setData(
            'gallery',
            form.data.gallery.map((item, position) =>
                position === index ? { ...item, caption } : item,
            ),
        );
    };

    const removeExistingPhoto = (index: number) => {
        const item = form.data.gallery[index];

        form.setData(
            'gallery',
            form.data.gallery.filter((_, position) => position !== index),
        );
        form.setData('removed_gallery_ids', [
            ...form.data.removed_gallery_ids,
            item.id,
        ]);
    };

    const moveGalleryPhoto = (index: number, direction: -1 | 1) => {
        const target = index + direction;

        if (target < 0 || target >= form.data.gallery.length) {
            return;
        }

        const next = [...form.data.gallery];
        [next[index], next[target]] = [next[target], next[index]];

        form.setData(
            'gallery',
            next.map((item, position) => ({
                ...item,
                display_order: position,
            })),
        );
    };

    const removeProfilePhoto = () => {
        form.setData('profile_photo', null);
        form.setData('remove_profile_photo', true);
        setProfileInputKey((key) => key + 1);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (member) {
            form.put(`/admin/team-members/${member.id}`, {
                forceFormData: true,
                preserveScroll: true,
            });

            return;
        }

        form.post('/admin/team-members', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="space-y-5">
            {Object.keys(errors).length > 0 && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    Some fields need another look. Validation errors are
                    displayed below.
                </div>
            )}

            <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
                <div className="space-y-5">
                    <FormSection
                        title="Identity"
                        description="The public-facing details. Keep the job title impressive and the slug stable."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Full name"
                                htmlFor="name"
                                error={errors.name}
                                required
                            >
                                <Input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(event) =>
                                        handleNameChange(event.target.value)
                                    }
                                    placeholder="Alex Rivera"
                                    autoComplete="off"
                                />
                            </FormField>

                            <FormField
                                label="Slug"
                                htmlFor="slug"
                                error={errors.slug}
                                hint="Used in the public profile URL."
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
                                    placeholder="alex-rivera"
                                    autoComplete="off"
                                />
                            </FormField>

                            <FormField
                                label="Job title"
                                htmlFor="job_title"
                                error={errors.job_title}
                                className="sm:col-span-2"
                                required
                            >
                                <Input
                                    id="job_title"
                                    value={form.data.job_title}
                                    onChange={(event) =>
                                        form.setData(
                                            'job_title',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Senior Full-Stack Developer"
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Placement"
                        description="Level is required. Department is optional for the truly independent."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Team level"
                                htmlFor="team_level_id"
                                error={errors.team_level_id}
                                required
                            >
                                <Select
                                    value={form.data.team_level_id}
                                    onValueChange={(value) =>
                                        form.setData('team_level_id', value)
                                    }
                                >
                                    <SelectTrigger
                                        id="team_level_id"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Choose a level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {levels.map((level) => (
                                            <SelectItem
                                                key={level.id}
                                                value={String(level.id)}
                                            >
                                                {level.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormField>

                            <FormField
                                label="Department"
                                htmlFor="department_id"
                                error={errors.department_id}
                            >
                                <Select
                                    value={form.data.department_id || 'none'}
                                    onValueChange={(value) =>
                                        form.setData(
                                            'department_id',
                                            value === 'none' ? '' : value,
                                        )
                                    }
                                >
                                    <SelectTrigger
                                        id="department_id"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="No department" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">
                                            No department
                                        </SelectItem>
                                        {departments.map((department) => (
                                            <SelectItem
                                                key={department.id}
                                                value={String(department.id)}
                                            >
                                                {department.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </FormField>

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
                        </div>
                    </FormSection>

                    <FormSection
                        title="The comedy dossier"
                        description="Everything here is editable public copy. Keep it workplace-safe and consensual."
                    >
                        <div className="grid gap-5">
                            <FormField
                                label="Short tagline"
                                htmlFor="tagline"
                                error={errors.tagline}
                                hint="One line, ideally devastating."
                            >
                                <Input
                                    id="tagline"
                                    value={form.data.tagline}
                                    onChange={(event) =>
                                        form.setData(
                                            'tagline',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="It passed locally. What else do you need?"
                                />
                            </FormField>

                            <FormField
                                label="Biography"
                                htmlFor="bio"
                                error={errors.bio}
                                hint="Plain text only. Line breaks are preserved."
                            >
                                <Textarea
                                    id="bio"
                                    value={form.data.bio}
                                    onChange={(event) =>
                                        form.setData('bio', event.target.value)
                                    }
                                    rows={6}
                                    placeholder="A short, friendly comedy bio…"
                                />
                            </FormField>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <FormField
                                    label="Favourite excuse"
                                    htmlFor="favorite_excuse"
                                    error={errors.favorite_excuse}
                                >
                                    <Input
                                        id="favorite_excuse"
                                        value={form.data.favorite_excuse}
                                        onChange={(event) =>
                                            form.setData(
                                                'favorite_excuse',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="The staging environment is different."
                                    />
                                </FormField>

                                <FormField
                                    label="Superpower"
                                    htmlFor="superpower"
                                    error={errors.superpower}
                                >
                                    <Input
                                        id="superpower"
                                        value={form.data.superpower}
                                        onChange={(event) =>
                                            form.setData(
                                                'superpower',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Can turn one small change into fourteen pull requests."
                                    />
                                </FormField>
                            </div>

                            <FormField
                                label="Current status"
                                htmlFor="current_status"
                                error={errors.current_status}
                                hint="Shown as a live status on the profile and cards."
                            >
                                <Input
                                    id="current_status"
                                    value={form.data.current_status}
                                    onChange={(event) =>
                                        form.setData(
                                            'current_status',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Blaming the API."
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Skills and paper trail"
                        description="Skills are comma-separated. Social links must be valid http or https URLs."
                    >
                        <div className="grid gap-5">
                            <FormField
                                label="Skills"
                                htmlFor="skills"
                                error={errors.skills ?? errors['skills.0']}
                                hint="Separate each skill with a comma."
                            >
                                <Input
                                    id="skills"
                                    value={skillsText}
                                    onChange={(event) =>
                                        handleSkillsChange(event.target.value)
                                    }
                                    placeholder="Laravel, React, CSS archaeology"
                                />
                                {form.data.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5">
                                        {form.data.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full border border-border bg-muted px-2.5 py-1 text-[11px] text-muted-foreground"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </FormField>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <FormField
                                    label="GitHub URL"
                                    htmlFor="github_url"
                                    error={errors.github_url}
                                >
                                    <Input
                                        id="github_url"
                                        type="url"
                                        value={form.data.github_url}
                                        onChange={(event) =>
                                            form.setData(
                                                'github_url',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="https://github.com/username"
                                    />
                                </FormField>

                                <FormField
                                    label="LinkedIn URL"
                                    htmlFor="linkedin_url"
                                    error={errors.linkedin_url}
                                >
                                    <Input
                                        id="linkedin_url"
                                        type="url"
                                        value={form.data.linkedin_url}
                                        onChange={(event) =>
                                            form.setData(
                                                'linkedin_url',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="https://linkedin.com/in/username"
                                    />
                                </FormField>

                                <FormField
                                    label="X URL"
                                    htmlFor="x_url"
                                    error={errors.x_url}
                                >
                                    <Input
                                        id="x_url"
                                        type="url"
                                        value={form.data.x_url}
                                        onChange={(event) =>
                                            form.setData(
                                                'x_url',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="https://x.com/username"
                                    />
                                </FormField>

                                <FormField
                                    label="Website URL"
                                    htmlFor="website_url"
                                    error={errors.website_url}
                                >
                                    <Input
                                        id="website_url"
                                        type="url"
                                        value={form.data.website_url}
                                        onChange={(event) =>
                                            form.setData(
                                                'website_url',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="https://example.com"
                                    />
                                </FormField>
                            </div>
                        </div>
                    </FormSection>
                </div>

                <div className="space-y-5">
                    <FormSection
                        title="Portrait"
                        description="Required before publishing. JPEG, PNG, or WebP up to 5 MB."
                    >
                        <div className="space-y-4">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted">
                                {displayedProfile ? (
                                    <img
                                        src={displayedProfile}
                                        alt="Profile preview"
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
                                        <ImagePlus className="size-8" />
                                        <p className="text-xs font-medium">
                                            No portrait yet
                                        </p>
                                        <p className="text-[11px]">
                                            Upload one before publishing this
                                            profile.
                                        </p>
                                    </div>
                                )}

                                {form.data.remove_profile_photo && (
                                    <div className="absolute inset-x-3 bottom-3 rounded-md bg-destructive px-2 py-1 text-center text-[10px] font-medium text-white">
                                        Portrait will be removed on save
                                    </div>
                                )}
                            </div>

                            <input
                                key={profileInputKey}
                                id="profile_photo"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="sr-only"
                                onChange={(event) =>
                                    form.setData(
                                        'profile_photo',
                                        event.target.files?.[0] ?? null,
                                    )
                                }
                            />
                            <div className="flex flex-wrap gap-2">
                                <Button asChild variant="outline" size="sm">
                                    <label
                                        htmlFor="profile_photo"
                                        className="cursor-pointer"
                                    >
                                        <ImagePlus />
                                        {displayedProfile
                                            ? 'Replace portrait'
                                            : 'Choose portrait'}
                                    </label>
                                </Button>
                                {displayedProfile && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={removeProfilePhoto}
                                        className="text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 />
                                        Remove
                                    </Button>
                                )}
                            </div>
                            {errors.profile_photo && (
                                <p className="text-sm text-destructive">
                                    {errors.profile_photo}
                                </p>
                            )}
                        </div>
                    </FormSection>

                    <FormSection
                        title="Gallery"
                        description="Optional extra snapshots. Add captions and reorder with the arrows."
                    >
                        <div className="space-y-4">
                            {form.data.gallery.length === 0 &&
                                form.data.gallery_photos.length === 0 && (
                                    <div className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-xs text-muted-foreground">
                                        No photographs in evidence yet.
                                    </div>
                                )}

                            {form.data.gallery.map((photo, index) => (
                                <div
                                    key={photo.id}
                                    className="rounded-lg border border-border p-2"
                                >
                                    <div className="flex gap-2">
                                        <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-md bg-muted">
                                            <img
                                                src={photo.image_url}
                                                alt={photo.caption || 'Gallery'}
                                                className="size-full object-cover"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <Input
                                                value={photo.caption}
                                                onChange={(event) =>
                                                    updateGalleryCaption(
                                                        index,
                                                        event.target.value,
                                                    )
                                                }
                                                placeholder="Funny caption (optional)"
                                                className="h-8 text-xs"
                                                aria-label={`Caption for gallery photo ${index + 1}`}
                                            />
                                            <div className="mt-2 flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon"
                                                    className="size-7"
                                                    disabled={index === 0}
                                                    onClick={() =>
                                                        moveGalleryPhoto(
                                                            index,
                                                            -1,
                                                        )
                                                    }
                                                    aria-label="Move photo up"
                                                >
                                                    <ChevronUp className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon"
                                                    className="size-7"
                                                    disabled={
                                                        index ===
                                                        form.data.gallery
                                                            .length -
                                                            1
                                                    }
                                                    onClick={() =>
                                                        moveGalleryPhoto(
                                                            index,
                                                            1,
                                                        )
                                                    }
                                                    aria-label="Move photo down"
                                                >
                                                    <ChevronDown className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    className="ml-auto h-7 text-muted-foreground hover:text-destructive"
                                                    onClick={() =>
                                                        removeExistingPhoto(
                                                            index,
                                                        )
                                                    }
                                                >
                                                    <Trash2 className="size-3.5" />
                                                    Remove
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                    {errors[`gallery.${index}.caption`] && (
                                        <p className="mt-2 text-xs text-destructive">
                                            {errors[`gallery.${index}.caption`]}
                                        </p>
                                    )}
                                </div>
                            ))}

                            {form.data.gallery_photos.map((file, index) => (
                                <NewGalleryPreview
                                    key={`${file.name}-${file.size}-${index}`}
                                    file={file}
                                    caption={
                                        form.data.new_gallery_captions[index] ??
                                        ''
                                    }
                                    error={errors[`gallery_photos.${index}`]}
                                    onCaptionChange={(value) => {
                                        const next = [
                                            ...form.data.new_gallery_captions,
                                        ];
                                        next[index] = value;
                                        form.setData(
                                            'new_gallery_captions',
                                            next,
                                        );
                                    }}
                                    onRemove={() =>
                                        removeNewGalleryPhoto(index)
                                    }
                                />
                            ))}

                            <div>
                                <input
                                    id="gallery_photos"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    multiple
                                    className="sr-only"
                                    onChange={(event) =>
                                        handleGalleryUpload(
                                            event.target.files ?? null,
                                        )
                                    }
                                />
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="w-full"
                                >
                                    <label
                                        htmlFor="gallery_photos"
                                        className={cn(
                                            'cursor-pointer',
                                            form.data.gallery_photos.length >=
                                                6 && 'pointer-events-none',
                                        )}
                                    >
                                        <ImagePlus />
                                        Add gallery photos
                                    </label>
                                </Button>
                                <p className="mt-2 text-center text-[10px] text-muted-foreground">
                                    Up to 6 new images per save · 5 MB each
                                </p>
                            </div>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Publishing"
                        description="Hidden profiles never appear on the public site."
                    >
                        <div className="space-y-4">
                            <label
                                htmlFor="is_active"
                                className="flex items-start justify-between gap-4 rounded-lg border border-border p-3"
                            >
                                <span>
                                    <span className="block text-sm font-medium">
                                        Published
                                    </span>
                                    <span className="mt-0.5 block text-[11px] leading-5 text-muted-foreground">
                                        Requires a portrait. Hidden profiles
                                        return a 404.
                                    </span>
                                </span>
                                <Switch
                                    id="is_active"
                                    checked={form.data.is_active}
                                    onCheckedChange={(checked) =>
                                        form.setData('is_active', checked)
                                    }
                                />
                            </label>

                            <label
                                htmlFor="is_featured"
                                className="flex items-start justify-between gap-4 rounded-lg border border-border p-3"
                            >
                                <span>
                                    <span className="flex items-center gap-1.5 text-sm font-medium">
                                        <Star className="size-3.5 text-amber-500" />
                                        Featured
                                    </span>
                                    <span className="mt-0.5 block text-[11px] leading-5 text-muted-foreground">
                                        Prioritised on the homepage and in the
                                        featured filter.
                                    </span>
                                </span>
                                <Switch
                                    id="is_featured"
                                    checked={form.data.is_featured}
                                    onCheckedChange={(checked) =>
                                        form.setData('is_featured', checked)
                                    }
                                />
                            </label>
                        </div>

                        <div className="mt-4 flex flex-col gap-2">
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className="w-full"
                            >
                                {form.processing ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    <Save />
                                )}
                                {isEditing
                                    ? 'Save profile changes'
                                    : 'Create profile'}
                            </Button>
                            <Button
                                asChild
                                type="button"
                                variant="ghost"
                                className="w-full"
                            >
                                <Link href="/admin/team-members">
                                    <ArrowLeft />
                                    Cancel and return
                                </Link>
                            </Button>
                        </div>
                    </FormSection>
                </div>
            </div>
        </form>
    );
}
