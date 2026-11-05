import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function FormSection({
    title,
    description,
    children,
    className,
    actions,
}: {
    title: string;
    description?: string;
    children: ReactNode;
    className?: string;
    actions?: ReactNode;
}) {
    return (
        <section
            className={cn(
                'rounded-xl border border-border bg-card text-card-foreground shadow-sm',
                className,
            )}
        >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
                <div>
                    <h2 className="text-sm font-semibold tracking-tight">
                        {title}
                    </h2>
                    {description && (
                        <p className="mt-1 max-w-2xl text-xs leading-5 text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
                {actions}
            </div>
            <div className="px-5 py-5 sm:px-6">{children}</div>
        </section>
    );
}
