package com.busmgmt.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "schedule")
public class Schedule {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "route_id")
    private Route route;

    private LocalDateTime departureTime;
    private int capacity;
    private int bookedSeats;

    public Schedule() {}
    public Schedule(Route route, LocalDateTime departureTime, int capacity){
        this.route = route; this.departureTime = departureTime; this.capacity = capacity; this.bookedSeats = 0;
    }

    public Long getId(){ return id; }
    public Route getRoute(){ return route; }
    public void setRoute(Route r){ this.route = r; }
    public LocalDateTime getDepartureTime(){ return departureTime; }
    public void setDepartureTime(LocalDateTime t){ this.departureTime = t; }
    public int getCapacity(){ return capacity; }
    public void setCapacity(int c){ this.capacity = c; }
    public int getBookedSeats(){ return bookedSeats; }
    public void setBookedSeats(int bookedSeats){ this.bookedSeats = bookedSeats; }

    public boolean hasAvailableSeats(){ return bookedSeats < capacity; }

    public synchronized int assignNextSeat(){
        if (!hasAvailableSeats()) return -1;
        bookedSeats++;
        return bookedSeats;
    }

    @Override
    public boolean equals(Object o){ if(this==o) return true; if(!(o instanceof Schedule)) return false; Schedule s=(Schedule)o; return Objects.equals(id,s.id); }
    @Override
    public int hashCode(){ return Objects.hash(id); }
}
