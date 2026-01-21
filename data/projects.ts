import { Project } from './types';

export const projects: Project[] = [
    {
        id: '1',
        slug: 'skyline-residence',
        title: 'Skyline Residence',
        category: 'Residential',
        location: 'Pune, India',
        year: '2023',
        description: 'A modern luxury residence focusing on open spaces and natural light, overlooking the city skyline.',
        coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1512915994216-e52794f29a00?q=80&w=2600&auto=format&fit=crop',
        ],
    },
    {
        id: '2',
        slug: 'azure-office-complex',
        title: 'Azure Office Complex',
        category: 'Commercial',
        location: 'Pune, India',
        year: '2022',
        description: 'Sustainable commercial complex designed for the modern workforce, integrating biophilic design principles.',
        coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2669&auto=format&fit=crop',
        ],
    },
    {
        id: '3',
        slug: 'zenith-interiors',
        title: 'Zenith Interiors',
        category: 'Interior',
        location: 'Bangalore, India',
        year: '2024',
        description: 'Minimalist interior design for a boutique hotel, emphasizing calm and serenity through geometry and palette.',
        coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2500&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2500&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2532&auto=format&fit=crop',
        ],
    },
    {
        id: '4',
        slug: 'vertex-villa',
        title: 'Vertex Villa',
        category: 'Residential',
        location: 'Goa, India',
        year: '2023',
        description: 'A holiday home that blends traditional Goan architecture with contemporary geometric forms.',
        coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2560&auto=format&fit=crop',
        ],
    },
];
