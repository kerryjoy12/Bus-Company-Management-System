package com.busmgmt.entity;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "route")
public class Route {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String origin;
    private String destination;

    public Route() {}
    public Route(String origin, String destination) {
        this.origin = origin;
        this.destination = destination;
    }

    public Long getId() { return id; }
    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    @Override
    public boolean equals(Object o){ if(this==o) return true; if(!(o instanceof Route)) return false; Route r=(Route)o; return Objects.equals(id,r.id); }
    @Override
    public int hashCode(){ return Objects.hash(id); }
}
