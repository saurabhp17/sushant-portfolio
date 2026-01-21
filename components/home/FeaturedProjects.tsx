'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function FeaturedProjects() {
    // Only show first 2 projects
    const featured = projects.slice(0, 2);

    return (
        <section className="py-20 md:py-32 bg-neutral-50">
            <Container>
                <div className="flex justify-between items-end mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-4">
                            Selected Works
                        </h2>
                        <p className="text-neutral-500 max-w-md">
                            A curated selection of our most recent architectural and interior design projects.
                        </p>
                    </motion.div>

                    <Link
                        href="/projects"
                        className="hidden md:flex items-center gap-2 text-neutral-900 hover:text-neutral-600 transition-colors font-medium"
                    >
                        View All Projects <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="space-y-24">
                    {featured.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className={cn(
                                "group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center",
                                index % 2 === 1 ? "md:grid-flow-col-dense" : ""
                            )}
                        >
                            <div className={index % 2 === 1 ? "md:col-start-2" : ""}>
                                <Link href={`/projects/${project.slug}`} className="block overflow-hidden rounded-sm aspect-[4/3] relative">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                                    <Image
                                        src={project.coverImage}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </Link>
                            </div>

                            <div className={index % 2 === 1 ? "md:col-start-1" : ""}>
                                <span className="text-sm font-medium text-neutral-500 tracking-wider uppercase mb-2 block">
                                    {project.category} — {project.year}
                                </span>
                                <h3 className="text-2xl md:text-4xl font-serif font-bold text-neutral-900 mb-6 group-hover:text-neutral-600 transition-colors">
                                    <Link href={`/projects/${project.slug}`}>
                                        {project.title}
                                    </Link>
                                </h3>
                                <p className="text-neutral-600 leading-relaxed mb-8">
                                    {project.description}
                                </p>
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="inline-flex items-center gap-2 text-neutral-900 border-b border-neutral-300 pb-1 hover:border-neutral-900 transition-colors"
                                >
                                    View Documentation <ArrowRight size={16} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center md:hidden">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-neutral-900 font-medium"
                    >
                        View All Projects <ArrowRight size={18} />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
