import { projects } from '@/data/projects';
import { Container } from '@/components/ui/container';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

interface ProjectPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <article className="min-h-screen bg-white">
            {/* Hero Header */}
            <div className="h-[60vh] md:h-[80vh] relative w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/20 z-10" />
                <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority
                />
                <Container className="absolute bottom-12 left-0 right-0 z-20 text-white">
                    <h1 className="text-4xl md:text-7xl font-serif font-bold mb-4">{project.title}</h1>
                    <div className="flex flex-wrap gap-6 text-sm md:text-base font-light tracking-wide uppercase">
                        <span>{project.location}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                        <span>•</span>
                        <span>{project.category}</span>
                    </div>
                </Container>
            </div>

            <Container className="py-20 md:py-32">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
                    <div className="md:col-span-1">
                        <Link href="/projects" className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 mb-8 transition-colors">
                            <ArrowLeft size={16} /> Back to Projects
                        </Link>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Location</h3>
                                <p className="text-neutral-900">{project.location}</p>
                            </div>
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Year</h3>
                                <p className="text-neutral-900">{project.year}</p>
                            </div>
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Category</h3>
                                <p className="text-neutral-900">{project.category}</p>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-8 text-lg font-light leading-relaxed text-neutral-700">
                        <p>{project.description}</p>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </div>
                </div>

                {/* Gallery */}
                <div className="mt-24 space-y-8 md:space-y-24">
                    {project.images.map((img, idx) => (
                        <div key={idx} className="w-full">
                            <Image
                                src={img}
                                alt={`${project.title} view ${idx + 1}`}
                                width={2560}
                                height={1920}
                                className="w-full h-auto rounded-sm"
                            />
                            <p className="mt-4 text-sm text-neutral-500 italic text-center">Architectural view {idx + 1}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </article>
    );
}
