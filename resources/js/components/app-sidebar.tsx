import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    FolderCog,
    Globe2,
    Layers3,
    LayoutDashboard,
    PenLine,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Overview',
        href: '/admin',
        icon: LayoutDashboard,
    },
    {
        title: 'Team profiles',
        href: '/admin/team-members',
        icon: Users,
    },
    {
        title: 'Team levels',
        href: '/admin/team-levels',
        icon: Layers3,
    },
    {
        title: 'Departments',
        href: '/admin/departments',
        icon: FolderCog,
    },
    {
        title: 'Site content',
        href: '/admin/content',
        icon: PenLine,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            tooltip={{ children: 'View public site' }}
                        >
                            <a
                                href="/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Globe2 />
                                <span>View public site</span>
                                <ArrowUpRight className="ml-auto size-3.5 opacity-50" />
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
