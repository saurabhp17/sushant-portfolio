'use client';

import { Container } from '@/components/ui/container';
import Link from 'next/link';

export function CTA() {
    return (
        <section className="py-32 bg-neutral-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-700 via-neutral-900 to-neutral-900" />
            </div>

            <Container className="relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                    Have a project in mind?
                </h2>
                <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto mb-10">
                    Let&apos;s discuss how we can turn your vision into reality. We are always looking for new challenges and collaborations.
                </p>
                <Link
                    href="/contact"
                    className="inline-block bg-white text-neutral-900 px-10 py-5 font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors"
                >
                    Start a Conversation
                </Link>
            </Container>
        </section>
    );
}
