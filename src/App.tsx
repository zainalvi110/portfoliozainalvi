import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BootScreen from '@/components/BootScreen';
import DataRain from '@/components/DataRain';
import StatusBar from '@/components/StatusBar';

export default function App() {
  return (
    <div className="grain min-h-screen text-white sm:pb-8">
      <DataRain />
      <div className="tech-grid" aria-hidden="true" />
      <div className="crt-overlay" aria-hidden="true" />
      <BootScreen />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <StatusBar />
    </div>
  );
}
