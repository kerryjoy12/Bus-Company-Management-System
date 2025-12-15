import { Bus, MapPin, Ticket } from 'lucide-react';

const Header = () => {
  return (
    <header className="gradient-hero text-primary-foreground shadow-medium">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary-foreground/20 p-2 rounded-xl backdrop-blur-sm">
              <Bus className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold tracking-tight">
                Safari Express
              </h1>
              <p className="text-primary-foreground/80 text-sm font-body">
                Kenyan Bus Travel Made Easy
              </p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#schedules" className="flex items-center gap-2 hover:text-primary-foreground/80 transition-colors font-medium">
              <MapPin className="w-4 h-4" />
              Routes
            </a>
            <a href="#booking" className="flex items-center gap-2 hover:text-primary-foreground/80 transition-colors font-medium">
              <Ticket className="w-4 h-4" />
              Book Now
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
