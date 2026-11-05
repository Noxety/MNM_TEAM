import { Head, usePage } from '@inertiajs/react';
import { ComedyStats } from '@/components/home/comedy-stats';
import { ContactCta } from '@/components/home/contact-cta';
import { ExpertiseSection } from '@/components/home/expertise-section';
import { FeaturedTeam } from '@/components/home/featured-team';
import { HeroSection } from '@/components/home/hero-section';
import { MarqueeStrip } from '@/components/home/marquee-strip';
import { PrinciplesSection } from '@/components/home/principles-section';
import type { TeamMember } from '@/types';

export default function Home({
    featuredMembers,
}: {
    featuredMembers: TeamMember[];
}) {
    const { site } = usePage().props;
    const home = site.home;

    return (
        <>
            <Head title={site.seo.home_title}>
                <meta name="description" content={site.seo.home_description} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BlameVerse" />
                <meta property="og:title" content={site.seo.home_title} />
                <meta
                    property="og:description"
                    content={site.seo.home_description}
                />
                <meta property="og:image" content="/og-image.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={site.seo.home_title} />
                <meta
                    name="twitter:description"
                    content={site.seo.home_description}
                />
                <meta name="twitter:image" content="/og-image.png" />
            </Head>

            <HeroSection content={home} featuredMembers={featuredMembers} />
            <MarqueeStrip items={home.marquee} />
            <ComedyStats stats={home.stats} />
            <FeaturedTeam content={home} members={featuredMembers} />
            <ExpertiseSection content={home} />
            <PrinciplesSection content={home} />
            <ContactCta
                content={home}
                email={site.brand.contact_email ?? null}
            />
        </>
    );
}
