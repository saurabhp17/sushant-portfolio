import { ProjectGrid } from '@/components/portfolio/ProjectGrid';
import { Container } from '@/components/ui/container';
import { projects } from '@/data/projects';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Projects | Sushant Deshmukh',
    description: 'Explore our portfolio of residential, commercial, and interior design projects.',
};

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-neutral-50 pb-20">
            <div className="bg-white pt-24 pb-12 md:pt-32 md:pb-20 border-b border-neutral-100">
                <Container>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-900 mb-6">
                        Our Portfolio
                    </h1>
                    <p className="text-lg text-neutral-500 max-w-2xl font-light">
                        A collection of spaces defined by light, material, and geometric precision.
                    </p>
                </Container>
            </div>

            <ProjectGrid projects={projects} />
        </div>
    );
}
