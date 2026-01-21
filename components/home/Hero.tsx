'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <Image
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2560&auto=format&fit=crop"
                    alt="Architectural minimalist building"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            <Container className="relative z-20 text-white text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
                        Crafting Spaces That <br />
                        <span className="italic font-light">Inspire & Endure</span>
                    </h1>
                    <p className="text-lg md:text-xl font-light text-neutral-200 max-w-2xl mx-auto">
                        Timeless architecture and interior design by Sushant Deshmukh.
                    </p>
                </motion.div>
            </Container>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
            >
                <div className="animate-bounce">
                    <ArrowDown className="text-white opacity-80" size={32} />
                </div>
            </motion.div>
        </section>
    );
}
