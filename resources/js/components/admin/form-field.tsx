import type { ReactNode } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export function FormField({
    label,
    htmlFor,
    error,
    hint,
    required = false,
    children,
    className,
}: {
    label: string;
    htmlFor?: string;
    error?: string;
    hint?: string;
    required?: boolean;
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('grid gap-2', className)}>
            <Label htmlFor={htmlFor} className="flex items-center gap-1.5">
                {label}
                {required ? (
                    <span className="text-destructive" aria-hidden="true">
                        *
                    </span>
                ) : (
                    <span className="text-[10px] font-normal text-muted-foreground">
                        optional
                    </span>
                )}
            </Label>
            {children}
            {hint && !error && (
                <p className="text-[11px] leading-4 text-muted-foreground">
                    {hint}
                </p>
            )}
            <InputError message={error} />
        </div>
    );
}
