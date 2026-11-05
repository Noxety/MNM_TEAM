export type SiteStat = {
    value: string;
    label: string;
    note: string;
};

export type SiteExpertise = {
    title: string;
    tag: string;
    description: string;
};

export type SitePrinciple = {
    title: string;
    description: string;
};

export type SiteSocialLink = {
    label: string;
    url: string;
};

export type SiteContent = {
    brand: {
        tagline: string;
        short_description: string;
        footer_joke: string;
        contact_email: string | null;
        social_links: SiteSocialLink[];
    };
    home: {
        eyebrow: string;
        headline: string;
        supporting_text: string;
        primary_cta_label: string;
        secondary_cta_label: string;
        hero_status: string;
        stats: SiteStat[];
        featured_heading: string;
        featured_intro: string;
        expertise_heading: string;
        expertise_intro: string;
        expertise: SiteExpertise[];
        principles_heading: string;
        principles_intro: string;
        principles: SitePrinciple[];
        cta_heading: string;
        cta_text: string;
        cta_button_label: string;
        marquee: string[];
    };
    team: {
        eyebrow: string;
        headline: string;
        intro: string;
        empty_state: string;
    };
    seo: {
        home_title: string;
        home_description: string;
        team_title: string;
        team_description: string;
    };
};
