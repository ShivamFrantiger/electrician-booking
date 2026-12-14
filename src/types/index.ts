export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  image: string;
  problems: string[];
  hours: number;
  popular?: boolean;
};

export type Electrician = {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviews: number;
  experience: number;
  distance: number;
  jobs: number;
  rate: number;
  about: string;
  skills: string[];
  /** Day of week off, 0 = Sunday. */
  dayOff: number;
};

export type Address = { id: string; label: string; area: string; line: string };

export type Draft = {
  serviceId?: string;
  problem?: string;
  electricianId?: string;
  date?: string;
  time?: string;
};

export type Booking = {
  id: string;
  serviceId: string;
  problem: string;
  electricianId: string;
  address: Address;
  date: string;
  time: string;
  total: number;
  cancelled?: boolean;
};

export type AppState = {
  user: { mobile: string; name: string } | null;
  pendingMobile: string;
  addresses: Address[];
  addressId: string;
  draft: Draft;
  bookings: Booking[];
};
