import { About } from '@/components/about';
import { LandingHero } from '@/components/landing-hero';
import { Projects } from '@/components/projects';

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <LandingHero />
      <About />
      <Projects />
    </main>
  );
}
