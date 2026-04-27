import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import HeroSlider from '../components/HeroSlider';
import InsuranceCard from '../components/InsuranceCard';
import { insurancePlans } from '../data/mockdata';
import WhyChooseUs from "../components/WhyChooseUs";

const Home = () => {
  return (
    <>
      <Navbar />
      {}
      <HeroSection />
      <WhyChooseUs />
      <section className="py-32 bg-white/50">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text">
              Top Rated Insurance Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Compare verified plans from India's most trusted insurers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {insurancePlans.map((plan) => (
              <InsuranceCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Home;