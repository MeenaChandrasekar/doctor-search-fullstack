// services/api.ts
import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

// Define types
export interface Doctor {
  id?: number;
  name: string;
  specialty: string;
  location: string;
  experience: number;
  gender?: string;
  rating?: number;
  fee?: number;
}

export const fetchDoctors = async (): Promise<Doctor[]> => {
  const res = await axios.get(`${BASE_URL}/doctors`);
  return res.data;
};

export const searchDoctors = async (filters: Record<string, string | number>): Promise<Doctor[]> => {
  const params = new URLSearchParams(filters as Record<string, string>).toString();
  const res = await axios.get(`${BASE_URL}/doctors/search?${params}`);
  return res.data;
};

export const addDoctor = async (doctor: Doctor): Promise<Doctor> => {
  const res = await axios.post(`${BASE_URL}/doctors`, doctor);
  return res.data;
};
