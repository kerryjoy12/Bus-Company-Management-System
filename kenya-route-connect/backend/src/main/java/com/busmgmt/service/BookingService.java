package com.busmgmt.service;

import com.busmgmt.entity.Schedule;
import com.busmgmt.entity.Ticket;
import com.busmgmt.repository.ScheduleRepository;
import com.busmgmt.repository.TicketRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class BookingService {
    private final ScheduleRepository scheduleRepo;
    private final TicketRepository ticketRepo;

    public BookingService(ScheduleRepository scheduleRepo, TicketRepository ticketRepo){
        this.scheduleRepo = scheduleRepo; this.ticketRepo = ticketRepo;
    }

    @Transactional
    public synchronized Optional<Ticket> bookSeat(Long scheduleId, String passengerName){
        Optional<Schedule> opt = scheduleRepo.findById(scheduleId);
        if (opt.isEmpty()) return Optional.empty();

        Schedule schedule = opt.get();
        if (!schedule.hasAvailableSeats()) return Optional.empty();

        int seat = schedule.assignNextSeat();
        scheduleRepo.save(schedule);
        Ticket t = new Ticket(schedule, passengerName, seat);
        t = ticketRepo.save(t);
        return Optional.of(t);
    }
}
