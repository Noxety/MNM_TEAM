import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import PublicLayout from '@/layouts/public-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'BlameVerse';

void createInertiaApp({
    title: (title) =>
        title
            ? title.includes('BlameVerse')
                ? title
                : `${title} - ${appName}`
            : `${appName} — We Code. You Blame.`,
    layout: (name) => {
        switch (true) {
            case name === 'home' ||
                name === 'team/index' ||
                name === 'team/show':
                return PublicLayout;
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#c8ff3d',
    },
});

// This will set light / dark mode on load...
initializeTheme();
