import { Container } from '@/components/ui/container';
import { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Contact | Sushant Deshmukh',
    description: 'Get in touch to discuss your next architectural project.',
};

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen pt-32 pb-24">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                    <div className="space-y-12">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-6">
                                Let&apos;s Build Something<br />Beautiful Together
                            </h1>
                            <p className="text-lg text-neutral-500 font-light">
                                Whether you have a specific project in mind or just want to explore possibilities, we are here to listen.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-neutral-900 mt-1" />
                                <div>
                                    <h3 className="font-bold text-neutral-900">Studio Address</h3>
                                    <p className="text-neutral-800 font-light mt-1">
                                        Plot No. 45, Baner Road, <br />
                                        Pune, Maharashtra - 411045
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Mail className="text-neutral-900 mt-1" />
                                <div>
                                    <h3 className="font-bold text-neutral-900">Email Us</h3>
                                    <a href="mailto:sushant.deshmukh@gmail.com" className="text-neutral-800 font-light mt-1 hover:text-neutral-900 transition-colors block">
                                        sushant.deshmukh@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-neutral-900 mt-1" />
                                <div>
                                    <h3 className="font-bold text-neutral-900">Call Us</h3>
                                    <a href="tel:+919876543210" className="text-neutral-800 font-light mt-1 hover:text-neutral-900 transition-colors block">
                                        +91 98765 43210
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-64 bg-neutral-100 rounded-sm relative overflow-hidden flex items-center justify-center">
                            <span className="text-neutral-400 font-medium">Google Map Embed Placeholder</span>
                        </div>
                    </div>

                    <div className="bg-neutral-50 p-8 md:p-12 rounded-sm border border-neutral-100">
                        <h2 className="text-2xl font-serif font-bold mb-8 text-neutral-900">Send us a message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-neutral-900">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-900 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-neutral-900">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-3 bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-900 transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-neutral-900">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full px-4 py-3 bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-900 transition-colors"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-neutral-900">Message</label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    className="w-full px-4 py-3 bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-neutral-900 transition-colors resize-none"
                                    placeholder="Tell us about your project..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-neutral-900 text-white py-4 font-medium hover:bg-neutral-800 transition-colors uppercase tracking-widest text-sm"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </Container>
        </div>
    );
}
