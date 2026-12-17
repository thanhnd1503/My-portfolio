import { Hero } from '@/components/sections/Hero/Hero';
import { Results } from '@/components/sections/Results/Results';
import { SelectedWorks } from '@/components/sections/SelectedWorks/SelectedWorks';
import { Incidents } from '@/components/sections/Incidents/Incidents';
import { Capabilities } from '@/components/sections/Capabilities/Capabilities';
import { Experience } from '@/components/sections/Experience/Experience';
import { About } from '@/components/sections/About/About';
import { Contact } from '@/components/sections/Contact/Contact';

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <Results />
        <SelectedWorks />
        <Incidents />
        <Capabilities />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  );
}
