package com.andazclinic.doctorsearch.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.andazclinic.doctorsearch.model.Doctor;
import com.andazclinic.doctorsearch.service.DoctorService;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @GetMapping
    public List<Doctor> getAllDoctors() {
        return doctorService.getAllDoctors();
    }

    @PostMapping
    public Doctor addDoctor(@RequestBody Doctor doctor) {
        return doctorService.saveDoctor(doctor);
    }

    @GetMapping("/specialty/{specialty}")
    public List<Doctor> getBySpecialty(@PathVariable String specialty) {
        return doctorService.getDoctorsBySpecialty(specialty);
    }

    @GetMapping("/location/{location}")
    public List<Doctor> getByLocation(@PathVariable String location) {
        return doctorService.getDoctorsByLocation(location);
    }

    @GetMapping("/experience/{years}")
    public List<Doctor> getByExperience(@PathVariable int years) {
        return doctorService.getDoctorsByExperience(years);
    }
    @GetMapping("/{id}")
    public Doctor getDoctorById(@PathVariable("id") Long id) {
        return doctorService.getDoctorById(id);
    }
    

    @PutMapping("/{id}")
    public Doctor updateDoctor(@PathVariable Long id, @RequestBody Doctor updatedDoctor) {
        return doctorService.updateDoctor(id, updatedDoctor);
    }
}