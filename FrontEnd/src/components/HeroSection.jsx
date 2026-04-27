import React from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from './HeroSlider'; 
import logoSrc from '../assets/logo.png'; 
import HeroRight from './HeroRight';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center py-20 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb]/10 via-white to-[#1e40af]/10"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-[#2563eb]/20 to-[#1e40af]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-[#f59e0b]/20 to-[#fbbf24]/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1000ms'}}></div>
      </div>
      
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {}
          <div className="space-y-6">

            {}
            <div className="w-full h-[180px] rounded-xl overflow-hidden shadow-lg">
              <HeroSlider />
            </div>

            {}
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              <span className="text-gray-900">Compare & Buy</span>
              <br />
              <span className="bg-gradient-to-r from-[#2563eb] to-[#1e40af] bg-clip-text text-transparent">
                Best Insurance Plans
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Save up to 60% on premiums. Compare 100+ plans from top insurers. 
              Instant quotes. Zero commission.
            </p>

            {}
            <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
              <Link
                to="/insurance/health"
                className="gradient-primary text-white font-bold py-5 px-8 rounded-2xl text-lg shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all flex items-center justify-center space-x-3 group"
              >
                <span>Health Insurance</span>
              </Link>
              
              <Link
                to="/insurance/car"
                className="bg-white text-[#2563eb] font-bold py-5 px-8 rounded-2xl text-lg shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all border-2 border-[#2563eb] flex items-center justify-center space-x-3 group"
              >
                <span>Car Insurance</span>
              </Link>
            </div>
          </div>

          {}
          <div className="relative flex justify-center w-full">
            <HeroRight />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;