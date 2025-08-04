// components/ui/DoctorCard.tsx
import React from 'react';

type DoctorProps = {
  name: string;
  specialty: string;
  location: string;
  experience: number;
  rating: number;
  fees: number;
};

export default function DoctorCard({
  name,
  specialty,
  location,
  experience,
  rating,
  fees,
}: DoctorProps) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-md transition bg-white">
      <h3 className="text-blue-700 text-lg font-bold">{name}</h3>
      <p className="text-sm text-gray-600">{specialty} | {location}</p>
      <p className="text-sm">Experience: {experience} yrs</p>
      <p className="text-sm">Rating: ⭐ {rating}</p>
      <p className="text-sm font-semibold">Fees: ₹{fees}</p>
      <button className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
        Book Appointment
      </button>
    </div>
  );
}
