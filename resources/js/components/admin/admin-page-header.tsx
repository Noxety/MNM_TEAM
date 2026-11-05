import type { ReactNode } from 'react';

export function AdminPageHeader({
    title,
    description,
    eyebrow,
    actions,
}: {
    title: string;
    description?: string;
    eyebrow?: string;
    actions?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                {eyebrow && (
                    <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                        {eyebrow}
                    </p>
                )}
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-balance">
                    {title}
                </h1>
                {description && (
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {actions && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
}
