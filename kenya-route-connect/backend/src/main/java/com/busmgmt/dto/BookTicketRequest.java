package com.busmgmt.dto;

public class BookTicketRequest {
    private Long scheduleId;
    private String passengerName;

    public Long getScheduleId(){ return scheduleId; }
    public void setScheduleId(Long scheduleId){ this.scheduleId = scheduleId; }
    public String getPassengerName(){ return passengerName; }
    public void setPassengerName(String passengerName){ this.passengerName = passengerName; }
}
