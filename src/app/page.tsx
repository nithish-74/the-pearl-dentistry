import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import DoctorProfile from '@/components/DoctorProfile';
import ContactLocation from '@/components/ContactLocation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <TopBar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <WhyUs />
        <Testimonials />
        <DoctorProfile />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  );
}
