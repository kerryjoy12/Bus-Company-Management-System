import { useState } from 'react';
import { X, User, Hash, Bus, MapPin, Clock, Banknote, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Schedule, Ticket, formatPrice, formatTime, generateTicketId, getTodayDate } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface BookingModalProps {
  schedule: Schedule;
  onClose: () => void;
  onBookingComplete: (ticket: Ticket) => void;
}

const BookingModal = ({ schedule, onClose, onBookingComplete }: BookingModalProps) => {
  const [passengerName, setPassengerName] = useState('');
  const [seatNumber, setSeatNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!passengerName.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter passenger name',
        variant: 'destructive'
      });
      return;
    }

    const seat = parseInt(seatNumber);
    if (!seat || seat < 1 || seat > schedule.totalSeats) {
      toast({
        title: 'Error',
        description: `Please enter a valid seat number (1-${schedule.totalSeats})`,
        variant: 'destructive'
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const ticket: Ticket = {
      id: generateTicketId(),
      passengerName: passengerName.trim(),
      scheduleId: schedule.id,
      seatNumber: seat,
      bookingTime: new Date().toISOString(),
      status: 'CONFIRMED',
      schedule
    };

    setIsLoading(false);
    onBookingComplete(ticket);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-2xl shadow-medium w-full max-w-lg animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="gradient-hero px-6 py-4 text-primary-foreground flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bus className="w-6 h-6" />
            <div>
              <h2 className="font-heading font-bold text-lg">Book Your Ticket</h2>
              <p className="text-sm text-primary-foreground/80">{schedule.busCompany}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-primary-foreground/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Route Summary */}
        <div className="bg-muted/50 px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-semibold">{schedule.from}</span>
              <span className="text-muted-foreground">→</span>
              <span className="font-semibold">{schedule.to}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{formatTime(schedule.departureTime)}</span>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm text-muted-foreground">{getTodayDate()}</span>
            <span className="font-heading font-bold text-primary text-lg">{formatPrice(schedule.price)}</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              Passenger Name
            </label>
            <Input
              placeholder="Enter full name as on ID"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Hash className="w-4 h-4 text-muted-foreground" />
              Seat Number (1-{schedule.totalSeats})
            </label>
            <Input
              type="number"
              placeholder="Choose your seat"
              min={1}
              max={schedule.totalSeats}
              value={seatNumber}
              onChange={(e) => setSeatNumber(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">
              {schedule.availableSeats} seats available
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Banknote className="w-5 h-5" />
                  Confirm Booking
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
