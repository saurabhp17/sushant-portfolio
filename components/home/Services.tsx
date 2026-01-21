'use client';

import { Container } from '@/components/ui/container';
import { motion } from 'framer-motion';
import { PencilRuler, Home, Building2, PaintBucket } from 'lucide-react';

const services = [
    {
        icon: Home,
        title: 'Residential Architecture',
        description: 'Bespoke homes tailored to your lifestyle, blending functionality with aesthetic excellence.'
    },
    {
        icon: Building2,
        title: 'Commercial Design',
        description: 'Innovative workspaces and commercial environments that foster productivity and brand identity.'
    },
    {
        icon: PaintBucket,
        title: 'Interior Design',
        description: 'Curated interiors that harmonize materials, lighting, and furniture for a cohesive experience.'
    },
    {
        icon: PencilRuler,
        title: 'Landscape Planning',
        description: 'Integrating built forms with nature to create sustainable and rejuvenating outdoor spaces.'
    }
];

export function Services() {
    return (
        <section className="py-24 bg-white">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-sm font-medium uppercase tracking-widest text-neutral-500 mb-2 block">What We Do</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900">
                        Comprehensive Design Expertise
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="p-6 bg-neutral-50 rounded-sm hover:bg-neutral-100 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-white rounded-sm flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                <service.icon className="text-neutral-900" size={24} />
                            </div>
                            <h3 className="text-xl font-serif font-bold text-neutral-900 mb-3">{service.title}</h3>
                            <p className="text-neutral-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
