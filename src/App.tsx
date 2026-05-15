import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Categories from './components/Categories';
import HowItWorks from './components/HowItWorks';
import Brands from './components/Brands';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Calculator from './components/Calculator';

export default function App() {
  return (
    <div className="relative w-full min-h-screen bg-rgb-gray text-rgb-dark font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <Highlights />
      <Products />
      <WhyChooseUs />
      <Categories />
      <HowItWorks />
      <Brands />
      <Testimonials />
      <Location />
      <Footer />
      <WhatsAppButton />
      <Calculator />
    </div>
  );
}

