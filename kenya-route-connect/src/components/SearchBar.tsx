import { useState } from 'react';
import { MapPin, Search, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { locations } from '@/data/mockData';

interface SearchBarProps {
  onSearch: (from: string, to: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [from, setFrom] = useState('Kisii');
  const [to, setTo] = useState('');

  const handleSearch = () => {
    onSearch(from, to);
  };

  return (
    <div className="bg-card rounded-2xl shadow-medium p-6 md:p-8 animate-slide-up">
      <h2 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
        <Search className="w-5 h-5 text-primary" />
        Find Your Route
      </h2>
      
      <div className="grid md:grid-cols-[1fr,auto,1fr,auto] gap-4 items-end">
        {/* From */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            From
          </label>
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-full h-11 rounded-lg border-2 border-input bg-card px-4 py-2 text-base font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 shadow-soft"
          >
            <option value="">Select departure</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex items-center justify-center pb-1">
          <div className="gradient-hero p-2 rounded-full">
            <ArrowRight className="w-5 h-5 text-primary-foreground" />
          </div>
        </div>

        {/* To */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            To
          </label>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full h-11 rounded-lg border-2 border-input bg-card px-4 py-2 text-base font-body focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 shadow-soft"
          >
            <option value="">Select destination</option>
            {locations.filter(loc => loc !== from).map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <Button 
          onClick={handleSearch}
          size="lg"
          className="w-full md:w-auto"
        >
          <Search className="w-5 h-5" />
          Search
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;
