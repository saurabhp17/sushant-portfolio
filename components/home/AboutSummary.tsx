'use client';

import { Container } from '@/components/ui/container';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function AboutSummary() {
    return (
        <section className="py-24 bg-neutral-50">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[500px] w-full"
                    >
                        <div className="absolute inset-0 bg-neutral-200">
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop"
                                alt="Studio Workspace"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-neutral-900 z-10 p-8 flex items-center justify-center text-white hidden md:flex">
                            <span className="font-serif text-4xl font-bold text-center leading-tight">
                                6+ <br />
                                <span className="text-xs font-sans font-normal uppercase tracking-widest text-neutral-400">Years Exp.</span>
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-sm font-medium uppercase tracking-widest text-neutral-500 mb-4 block">About Our Studio</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-neutral-900 mb-6 leading-tight">
                            Designing for the Future, Rooted in Tradition
                        </h2>
                        <div className="space-y-6 text-neutral-600 leading-relaxed font-light">
                            <p>
                                At Sushant Deshmukh Architects, we see architecture as a medium to improve quality of life. Our designs are driven by a deep understanding of context, climate, and culture.
                            </p>
                            <p>
                                From private residences to large-scale commercial complexes, our portfolio reflects a commitment to innovation and sustainability. We believe that good design should be accessible, functional, and enduring.
                            </p>
                        </div>
                        <div className="mt-8">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 text-neutral-900 font-medium hover:opacity-70 transition-opacity border-b border-neutral-900 pb-1"
                            >
                                Read More About Us <ArrowRight size={18} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}
