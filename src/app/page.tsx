import { Hero } from '@/components/sections/Hero/Hero';
import { SelectedWorks } from '@/components/sections/SelectedWorks/SelectedWorks';
import { Problems } from '@/components/sections/Problems/Problems';
import { Capabilities } from '@/components/sections/Capabilities/Capabilities';
import { Experience } from '@/components/sections/Experience/Experience';
import { About } from '@/components/sections/About/About';
import { Contact } from '@/components/sections/Contact/Contact';

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <SelectedWorks />
        <Problems />
        <Capabilities />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  );
}
