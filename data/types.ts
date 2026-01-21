export type ProjectCategory = 'Residential' | 'Commercial' | 'Interior';

export interface Project {
    id: string;
    slug: string;
    title: string;
    category: ProjectCategory;
    location: string;
    year: string;
    description: string;
    images: string[];
    coverImage: string;
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    image: string;
    bio: string;
}
