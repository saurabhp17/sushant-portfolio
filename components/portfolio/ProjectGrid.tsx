'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, ProjectCategory } from '@/data/types';
import { ProjectCard } from './ProjectCard';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';

interface ProjectGridProps {
    projects: Project[];
}

const categories: (ProjectCategory | 'All')[] = ['All', 'Residential', 'Commercial', 'Interior'];

export function ProjectGrid({ projects }: ProjectGridProps) {
    const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');

    const filteredProjects = projects.filter(
        (project) => filter === 'All' || project.category === filter
    );

    return (
        <section className="py-12 md:py-24">
            <Container>
                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-12 md:mb-20 justify-center md:justify-start">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                                filter === cat
                                    ? "bg-neutral-900 text-white border-neutral-900"
                                    : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-900"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </Container>
        </section>
    );
}
