import { usePage } from '@inertiajs/react';

import { BlameVerseMark } from '@/components/brand/blameverse-logo';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <BlameVerseMark className="size-8 rounded-lg" />
            <div className="ml-1 grid flex-1 text-left">
                <span className="truncate text-[13px] leading-tight font-black tracking-[-0.035em] text-sidebar-foreground uppercase">
                    {name}
                </span>
                <span className="truncate font-mono text-[8px] tracking-[0.22em] text-sidebar-foreground/40 uppercase">
                    Mission control
                </span>
            </div>
        </>
    );
}
