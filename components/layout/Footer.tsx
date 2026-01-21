import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
    return (
        <footer className="bg-neutral-900 text-neutral-400 py-12 md:py-16">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <Link href="/" className="flex items-center gap-4 text-white group">
                            <Logo className="h-10 w-10 text-white group-hover:opacity-80 transition-opacity" />
                            <span className="text-2xl font-serif font-bold">Sushant Deshmukh</span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed">
                            Creating spaces that inspire, function, and endure. Specialized in residential and commercial architecture.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-white font-medium">Contact</h3>
                        <ul className="space-y-2 text-sm">
                            <li>Pune, Maharashtra</li>
                            <li>+91 98765 43210</li>
                            <li>
                                <a href="mailto:sushant.deshmukh@gmail.com" className="hover:text-white transition-colors">
                                    sushant.deshmukh@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-white font-medium">Social</h3>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-white transition-colors">
                                <Instagram size={20} />
                                <span className="sr-only">Instagram</span>
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <Linkedin size={20} />
                                <span className="sr-only">LinkedIn</span>
                            </a>
                            <a href="mailto:sushant.deshmukh@gmail.com" className="hover:text-white transition-colors">
                                <Mail size={20} />
                                <span className="sr-only">Email</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
                    <p>© {new Date().getFullYear()} Sushant Deshmukh. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
