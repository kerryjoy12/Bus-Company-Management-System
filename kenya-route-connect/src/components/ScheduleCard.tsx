import { Clock, MapPin, Bus, Users, Banknote } from 'lucide-react';
import { Button } from './ui/button';
import { Schedule, formatPrice, formatTime } from '@/data/mockData';

interface ScheduleCardProps {
  schedule: Schedule;
  onBook: (schedule: Schedule) => void;
  index: number;
}

const ScheduleCard = ({ schedule, onBook, index }: ScheduleCardProps) => {
  const availabilityPercent = (schedule.availableSeats / schedule.totalSeats) * 100;
  const isLowAvailability = availabilityPercent < 30;

  return (
    <div 
      className="bg-card rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden animate-slide-up border border-border"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Header */}
      <div className="gradient-hero px-6 py-4 text-primary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bus className="w-6 h-6" />
            <div>
              <p className="font-heading font-bold">{schedule.busCompany}</p>
              <p className="text-sm text-primary-foreground/80">{schedule.busNumber}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-heading font-bold">{formatPrice(schedule.price)}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Route */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <MapPin className="w-4 h-4" />
              From
            </div>
            <p className="font-heading font-bold text-lg text-foreground">{schedule.from}</p>
            <p className="text-primary font-semibold">{formatTime(schedule.departureTime)}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-0.5 bg-border relative">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 gradient-hero w-5 h-5 rounded-full flex items-center justify-center">
                <Bus className="w-3 h-3 text-primary-foreground" />
              </div>
            </div>
          </div>

          <div className="flex-1 text-right">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1 justify-end">
              <MapPin className="w-4 h-4" />
              To
            </div>
            <p className="font-heading font-bold text-lg text-foreground">{schedule.to}</p>
            <p className="text-secondary font-semibold">{formatTime(schedule.arrivalTime)}</p>
          </div>
        </div>

        {/* Details */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Travel Time</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span className={isLowAvailability ? 'text-destructive font-semibold' : ''}>
              {schedule.availableSeats} seats left
            </span>
          </div>
        </div>

        {/* Availability Bar */}
        <div className="mb-6">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${isLowAvailability ? 'bg-destructive' : 'gradient-success'}`}
              style={{ width: `${availabilityPercent}%` }}
            />
          </div>
        </div>

        {/* Book Button */}
        <Button 
          onClick={() => onBook(schedule)}
          className="w-full"
          size="lg"
          disabled={schedule.availableSeats === 0}
        >
          <Banknote className="w-5 h-5" />
          {schedule.availableSeats === 0 ? 'Sold Out' : 'Book Ticket'}
        </Button>
      </div>
    </div>
  );
};

export default ScheduleCard;
