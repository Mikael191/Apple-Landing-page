import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductUsage from '@/components/ProductUsage';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white">
      <Header />
      <Hero />
      <Features />
      <ProductUsage />
      <Testimonials />
      <Footer />
    </main>
  );
}
