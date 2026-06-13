import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import AISolutions from '@/components/AISolutions';
import WhyChooseUs from '@/components/WhyChooseUs';
import CaseStudies from '@/components/CaseStudies';
import Testimonials from '@/components/Testimonials';
import Packages from '@/components/Packages';
import Process from '@/components/Process';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <Services />
        <AISolutions />
        <WhyChooseUs />
        <CaseStudies />
        <Testimonials />
        <Packages />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
