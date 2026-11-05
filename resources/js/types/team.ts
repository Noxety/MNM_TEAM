export type TeamLevel = {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    badge_style?: string | null;
    display_order?: number;
    is_active?: boolean;
};

export type Department = {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    badge_style?: string | null;
    display_order?: number;
    is_active?: boolean;
};

export type TeamMemberPhoto = {
    id: number;
    image_url: string;
    caption: string | null;
    display_order: number;
};

export type TeamMember = {
    id: number;
    name: string;
    slug: string;
    job_title: string;
    profile_photo_url: string | null;
    tagline: string | null;
    bio: string | null;
    favorite_excuse: string | null;
    superpower: string | null;
    current_status: string | null;
    skills: string[];
    social_links: Record<string, string>;
    is_featured: boolean;
    level: TeamLevel;
    department: Department | null;
    gallery: TeamMemberPhoto[];
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    per_page: number;
    links: PaginationLink[];
    path: string;
    first_page_url: string;
    last_page_url: string;
    next_page_url: string | null;
    prev_page_url: string | null;
};

export type TeamFilters = {
    search: string;
    level: string;
    department: string;
    featured: boolean;
};

export type AdminTeamMemberRow = {
    id: number;
    name: string;
    slug: string;
    job_title: string;
    profile_photo_url: string | null;
    level: Pick<TeamLevel, 'id' | 'name' | 'badge_style'>;
    department: Pick<Department, 'id' | 'name'> | null;
    is_active: boolean;
    is_featured: boolean;
    display_order: number;
    updated_at: string | null;
};

export type AdminTeamMemberFilters = {
    search: string;
    level: string;
    department: string;
    status: string;
    featured: string;
};

export type AdminGalleryItem = {
    id: number;
    image_url: string;
    caption: string;
    display_order: number;
};

export type AdminTeamMember = {
    id: number;
    name: string;
    slug: string;
    job_title: string;
    team_level_id: number;
    department_id: number | null;
    profile_photo_url: string | null;
    tagline: string;
    bio: string;
    favorite_excuse: string;
    superpower: string;
    current_status: string;
    skills: string[];
    github_url: string;
    linkedin_url: string;
    x_url: string;
    website_url: string;
    is_featured: boolean;
    is_active: boolean;
    display_order: number;
    gallery: AdminGalleryItem[];
};

export type TeamMemberFormData = {
    name: string;
    slug: string;
    job_title: string;
    team_level_id: string;
    department_id: string;
    profile_photo: File | null;
    remove_profile_photo: boolean;
    tagline: string;
    bio: string;
    favorite_excuse: string;
    superpower: string;
    current_status: string;
    skills: string[];
    github_url: string;
    linkedin_url: string;
    x_url: string;
    website_url: string;
    gallery_photos: File[];
    new_gallery_captions: string[];
    gallery: AdminGalleryItem[];
    removed_gallery_ids: number[];
    is_featured: boolean;
    is_active: boolean;
    display_order: number;
};

export type AdminTeamLevel = TeamLevel & {
    is_active: boolean;
    members_count: number;
    created_at?: string;
    updated_at?: string;
};

export type AdminDepartment = Department & {
    is_active: boolean;
    members_count: number;
    created_at?: string;
    updated_at?: string;
};

export type TaxonomyFormData = {
    name: string;
    slug: string;
    description: string;
    badge_style?: string;
    display_order: number;
    is_active: boolean;
};
