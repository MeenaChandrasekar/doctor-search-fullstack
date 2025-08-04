import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    router.push(`/doctors?location=${location}&category=${category}`);
  };

  return (
    <div>
      <h1>Find Doctors</h1>
      <input placeholder="Location" onChange={e => setLocation(e.target.value)} />
      <input placeholder="Specialty" onChange={e => setCategory(e.target.value)} />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}
