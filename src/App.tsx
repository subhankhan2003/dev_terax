import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import Marketing from './components/Marketing';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden page-3d">
      <ParticlesBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <About />
        <Process />
        <WhyChooseUs />
        <Marketing />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
