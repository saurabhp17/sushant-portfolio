'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';
import { Logo } from '@/components/ui/Logo';

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        // Check initial scroll
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper for text color based on scroll state
    const textColorClass = scrolled ? 'text-neutral-900' : 'text-white';
    const mobileMenuButtonClass = scrolled ? 'text-neutral-900' : 'text-white';

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-neutral-200/50' : 'bg-transparent'
            )}
        >
            <Container>
                <div className="flex h-20 items-center justify-between">
                    <Link href="/" className={cn("flex items-center gap-3 transition-colors hover:opacity-80", textColorClass)}>
                        <Logo className="h-7 w-7 md:h-8 md:w-8" />
                        <span
                            className="text-xl md:text-2xl tracking-normal hidden min-[380px]:inline-block"
                            style={{ fontFamily: 'var(--font-berkshire)' }}
                        >
                            Sushant Deshmukh
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'text-sm font-medium transition-colors hover:opacity-70',
                                    textColorClass,
                                    pathname === item.href ? 'underline underline-offset-4' : ''
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className={cn("md:hidden p-2 hover:opacity-70 transition-opacity", mobileMenuButtonClass)}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} className="text-neutral-900" /> : <Menu size={24} />}
                    </button>
                </div>
            </Container>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-neutral-100 overflow-hidden"
                    >
                        <Container className="py-4 flex flex-col gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        'text-lg font-medium transition-colors hover:text-neutral-900',
                                        pathname === item.href ? 'text-neutral-900' : 'text-neutral-500'
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </Container>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
