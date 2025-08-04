package com.andazclinic.doctorsearch.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.andazclinic.doctorsearch.model.Doctor;

import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    List<Doctor> findBySpecialty(String specialty);
    List<Doctor> findByLocation(String location);
    List<Doctor> findByExperienceGreaterThanEqual(int experience);

}
