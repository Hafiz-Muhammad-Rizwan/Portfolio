import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import ParticleCloudSection from '@/components/ParticleCloudSection';
import RotaryWheelShowcase from '@/components/RotaryWheelShowcase';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Badges from '@/components/Badges';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <ParticleCloudSection />
      <RotaryWheelShowcase />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Badges />
      <Testimonials />
      <Contact />
    </>
  );
}
