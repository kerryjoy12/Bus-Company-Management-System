package com.busmgmt.controller;

import com.busmgmt.dto.BookTicketRequest;
import com.busmgmt.entity.Ticket;
import com.busmgmt.repository.TicketRepository;
import com.busmgmt.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {
    private final BookingService bookingService;
    private final TicketRepository ticketRepository;

    public TicketController(BookingService bookingService, TicketRepository ticketRepository){
        this.bookingService = bookingService;
        this.ticketRepository = ticketRepository;
    }

    @PostMapping("/book")
    public ResponseEntity<?> book(@RequestBody BookTicketRequest req){
        if (req.getPassengerName() == null || req.getPassengerName().isBlank()) {
            return ResponseEntity.badRequest().body("Passenger name required");
        }
        return bookingService.bookSeat(req.getScheduleId(), req.getPassengerName())
                .<ResponseEntity<?>>map(t -> ResponseEntity.ok(t))
                .orElseGet(() -> ResponseEntity.status(409).body("No seats available or schedule not found"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getTicket(@PathVariable Long id){
        return ticketRepository.findById(id)
                .map(t -> ResponseEntity.ok(t))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
