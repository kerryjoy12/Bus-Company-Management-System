import { useRef } from 'react';
import { Printer, X, CheckCircle, Bus, MapPin, Clock, User, Hash, Calendar, Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Ticket, formatPrice, formatTime, getTodayDate } from '@/data/mockData';

interface TicketViewProps {
  ticket: Ticket;
  onClose: () => void;
}

const TicketView = ({ ticket, onClose }: TicketViewProps) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-2xl shadow-medium w-full max-w-md animate-slide-up overflow-hidden no-print">
        {/* Success Header */}
        <div className="gradient-success px-6 py-5 text-secondary-foreground text-center">
          <CheckCircle className="w-12 h-12 mx-auto mb-2" />
          <h2 className="font-heading font-bold text-xl">Booking Confirmed!</h2>
          <p className="text-sm text-secondary-foreground/80">Your ticket has been booked successfully</p>
        </div>

        {/* Ticket */}
        <div ref={ticketRef} className="p-6" id="printable-ticket">
          <div className="border-2 border-dashed border-border rounded-xl p-5 bg-background">
            {/* Ticket Header */}
            <div className="text-center border-b border-border pb-4 mb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Bus className="w-6 h-6 text-primary" />
                <span className="font-heading font-bold text-lg text-foreground">Safari Express</span>
              </div>
              <p className="text-xs text-muted-foreground">Your Journey, Our Priority</p>
            </div>

            {/* Ticket ID */}
            <div className="bg-muted rounded-lg p-3 mb-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Ticket ID</p>
              <p className="font-heading font-bold text-primary text-lg tracking-wider">{ticket.id}</p>
            </div>

            {/* Route */}
            <div className="flex items-center justify-between mb-4 py-3 border-b border-border">
              <div className="text-center flex-1">
                <div className="flex items-center justify-center gap-1 text-muted-foreground text-xs mb-1">
                  <MapPin className="w-3 h-3" />
                  From
                </div>
                <p className="font-heading font-bold text-foreground">{ticket.schedule.from}</p>
                <p className="text-primary font-semibold text-sm">{formatTime(ticket.schedule.departureTime)}</p>
              </div>
              
              <div className="px-4">
                <div className="gradient-hero w-8 h-8 rounded-full flex items-center justify-center">
                  <Bus className="w-4 h-4 text-primary-foreground" />
                </div>
              </div>
              
              <div className="text-center flex-1">
                <div className="flex items-center justify-center gap-1 text-muted-foreground text-xs mb-1">
                  <MapPin className="w-3 h-3" />
                  To
                </div>
                <p className="font-heading font-bold text-foreground">{ticket.schedule.to}</p>
                <p className="text-secondary font-semibold text-sm">{formatTime(ticket.schedule.arrivalTime)}</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Passenger</p>
                  <p className="font-semibold text-foreground">{ticket.passengerName}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Seat</p>
                  <p className="font-semibold text-foreground">Seat {ticket.seatNumber}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">{new Date().toLocaleDateString('en-KE')}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Bus</p>
                  <p className="font-semibold text-foreground">{ticket.schedule.busNumber}</p>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="gradient-hero rounded-lg p-4 text-center text-primary-foreground">
              <p className="text-sm text-primary-foreground/80">Total Fare</p>
              <p className="font-heading font-bold text-2xl">{formatPrice(ticket.schedule.price)}</p>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t border-dashed border-border text-center">
              <p className="text-xs text-muted-foreground">
                Please arrive at the station 30 minutes before departure
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {ticket.schedule.busCompany} • {getTodayDate()}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3 no-print">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="flex-1"
          >
            <X className="w-5 h-5" />
            Close
          </Button>
          <Button 
            onClick={handlePrint}
            className="flex-1"
          >
            <Printer className="w-5 h-5" />
            Print Ticket
          </Button>
        </div>
      </div>

      {/* Print-only version */}
      <div className="hidden print-only fixed inset-0 bg-background p-8">
        <div className="max-w-md mx-auto">
          <div className="border-2 border-foreground rounded-xl p-6">
            <div className="text-center border-b-2 border-foreground pb-4 mb-4">
              <h1 className="font-heading font-bold text-2xl">Safari Express</h1>
              <p className="text-sm">Bus Ticket</p>
            </div>
            
            <div className="text-center mb-4">
              <p className="text-sm">Ticket ID</p>
              <p className="font-heading font-bold text-xl">{ticket.id}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm font-bold">From:</p>
                <p>{ticket.schedule.from}</p>
                <p>{formatTime(ticket.schedule.departureTime)}</p>
              </div>
              <div>
                <p className="text-sm font-bold">To:</p>
                <p>{ticket.schedule.to}</p>
                <p>{formatTime(ticket.schedule.arrivalTime)}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm font-bold">Passenger:</p>
                <p>{ticket.passengerName}</p>
              </div>
              <div>
                <p className="text-sm font-bold">Seat:</p>
                <p>{ticket.seatNumber}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm font-bold">Date:</p>
                <p>{new Date().toLocaleDateString('en-KE')}</p>
              </div>
              <div>
                <p className="text-sm font-bold">Bus:</p>
                <p>{ticket.schedule.busNumber}</p>
              </div>
            </div>
            
            <div className="text-center border-t-2 border-foreground pt-4">
              <p className="font-bold text-xl">{formatPrice(ticket.schedule.price)}</p>
              <p className="text-sm mt-2">{ticket.schedule.busCompany}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketView;
