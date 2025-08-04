'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  location: string;
  experience: number;
  gender?: string;
  rating?: number;
  fees?: number;
}

export default function DoctorsPage() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [gender, setGender] = useState('');
  const [minExperience, setMinExperience] = useState(0);

  useEffect(() => {
    if (!searchParams) return;

    const loc = searchParams.get('location') ?? '';
    const cat = searchParams.get('category') ?? '';

    setLocation(loc);
    setCategory(cat);

    const demoDoctors: Doctor[] = [
      {
        id: 1,
        name: 'Dr. Meena ChandraSekar',
        specialty: 'Neurology',
        location: 'Chennai',
        experience: 20,
        rating: 97,
        fees: 800,
        gender: 'Female',
      },
      {
        id: 2,
        name: 'Dr. Meenakshi',
        specialty: 'Dental',
        location: 'Chennai',
        experience: 7,
        rating: 94,
        fees: 800,
        gender: 'Female',
      },
    ];

    setDoctors(demoDoctors);
    setLoading(false);
  }, [searchParams]);

  const filteredDoctors = doctors.filter((doc) => {
    return (
      (!gender || doc.gender?.toLowerCase() === gender.toLowerCase()) &&
      doc.experience >= minExperience &&
      (!location || doc.location.toLowerCase().includes(location.toLowerCase())) &&
      (!category || doc.specialty.toLowerCase().includes(category.toLowerCase()))
    );
  });

  return (
    <div className="p-4 md:p-6 font-sans bg-gray-50 min-h-screen">
      <div className="text-center text-2xl font-bold text-blue-900 mb-6">
        Find Doctor | Video Consult | Surgeries
      </div>
      <div className="mx-2 border-y-2 border-blue-800 bg-blue-900 text-white rounded-md px-4 py-3 flex flex-wrap md:flex-nowrap gap-3 items-center">
        <input
          type="text"
          placeholder="Enter Location"
          className="flex-1 min-w-[150px] bg-blue-800 text-white placeholder-white border border-blue-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category of Disease"
          className="flex-1 min-w-[150px] bg-blue-800 text-white placeholder-white border border-blue-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <select
          className="flex-1 min-w-[150px] bg-blue-800 text-white border border-blue-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          type="number"
          min="0"
          placeholder="Min. Experience"
          className="flex-1 min-w-[150px] bg-blue-800 text-white placeholder-white border border-blue-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          value={minExperience}
          onChange={(e) => setMinExperience(Number(e.target.value))}
        />
      </div>

      {loading ? (
        <p className="text-center text-gray-500 mt-6">Loading doctors...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition p-6"
              >
                <h3 className="text-blue-900 text-xl font-semibold mb-1">{doc.name}</h3>
                <p className="text-gray-600 text-sm mb-1">
                  {doc.specialty} | {doc.location}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  {doc.experience} years experience
                </p>
                <p className="text-gray-600 text-sm mb-2">
                  ₹{doc.fees} Consultation Fees
                </p>
                <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  👍 {doc.rating}%
                </div>
                <div className="mt-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition">
                    Book Clinic Visit
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No doctors match your criteria.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
