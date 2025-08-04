package com.andazclinic.doctorsearch.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.andazclinic.doctorsearch.model.Doctor;
import com.andazclinic.doctorsearch.repository.DoctorRepository;

import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor saveDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public List<Doctor> getDoctorsBySpecialty(String specialty) {
        return doctorRepository.findBySpecialty(specialty);
    }

    public List<Doctor> getDoctorsByLocation(String location) {
        return doctorRepository.findByLocation(location);
    }

    public List<Doctor> getDoctorsByExperience(int experience) {
        return doctorRepository.findByExperienceGreaterThanEqual(experience);
    }
    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
}
   
    public Doctor updateDoctor(Long id, Doctor updatedDoctor) {
        Optional<Doctor> optionalDoctor = doctorRepository.findById(id);
        if (optionalDoctor.isPresent()) {
            Doctor doctor = optionalDoctor.get();
            doctor.setName(updatedDoctor.getName());
            doctor.setSpecialty(updatedDoctor.getSpecialty());
            doctor.setLocation(updatedDoctor.getLocation());
            doctor.setExperience(updatedDoctor.getExperience());
            return doctorRepository.save(doctor);
        } else {
            throw new RuntimeException("Doctor not found with id: " + id);
}
    }
}