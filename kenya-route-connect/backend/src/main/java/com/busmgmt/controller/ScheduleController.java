package com.busmgmt.controller;

import com.busmgmt.entity.Schedule;
import com.busmgmt.repository.ScheduleRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schedules")
public class ScheduleController {
    private final ScheduleRepository scheduleRepository;

    public ScheduleController(ScheduleRepository scheduleRepository){
        this.scheduleRepository = scheduleRepository;
    }

    @GetMapping
    public List<Schedule> allSchedules(){ return scheduleRepository.findAll(); }

    @GetMapping("/{id}")
    public Schedule getSchedule(@PathVariable Long id){
        return scheduleRepository.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
    }

    @GetMapping("/{id}/availability")
    public int availableSeats(@PathVariable Long id){
        Schedule s = scheduleRepository.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        return s.getCapacity() - s.getBookedSeats();
    }
}
