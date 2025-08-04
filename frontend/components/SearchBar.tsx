'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SearchBar = () => {
  const [specialty, setSpecialty] = useState('');
  const [location, setLocation] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    const query = new URLSearchParams();
    if (specialty) query.append('specialty', specialty);
    if (location) query.append('location', location);

    router.push(`/doctors?${query.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <input
        type="text"
        placeholder="Specialty"
        value={specialty}
        onChange={(e) => setSpecialty(e.target.value)}
        className="border p-2 rounded w-full sm:w-1/2"
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-2 rounded w-full sm:w-1/2"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
