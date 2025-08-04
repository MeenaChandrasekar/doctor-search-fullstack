'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaSearch, FaUserMd, FaPills, FaFileMedical, FaFlask, FaBookMedical, FaHospitalUser } from 'react-icons/fa';

const RegisterPage = () => {
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = () => {
    console.log('Search clicked with:', location, category);
    
  };

  return (
    <div className="min-h-screen bg-[#2D3D8B] text-white font-sans">
      {/* Header */}
      <header className="bg-[#2D3D8B] text-white border-b border-blue-400 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-2xl font-bold">Practo</div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <Link href="#">Find Doctors</Link>
            <Link href="#">Video Consult</Link>
            <Link href="#">Surgeries</Link>
          </nav>
        <div className="flex items-center space-x-4 text-sm">
  <Link href="#" className="text-[#0a2540] hover:underline">For Corporates</Link>
  <Link href="#" className="text-[#0a2540] hover:underline">For Providers</Link>
  <Link href="#" className="text-[#0a2540] hover:underline">Security & Help</Link>
  <Link href="#" className="text-[#0a2540] hover:underline">Login</Link>
  <Link href="#" className="text-[#0a2540] hover:underline">Sign Up</Link>
</div>


        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center px-4">
        <h1 className="text-4xl font-bold mb-3">Your home for health</h1>
        <p className="text-lg mb-6">Find and book doctors, order medicine, consult online & more</p>

        <div className="flex flex-wrap justify-center max-w-4xl mx-auto bg-white text-black rounded-md overflow-hidden shadow-md">
          <input
            type="text"
            placeholder="Bangalore"
            className="p-3 w-full sm:w-1/3 outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <input
            type="text"
            placeholder="Search doctors, clinics, hospitals, etc."
            className="p-3 w-full sm:w-2/3 outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3"
          >
            <FaSearch />
          </button>
        </div>
      </section>

      {/* Bottom Services Section */}
      <section className="bg-[#232F6D] py-8 text-sm text-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
          <ServiceCard icon={<FaUserMd />} label="Consult with a doctor" />
          <ServiceCard icon={<FaPills />} label="Order Medicines" />
          <ServiceCard icon={<FaFileMedical />} label="View medical records" />
          <ServiceCard icon={<FaFlask />} label="Book test" />
          <ServiceCard icon={<FaBookMedical />} label="Read articles" />
          <ServiceCard icon={<FaHospitalUser />} label="For healthcare providers" />
        </div>
      </section>
    </div>
  );
};

// Service card component
const ServiceCard = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex flex-col items-center space-y-2 bg-[#2D3D8B] rounded-md py-4 px-2 shadow-sm">
    <div className="text-xl">{icon}</div>
    <div className="text-xs">{label}</div>
  </div>
);

export default RegisterPage;
