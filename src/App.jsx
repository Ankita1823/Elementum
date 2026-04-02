import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import HelpSection from './components/HelpSection';
import OfferSection from './components/OfferSection';
import TestimonialSection from './components/TestimonialSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-accent selection:text-black overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <FeatureSection />
        <HelpSection />
        <OfferSection />
        <TestimonialSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
