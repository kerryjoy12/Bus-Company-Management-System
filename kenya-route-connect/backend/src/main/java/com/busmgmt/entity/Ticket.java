package com.busmgmt.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ticket")
public class Ticket {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "schedule_id")
    private Schedule schedule;

    private String passengerName;
    private int seatNumber;
    private LocalDateTime bookingTime;

    public Ticket() {}
    public Ticket(Schedule schedule, String passengerName, int seatNumber) {
        this.schedule = schedule;
        this.passengerName = passengerName;
        this.seatNumber = seatNumber;
        this.bookingTime = LocalDateTime.now();
    }

    public Long getId(){ return id; }
    public Schedule getSchedule(){ return schedule; }
    public String getPassengerName(){ return passengerName; }
    public int getSeatNumber(){ return seatNumber; }
    public LocalDateTime getBookingTime(){ return bookingTime; }
}
