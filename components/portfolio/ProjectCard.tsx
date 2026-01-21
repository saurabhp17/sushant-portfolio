'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project } from '@/data/types';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group"
        >
            <Link href={`/projects/${project.slug}`} className="block relative overflow-hidden aspect-[3/4] md:aspect-[4/5] bg-neutral-100">
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <span className="bg-white text-black rounded-full p-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <ArrowUpRight size={24} />
                    </span>
                </div>
                <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </Link>

            <div className="mt-4 space-y-1">
                <span className="text-xs font-medium text-neutral-500 uppercase tracking-widest">
                    {project.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-neutral-900 group-hover:text-neutral-600 transition-colors">
                    <Link href={`/projects/${project.slug}`}>
                        {project.title}
                    </Link>
                </h3>
                <p className="text-sm text-neutral-500">{project.location}</p>
            </div>
        </motion.div>
    );
}
