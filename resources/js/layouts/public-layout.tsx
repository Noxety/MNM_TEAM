import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/brand/site-footer';
import { SiteNavigation } from '@/components/brand/site-navigation';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="public-shell flex min-h-screen flex-col">
            <SiteNavigation />
            <main className="relative z-10 flex-1">{children}</main>
            <SiteFooter />
        </div>
    );
}
