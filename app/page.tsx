import { Hero } from '@/components/home/Hero';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Services } from '@/components/home/Services';
import { AboutSummary } from '@/components/home/AboutSummary';
import { CTA } from '@/components/home/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <Services />
      <FeaturedProjects />
      <CTA />
    </>
  );
}
