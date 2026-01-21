import { Container } from '@/components/ui/container';
import { team } from '@/data/team';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'About | Sushant Deshmukh',
    description: 'Learn about our studio, our philosophy, and the team behind our architectural projects.',
};

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero / Intro */}
            <section className="pt-32 pb-20 border-b border-neutral-100">
                <Container>
                    <div className="max-w-4xl">
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-900 mb-8">
                            We design timeless spaces that elevate the human experience.
                        </h1>
                        <p className="text-xl font-light text-neutral-600 leading-relaxed">
                            Founded in 2018, Sushant Deshmukh Architects is a multidisciplinary design studio based in Pune. We believe in the power of architecture to shape emotions and behaviors. Our work explores the intersection of nature, geometry, and utility.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Philosophy */}
            <section className="py-24 bg-neutral-50">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-[4/5] w-full">
                            <Image
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop"
                                alt="Studio Philosophy"
                                fill
                                className="object-cover rounded-sm shadow-sm"
                            />
                        </div>
                        <div className="space-y-6 text-neutral-800">
                            <h2 className="text-3xl font-serif font-bold mb-6">Our Philosophy</h2>
                            <p className="font-light leading-relaxed">
                                We approach every project as a unique narrative. Context is our starting point—the site, the climate, the culture, and the client&apos;s needs. We strip away the unnecessary to reveal the essence of the space.
                            </p>
                            <p className="font-light leading-relaxed">
                                Sustainability is not just a buzzword for us; it is integral to our design process. We prioritize natural light, ventilation, and locally sourced materials to create buildings that breathe and age gracefully.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Team */}
            <section className="py-24">
                <Container>
                    <h2 className="text-3xl font-serif font-bold mb-16 text-center">Meet Our Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member) => (
                            <div key={member.id} className="group">
                                <div className="overflow-hidden aspect-[3/4] mb-4 bg-neutral-100 relative">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale hover:grayscale-0"
                                    />
                                </div>
                                <h3 className="text-lg font-serif font-bold text-neutral-900">{member.name}</h3>
                                <p className="text-sm text-neutral-500 uppercase tracking-widest mb-2">{member.role}</p>
                                <p className="text-sm font-light text-neutral-600">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
