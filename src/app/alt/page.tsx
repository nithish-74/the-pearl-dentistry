"use client";
import './alt.css';
import { useEffect } from 'react';
import { Header } from '@/components/alt/Header';
import { Hero } from '@/components/alt/Hero';
import { TrustBar } from '@/components/alt/TrustBar';
import { Services } from '@/components/alt/Services';
import { WhyChooseUs } from '@/components/alt/WhyChooseUs';
import { Testimonials } from '@/components/alt/Testimonials';
import { DoctorProfile } from '@/components/alt/DoctorProfile';
import { ContactLocation } from '@/components/alt/ContactLocation';
import { Footer } from '@/components/alt/Footer';
import { Toaster } from '@/components/alt/ui/sonner';

export default function AlternateHome() {
  useEffect(() => {
    // Force smooth scroll globally for the alternate site
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-slate-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <DoctorProfile />
        <ContactLocation />
      </main>
      <Footer />
      <Toaster position="top-right" richColors />
    </div>
  );
}
