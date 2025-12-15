export interface Schedule {
  id: string;
  route: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  busNumber: string;
  busCompany: string;
  availableSeats: number;
  totalSeats: number;
}

export interface Ticket {
  id: string;
  passengerName: string;
  scheduleId: string;
  seatNumber: number;
  bookingTime: string;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
  schedule: Schedule;
}

export const locations = [
  'Kisii',
  'Nairobi',
  'Mombasa',
  'Nakuru',
  'Eldoret',
  'Kisumu',
  'Nyamira',
  'Migori',
  'Homa Bay',
  'Kericho',
  'Narok',
  'Bomet'
];

export const busCompanies = [
  'Modern Coast',
  'Easy Coach',
  'Transline Classic',
  'Guardian Angel',
  'Super Metro',
  'Climax Coaches'
];

export const schedules: Schedule[] = [
  {
    id: 'SCH001',
    route: 'Kisii - Nairobi',
    from: 'Kisii',
    to: 'Nairobi',
    departureTime: '06:00',
    arrivalTime: '12:00',
    price: 1200,
    busNumber: 'KCA 123A',
    busCompany: 'Modern Coast',
    availableSeats: 35,
    totalSeats: 45
  },
  {
    id: 'SCH002',
    route: 'Kisii - Nairobi',
    from: 'Kisii',
    to: 'Nairobi',
    departureTime: '08:30',
    arrivalTime: '14:30',
    price: 1000,
    busNumber: 'KCB 456B',
    busCompany: 'Easy Coach',
    availableSeats: 20,
    totalSeats: 45
  },
  {
    id: 'SCH003',
    route: 'Kisii - Mombasa',
    from: 'Kisii',
    to: 'Mombasa',
    departureTime: '18:00',
    arrivalTime: '06:00',
    price: 2500,
    busNumber: 'KCC 789C',
    busCompany: 'Modern Coast',
    availableSeats: 28,
    totalSeats: 45
  },
  {
    id: 'SCH004',
    route: 'Kisii - Kisumu',
    from: 'Kisii',
    to: 'Kisumu',
    departureTime: '07:00',
    arrivalTime: '09:00',
    price: 400,
    busNumber: 'KCD 012D',
    busCompany: 'Super Metro',
    availableSeats: 15,
    totalSeats: 33
  },
  {
    id: 'SCH005',
    route: 'Kisii - Nakuru',
    from: 'Kisii',
    to: 'Nakuru',
    departureTime: '09:00',
    arrivalTime: '14:00',
    price: 800,
    busNumber: 'KCE 345E',
    busCompany: 'Transline Classic',
    availableSeats: 40,
    totalSeats: 45
  },
  {
    id: 'SCH006',
    route: 'Nairobi - Kisii',
    from: 'Nairobi',
    to: 'Kisii',
    departureTime: '07:00',
    arrivalTime: '13:00',
    price: 1200,
    busNumber: 'KCF 678F',
    busCompany: 'Modern Coast',
    availableSeats: 30,
    totalSeats: 45
  },
  {
    id: 'SCH007',
    route: 'Kisii - Eldoret',
    from: 'Kisii',
    to: 'Eldoret',
    departureTime: '06:30',
    arrivalTime: '12:30',
    price: 1100,
    busNumber: 'KCG 901G',
    busCompany: 'Guardian Angel',
    availableSeats: 22,
    totalSeats: 45
  },
  {
    id: 'SCH008',
    route: 'Kisii - Nyamira',
    from: 'Kisii',
    to: 'Nyamira',
    departureTime: '08:00',
    arrivalTime: '09:00',
    price: 200,
    busNumber: 'KCH 234H',
    busCompany: 'Super Metro',
    availableSeats: 8,
    totalSeats: 14
  },
  {
    id: 'SCH009',
    route: 'Kisii - Migori',
    from: 'Kisii',
    to: 'Migori',
    departureTime: '10:00',
    arrivalTime: '12:00',
    price: 350,
    busNumber: 'KCI 567I',
    busCompany: 'Climax Coaches',
    availableSeats: 18,
    totalSeats: 33
  },
  {
    id: 'SCH010',
    route: 'Kisii - Kericho',
    from: 'Kisii',
    to: 'Kericho',
    departureTime: '11:00',
    arrivalTime: '13:30',
    price: 500,
    busNumber: 'KCJ 890J',
    busCompany: 'Easy Coach',
    availableSeats: 25,
    totalSeats: 45
  }
];

// Generate a ticket ID
export const generateTicketId = (): string => {
  const prefix = 'TKT';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

// Format price in KSH
export const formatPrice = (price: number): string => {
  return `KSH ${price.toLocaleString()}`;
};

// Format time for display
export const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

// Get today's date formatted
export const getTodayDate = (): string => {
  return new Date().toLocaleDateString('en-KE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
