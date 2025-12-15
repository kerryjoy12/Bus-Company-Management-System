import { useState, useMemo } from 'react';
import { Bus, MapPin, Clock, Shield, Headphones } from 'lucide-react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import ScheduleCard from '@/components/ScheduleCard';
import BookingModal from '@/components/BookingModal';
import TicketView from '@/components/TicketView';
import { schedules, Schedule, Ticket } from '@/data/mockData';

const Index = () => {
  const [fromFilter, setFromFilter] = useState('');
  const [toFilter, setToFilter] = useState('');
  const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);
  const [bookedTicket, setBookedTicket] = useState<Ticket | null>(null);

  const filteredSchedules = useMemo(() => {
    return schedules.filter(schedule => {
      const matchesFrom = !fromFilter || schedule.from.toLowerCase().includes(fromFilter.toLowerCase());
      const matchesTo = !toFilter || schedule.to.toLowerCase().includes(toFilter.toLowerCase());
      return matchesFrom && matchesTo;
    });
  }, [fromFilter, toFilter]);

  const handleSearch = (from: string, to: string) => {
    setFromFilter(from);
    setToFilter(to);
  };

  const handleBookingComplete = (ticket: Ticket) => {
    setSelectedSchedule(null);
    setBookedTicket(ticket);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-muted to-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Bus className="w-4 h-4" />
              Trusted by 50,000+ Travelers
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Travel Across Kenya with{' '}
              <span className="text-primary">Comfort & Safety</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Book bus tickets from Kisii to all major destinations. Fast, reliable, and affordable.
            </p>
          </div>

          {/* Search Bar */}
          <div id="booking" className="max-w-4xl mx-auto">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 border-b border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="gradient-hero p-2.5 rounded-xl">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">12+ Routes</p>
                <p className="text-sm text-muted-foreground">Across Kenya</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="gradient-success p-2.5 rounded-xl">
                <Bus className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">Modern Fleet</p>
                <p className="text-sm text-muted-foreground">Comfortable Buses</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="gradient-hero p-2.5 rounded-xl">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">Safe Travel</p>
                <p className="text-sm text-muted-foreground">Verified Drivers</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="gradient-success p-2.5 rounded-xl">
                <Headphones className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-heading font-semibold text-foreground">24/7 Support</p>
                <p className="text-sm text-muted-foreground">Always Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedules Section */}
      <section id="schedules" className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground">
                {fromFilter || toFilter ? 'Search Results' : 'Available Routes'}
              </h2>
              <p className="text-muted-foreground mt-1">
                {filteredSchedules.length} {filteredSchedules.length === 1 ? 'route' : 'routes'} found
                {fromFilter && ` from ${fromFilter}`}
                {toFilter && ` to ${toFilter}`}
              </p>
            </div>
            {(fromFilter || toFilter) && (
              <button 
                onClick={() => { setFromFilter(''); setToFilter(''); }}
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredSchedules.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchedules.map((schedule, index) => (
                <ScheduleCard 
                  key={schedule.id}
                  schedule={schedule}
                  onBook={setSelectedSchedule}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="gradient-hero w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bus className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-2">No Routes Found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or browse all available routes.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Bus className="w-6 h-6" />
            <span className="font-heading font-bold text-xl">Safari Express</span>
          </div>
          <p className="text-background/70 text-sm">
            © 2024 Safari Express. Connecting Kenya, One Journey at a Time.
          </p>
          <p className="text-background/50 text-xs mt-2">
            Headquarters: Kisii Town, Kenya | Tel: +254 700 000 000
          </p>
        </div>
      </footer>

      {/* Modals */}
      {selectedSchedule && (
        <BookingModal
          schedule={selectedSchedule}
          onClose={() => setSelectedSchedule(null)}
          onBookingComplete={handleBookingComplete}
        />
      )}

      {bookedTicket && (
        <TicketView
          ticket={bookedTicket}
          onClose={() => setBookedTicket(null)}
        />
      )}
    </div>
  );
};

export default Index;
