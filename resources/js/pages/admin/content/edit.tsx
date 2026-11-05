import { Head, useForm } from '@inertiajs/react';
import {
    ArrowUpRight,
    Loader2,
    Plus,
    Save,
    Sparkles,
    Trash2,
} from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { FormField } from '@/components/admin/form-field';
import { FormSection } from '@/components/admin/form-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type {
    BreadcrumbItem,
    SiteContent,
    SiteExpertise,
    SitePrinciple,
    SiteSocialLink,
    SiteStat,
} from '@/types';

export default function ContentEditor({ content }: { content: SiteContent }) {
    const form = useForm<SiteContent>(content);
    const errors = form.errors as unknown as Record<string, string | undefined>;

    const updateBrand = <K extends keyof SiteContent['brand']>(
        key: K,
        value: SiteContent['brand'][K],
    ) => {
        form.setData('brand', { ...form.data.brand, [key]: value });
    };

    const updateHome = <K extends keyof SiteContent['home']>(
        key: K,
        value: SiteContent['home'][K],
    ) => {
        form.setData('home', { ...form.data.home, [key]: value });
    };

    const updateTeam = <K extends keyof SiteContent['team']>(
        key: K,
        value: SiteContent['team'][K],
    ) => {
        form.setData('team', { ...form.data.team, [key]: value });
    };

    const updateSeo = <K extends keyof SiteContent['seo']>(
        key: K,
        value: SiteContent['seo'][K],
    ) => {
        form.setData('seo', { ...form.data.seo, [key]: value });
    };

    const updateStat = (index: number, patch: Partial<SiteStat>) => {
        updateHome(
            'stats',
            form.data.home.stats.map((stat, position) =>
                position === index ? { ...stat, ...patch } : stat,
            ),
        );
    };

    const updateExpertise = (index: number, patch: Partial<SiteExpertise>) => {
        updateHome(
            'expertise',
            form.data.home.expertise.map((item, position) =>
                position === index ? { ...item, ...patch } : item,
            ),
        );
    };

    const updatePrinciple = (index: number, patch: Partial<SitePrinciple>) => {
        updateHome(
            'principles',
            form.data.home.principles.map((item, position) =>
                position === index ? { ...item, ...patch } : item,
            ),
        );
    };

    const updateSocial = (index: number, patch: Partial<SiteSocialLink>) => {
        updateBrand(
            'social_links',
            form.data.brand.social_links.map((link, position) =>
                position === index ? { ...link, ...patch } : link,
            ),
        );
    };

    const submit = () => {
        form.put('/admin/content', { preserveScroll: true });
    };

    return (
        <>
            <Head title="Website content" />

            <div className="flex h-full flex-1 flex-col gap-5 overflow-x-auto p-4 lg:p-6">
                <AdminPageHeader
                    eyebrow="Public copy"
                    title="Website content"
                    description="Every headline, statistic, principle, and joke on the public site lives here. Change it without touching code."
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <a href="/" target="_blank" rel="noreferrer">
                                    Preview site
                                    <ArrowUpRight />
                                </a>
                            </Button>
                            <Button
                                type="submit"
                                form="site-content-form"
                                disabled={form.processing}
                            >
                                {form.processing ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    <Save />
                                )}
                                Save content
                            </Button>
                        </>
                    }
                />

                {Object.keys(errors).length > 0 && (
                    <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        Some fields need attention. Check the highlighted
                        sections before saving again.
                    </div>
                )}

                <form
                    id="site-content-form"
                    onSubmit={(event) => {
                        event.preventDefault();
                        submit();
                    }}
                    className="max-w-5xl space-y-5 pb-10"
                >
                    <FormSection
                        title="Brand & contact"
                        description="Used in the navigation, footer, and email calls to action."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Tagline"
                                htmlFor="brand-tagline"
                                error={errors['brand.tagline']}
                                required
                            >
                                <Input
                                    id="brand-tagline"
                                    value={form.data.brand.tagline}
                                    onChange={(event) =>
                                        updateBrand(
                                            'tagline',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Contact email"
                                htmlFor="brand-email"
                                error={errors['brand.contact_email']}
                            >
                                <Input
                                    id="brand-email"
                                    type="email"
                                    value={form.data.brand.contact_email ?? ''}
                                    onChange={(event) =>
                                        updateBrand(
                                            'contact_email',
                                            event.target.value,
                                        )
                                    }
                                    placeholder="hello@blameverse.dev"
                                />
                            </FormField>

                            <FormField
                                label="Short description"
                                htmlFor="brand-description"
                                error={errors['brand.short_description']}
                                className="sm:col-span-2"
                                required
                            >
                                <Textarea
                                    id="brand-description"
                                    value={form.data.brand.short_description}
                                    onChange={(event) =>
                                        updateBrand(
                                            'short_description',
                                            event.target.value,
                                        )
                                    }
                                    rows={3}
                                />
                            </FormField>

                            <FormField
                                label="Footer joke"
                                htmlFor="brand-footer-joke"
                                error={errors['brand.footer_joke']}
                                className="sm:col-span-2"
                                hint="Rotates through the oversized footer wordmark."
                            >
                                <Input
                                    id="brand-footer-joke"
                                    value={form.data.brand.footer_joke}
                                    onChange={(event) =>
                                        updateBrand(
                                            'footer_joke',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>

                        <div className="mt-6 border-t border-border pt-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-sm font-medium">
                                        Social links
                                    </h3>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Shown in the footer. Maximum of 6.
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        form.data.brand.social_links.length >= 6
                                    }
                                    onClick={() =>
                                        updateBrand('social_links', [
                                            ...form.data.brand.social_links,
                                            { label: '', url: '' },
                                        ])
                                    }
                                >
                                    <Plus />
                                    Add link
                                </Button>
                            </div>

                            <div className="mt-4 space-y-3">
                                {form.data.brand.social_links.map(
                                    (link, index) => (
                                        <div
                                            key={`social-${index}`}
                                            className="grid gap-3 rounded-lg border border-border p-3 sm:grid-cols-[0.45fr_1fr_auto] sm:items-start"
                                        >
                                            <FormField
                                                label="Label"
                                                error={
                                                    errors[
                                                        `brand.social_links.${index}.label`
                                                    ]
                                                }
                                                required
                                            >
                                                <Input
                                                    value={link.label}
                                                    onChange={(event) =>
                                                        updateSocial(index, {
                                                            label: event.target
                                                                .value,
                                                        })
                                                    }
                                                    placeholder="GitHub"
                                                    className="h-8 text-xs"
                                                />
                                            </FormField>
                                            <FormField
                                                label="URL"
                                                error={
                                                    errors[
                                                        `brand.social_links.${index}.url`
                                                    ]
                                                }
                                                required
                                            >
                                                <Input
                                                    type="url"
                                                    value={link.url}
                                                    onChange={(event) =>
                                                        updateSocial(index, {
                                                            url: event.target
                                                                .value,
                                                        })
                                                    }
                                                    placeholder="https://github.com"
                                                    className="h-8 text-xs"
                                                />
                                            </FormField>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="mt-5 size-8 text-muted-foreground hover:text-destructive"
                                                onClick={() =>
                                                    updateBrand(
                                                        'social_links',
                                                        form.data.brand.social_links.filter(
                                                            (_, position) =>
                                                                position !==
                                                                index,
                                                        ),
                                                    )
                                                }
                                                aria-label="Remove social link"
                                            >
                                                <Trash2 className="size-3.5" />
                                            </Button>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Homepage hero"
                        description="The first thing visitors read. Keep the headline short enough to breathe."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Eyebrow"
                                htmlFor="home-eyebrow"
                                error={errors['home.eyebrow']}
                                className="sm:col-span-2"
                                required
                            >
                                <Input
                                    id="home-eyebrow"
                                    value={form.data.home.eyebrow}
                                    onChange={(event) =>
                                        updateHome(
                                            'eyebrow',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Headline"
                                htmlFor="home-headline"
                                error={errors['home.headline']}
                                className="sm:col-span-2"
                                required
                            >
                                <Input
                                    id="home-headline"
                                    value={form.data.home.headline}
                                    onChange={(event) =>
                                        updateHome(
                                            'headline',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Supporting text"
                                htmlFor="home-supporting"
                                error={errors['home.supporting_text']}
                                className="sm:col-span-2"
                                required
                            >
                                <Textarea
                                    id="home-supporting"
                                    value={form.data.home.supporting_text}
                                    onChange={(event) =>
                                        updateHome(
                                            'supporting_text',
                                            event.target.value,
                                        )
                                    }
                                    rows={3}
                                />
                            </FormField>

                            <FormField
                                label="Primary CTA label"
                                htmlFor="home-primary-cta"
                                error={errors['home.primary_cta_label']}
                                required
                            >
                                <Input
                                    id="home-primary-cta"
                                    value={form.data.home.primary_cta_label}
                                    onChange={(event) =>
                                        updateHome(
                                            'primary_cta_label',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Secondary CTA label"
                                htmlFor="home-secondary-cta"
                                error={errors['home.secondary_cta_label']}
                                required
                            >
                                <Input
                                    id="home-secondary-cta"
                                    value={form.data.home.secondary_cta_label}
                                    onChange={(event) =>
                                        updateHome(
                                            'secondary_cta_label',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Hero status line"
                                htmlFor="home-status"
                                error={errors['home.hero_status']}
                                className="sm:col-span-2"
                                hint="The tiny system-status line in the hero."
                            >
                                <Input
                                    id="home-status"
                                    value={form.data.home.hero_status}
                                    onChange={(event) =>
                                        updateHome(
                                            'hero_status',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Comedy statistics"
                        description="Clearly humorous metrics. Up to 6. Keep them obviously fictional."
                        actions={
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={form.data.home.stats.length >= 6}
                                onClick={() =>
                                    updateHome('stats', [
                                        ...form.data.home.stats,
                                        { value: '', label: '', note: '' },
                                    ])
                                }
                            >
                                <Plus />
                                Add stat
                            </Button>
                        }
                    >
                        <div className="space-y-3">
                            {form.data.home.stats.map((stat, index) => (
                                <div
                                    key={`stat-${index}`}
                                    className="rounded-lg border border-border p-3"
                                >
                                    <div className="grid gap-3 sm:grid-cols-[0.35fr_1fr_auto] sm:items-start">
                                        <FormField
                                            label="Value"
                                            error={
                                                errors[
                                                    `home.stats.${index}.value`
                                                ]
                                            }
                                            required
                                        >
                                            <Input
                                                value={stat.value}
                                                onChange={(event) =>
                                                    updateStat(index, {
                                                        value: event.target
                                                            .value,
                                                    })
                                                }
                                                placeholder="404"
                                                className="h-8 text-xs"
                                            />
                                        </FormField>
                                        <FormField
                                            label="Label"
                                            error={
                                                errors[
                                                    `home.stats.${index}.label`
                                                ]
                                            }
                                            required
                                        >
                                            <Input
                                                value={stat.label}
                                                onChange={(event) =>
                                                    updateStat(index, {
                                                        label: event.target
                                                            .value,
                                                    })
                                                }
                                                placeholder="Responsibilities found"
                                                className="h-8 text-xs"
                                            />
                                        </FormField>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="mt-5 size-8 text-muted-foreground hover:text-destructive"
                                            onClick={() =>
                                                updateHome(
                                                    'stats',
                                                    form.data.home.stats.filter(
                                                        (_, position) =>
                                                            position !== index,
                                                    ),
                                                )
                                            }
                                            aria-label="Remove statistic"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                    <FormField
                                        label="Note"
                                        error={
                                            errors[`home.stats.${index}.note`]
                                        }
                                        className="mt-2"
                                    >
                                        <Input
                                            value={stat.note}
                                            onChange={(event) =>
                                                updateStat(index, {
                                                    note: event.target.value,
                                                })
                                            }
                                            placeholder="Measured before opening DevTools"
                                            className="h-8 text-xs"
                                        />
                                    </FormField>
                                </div>
                            ))}
                        </div>
                    </FormSection>

                    <FormSection
                        title="Featured team section"
                        description="Introductory copy above the featured member cards."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Heading"
                                error={errors['home.featured_heading']}
                                required
                            >
                                <Input
                                    value={form.data.home.featured_heading}
                                    onChange={(event) =>
                                        updateHome(
                                            'featured_heading',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Intro"
                                error={errors['home.featured_intro']}
                            >
                                <Input
                                    value={form.data.home.featured_intro}
                                    onChange={(event) =>
                                        updateHome(
                                            'featured_intro',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Expertise section"
                        description="Playful service cards. Up to 6."
                        actions={
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={form.data.home.expertise.length >= 6}
                                onClick={() =>
                                    updateHome('expertise', [
                                        ...form.data.home.expertise,
                                        {
                                            title: '',
                                            tag: '',
                                            description: '',
                                        },
                                    ])
                                }
                            >
                                <Plus />
                                Add service
                            </Button>
                        }
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Section heading"
                                error={errors['home.expertise_heading']}
                                required
                            >
                                <Input
                                    value={form.data.home.expertise_heading}
                                    onChange={(event) =>
                                        updateHome(
                                            'expertise_heading',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Section intro"
                                error={errors['home.expertise_intro']}
                            >
                                <Input
                                    value={form.data.home.expertise_intro}
                                    onChange={(event) =>
                                        updateHome(
                                            'expertise_intro',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>

                        <div className="mt-5 space-y-3">
                            {form.data.home.expertise.map((item, index) => (
                                <div
                                    key={`expertise-${index}`}
                                    className="rounded-lg border border-border p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                                            Service{' '}
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="size-8 text-muted-foreground hover:text-destructive"
                                            onClick={() =>
                                                updateHome(
                                                    'expertise',
                                                    form.data.home.expertise.filter(
                                                        (_, position) =>
                                                            position !== index,
                                                    ),
                                                )
                                            }
                                            aria-label="Remove service"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                    <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_0.4fr]">
                                        <FormField
                                            label="Title"
                                            error={
                                                errors[
                                                    `home.expertise.${index}.title`
                                                ]
                                            }
                                            required
                                        >
                                            <Input
                                                value={item.title}
                                                onChange={(event) =>
                                                    updateExpertise(index, {
                                                        title: event.target
                                                            .value,
                                                    })
                                                }
                                                className="h-8 text-xs"
                                            />
                                        </FormField>
                                        <FormField
                                            label="Tag"
                                            error={
                                                errors[
                                                    `home.expertise.${index}.tag`
                                                ]
                                            }
                                        >
                                            <Input
                                                value={item.tag}
                                                onChange={(event) =>
                                                    updateExpertise(index, {
                                                        tag: event.target.value,
                                                    })
                                                }
                                                className="h-8 text-xs"
                                            />
                                        </FormField>
                                    </div>
                                    <FormField
                                        label="Description"
                                        error={
                                            errors[
                                                `home.expertise.${index}.description`
                                            ]
                                        }
                                        className="mt-3"
                                        required
                                    >
                                        <Textarea
                                            value={item.description}
                                            onChange={(event) =>
                                                updateExpertise(index, {
                                                    description:
                                                        event.target.value,
                                                })
                                            }
                                            rows={2}
                                            className="text-xs"
                                        />
                                    </FormField>
                                </div>
                            ))}
                        </div>
                    </FormSection>

                    <FormSection
                        title="Principles section"
                        description="The operating system. Up to 6 principles."
                        actions={
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={form.data.home.principles.length >= 6}
                                onClick={() =>
                                    updateHome('principles', [
                                        ...form.data.home.principles,
                                        { title: '', description: '' },
                                    ])
                                }
                            >
                                <Plus />
                                Add principle
                            </Button>
                        }
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Section heading"
                                error={errors['home.principles_heading']}
                                required
                            >
                                <Input
                                    value={form.data.home.principles_heading}
                                    onChange={(event) =>
                                        updateHome(
                                            'principles_heading',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Section intro"
                                error={errors['home.principles_intro']}
                            >
                                <Input
                                    value={form.data.home.principles_intro}
                                    onChange={(event) =>
                                        updateHome(
                                            'principles_intro',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>

                        <div className="mt-5 space-y-3">
                            {form.data.home.principles.map((item, index) => (
                                <div
                                    key={`principle-${index}`}
                                    className="rounded-lg border border-border p-3"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                                            Principle{' '}
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="size-8 text-muted-foreground hover:text-destructive"
                                            onClick={() =>
                                                updateHome(
                                                    'principles',
                                                    form.data.home.principles.filter(
                                                        (_, position) =>
                                                            position !== index,
                                                    ),
                                                )
                                            }
                                            aria-label="Remove principle"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                    <FormField
                                        label="Title"
                                        error={
                                            errors[
                                                `home.principles.${index}.title`
                                            ]
                                        }
                                        className="mt-2"
                                        required
                                    >
                                        <Input
                                            value={item.title}
                                            onChange={(event) =>
                                                updatePrinciple(index, {
                                                    title: event.target.value,
                                                })
                                            }
                                            className="h-8 text-xs"
                                        />
                                    </FormField>
                                    <FormField
                                        label="Description"
                                        error={
                                            errors[
                                                `home.principles.${index}.description`
                                            ]
                                        }
                                        className="mt-3"
                                        required
                                    >
                                        <Textarea
                                            value={item.description}
                                            onChange={(event) =>
                                                updatePrinciple(index, {
                                                    description:
                                                        event.target.value,
                                                })
                                            }
                                            rows={2}
                                            className="text-xs"
                                        />
                                    </FormField>
                                </div>
                            ))}
                        </div>
                    </FormSection>

                    <FormSection
                        title="Contact CTA & marquee"
                        description="Closing pitch and the scrolling slogans between sections."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="CTA heading"
                                error={errors['home.cta_heading']}
                                className="sm:col-span-2"
                                required
                            >
                                <Input
                                    value={form.data.home.cta_heading}
                                    onChange={(event) =>
                                        updateHome(
                                            'cta_heading',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="CTA text"
                                error={errors['home.cta_text']}
                                className="sm:col-span-2"
                            >
                                <Textarea
                                    value={form.data.home.cta_text}
                                    onChange={(event) =>
                                        updateHome(
                                            'cta_text',
                                            event.target.value,
                                        )
                                    }
                                    rows={2}
                                />
                            </FormField>
                            <FormField
                                label="CTA button label"
                                error={errors['home.cta_button_label']}
                                required
                            >
                                <Input
                                    value={form.data.home.cta_button_label}
                                    onChange={(event) =>
                                        updateHome(
                                            'cta_button_label',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                        </div>

                        <div className="mt-6 border-t border-border pt-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-sm font-medium">
                                        Marquee slogans
                                    </h3>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Up to 8 short phrases.
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        form.data.home.marquee.length >= 8
                                    }
                                    onClick={() =>
                                        updateHome('marquee', [
                                            ...form.data.home.marquee,
                                            '',
                                        ])
                                    }
                                >
                                    <Plus />
                                    Add slogan
                                </Button>
                            </div>

                            <div className="mt-3 space-y-2">
                                {form.data.home.marquee.map((phrase, index) => (
                                    <div
                                        key={`marquee-${index}`}
                                        className="flex items-start gap-2"
                                    >
                                        <Input
                                            value={phrase}
                                            onChange={(event) =>
                                                updateHome(
                                                    'marquee',
                                                    form.data.home.marquee.map(
                                                        (item, position) =>
                                                            position === index
                                                                ? event.target
                                                                      .value
                                                                : item,
                                                    ),
                                                )
                                            }
                                            className="h-8 text-xs"
                                            aria-label={`Slogan ${index + 1}`}
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                                            onClick={() =>
                                                updateHome(
                                                    'marquee',
                                                    form.data.home.marquee.filter(
                                                        (_, position) =>
                                                            position !== index,
                                                    ),
                                                )
                                            }
                                            aria-label="Remove slogan"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            {errors['home.marquee'] && (
                                <p className="mt-2 text-xs text-destructive">
                                    {errors['home.marquee']}
                                </p>
                            )}
                        </div>
                    </FormSection>

                    <FormSection
                        title="Team listing copy"
                        description="Header and empty-state copy on /team."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Eyebrow"
                                error={errors['team.eyebrow']}
                                className="sm:col-span-2"
                                required
                            >
                                <Input
                                    value={form.data.team.eyebrow}
                                    onChange={(event) =>
                                        updateTeam(
                                            'eyebrow',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Headline"
                                error={errors['team.headline']}
                                required
                            >
                                <Input
                                    value={form.data.team.headline}
                                    onChange={(event) =>
                                        updateTeam(
                                            'headline',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Empty state"
                                error={errors['team.empty_state']}
                                required
                            >
                                <Input
                                    value={form.data.team.empty_state}
                                    onChange={(event) =>
                                        updateTeam(
                                            'empty_state',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Intro"
                                error={errors['team.intro']}
                                className="sm:col-span-2"
                                required
                            >
                                <Textarea
                                    value={form.data.team.intro}
                                    onChange={(event) =>
                                        updateTeam('intro', event.target.value)
                                    }
                                    rows={3}
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        title="SEO & sharing"
                        description="Page titles and descriptions used in search results and social cards."
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField
                                label="Homepage title"
                                error={errors['seo.home_title']}
                                required
                            >
                                <Input
                                    value={form.data.seo.home_title}
                                    onChange={(event) =>
                                        updateSeo(
                                            'home_title',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Team page title"
                                error={errors['seo.team_title']}
                                required
                            >
                                <Input
                                    value={form.data.seo.team_title}
                                    onChange={(event) =>
                                        updateSeo(
                                            'team_title',
                                            event.target.value,
                                        )
                                    }
                                />
                            </FormField>
                            <FormField
                                label="Homepage description"
                                error={errors['seo.home_description']}
                                required
                            >
                                <Textarea
                                    value={form.data.seo.home_description}
                                    onChange={(event) =>
                                        updateSeo(
                                            'home_description',
                                            event.target.value,
                                        )
                                    }
                                    rows={3}
                                />
                            </FormField>
                            <FormField
                                label="Team page description"
                                error={errors['seo.team_description']}
                                required
                            >
                                <Textarea
                                    value={form.data.seo.team_description}
                                    onChange={(event) =>
                                        updateSeo(
                                            'team_description',
                                            event.target.value,
                                        )
                                    }
                                    rows={3}
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                        <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                            <Sparkles className="size-3.5 text-amber-500" />
                            Changes go live immediately after saving. The public
                            cache is cleared automatically.
                        </p>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <Save />
                            )}
                            Save all content
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

ContentEditor.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Website content', href: '/admin/content' },
    ],
} satisfies { breadcrumbs: BreadcrumbItem[] };
