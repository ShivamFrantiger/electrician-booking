import type { Address } from "@/types";

export const CITY = "Mandi";

const place = (id: string, area: string, street: string): Address => ({
  id, area, label: area, line: `${street}, ${CITY}, Himachal Pradesh 175001`,
});

export const suggestions: Address[] = [
  place("seri-bazaar", "Seri Bazaar", "Near Seri Manch"),
  place("paddal", "Paddal", "Near Paddal Ground"),
  place("jail-road", "Jail Road", "Jail Road"),
  place("samkhetar", "Samkhetar", "Samkhetar Bazaar"),
  place("bhiuli", "Bhiuli", "Near Bhiuli Bridge"),
];
