import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InsuranceCard from '../components/InsuranceCard';
import { insurancePlans } from '../data/mockdata';

const InsuranceListing = () => {
  const { type } = useParams();
  const titleMap = {
    health: 'Health Insurance',
    car: 'Car Insurance', 
    life: 'Life Insurance'
  };

  return (
    <>
      <Navbar />
      <section className="py-24 bg-gradient-to-b from-white/70 to-gray-50/70 min-h-screen">
        <div className="container">
          <div className="text-center mb-20">
            <h1 className="text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-[#2563eb] to-[#1e40af] bg-clip-text">
              {titleMap[type] || 'Insurance Plans'}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive coverage tailored for your needs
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

export default InsuranceListing;