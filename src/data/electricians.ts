import type { Electrician } from "@/types";

const p = (id: string, name: string, rate: number, rating: number, experience: number, distance: number, reviews: number, jobs: number, dayOff: number, skills: string[], about: string): Electrician => ({
  id, name, rate, rating, experience, distance, reviews, jobs, dayOff, skills, about, photo: `/images/${id}.jpg`,
});

// Fictional profiles for the prototype.
export const electricians: Electrician[] = [
  p("rahul", "Rahul Kumar", 199, 4.9, 8, 1.2, 412, 1180, 2, ["Fans", "Switchboards", "Lighting", "MCB"], "Quick, tidy and known for explaining the fault before starting work. Handles most home repairs in a single visit."),
  p("suresh", "Suresh Reddy", 249, 4.8, 6, 2.1, 286, 760, 4, ["Inverters", "Wiring", "AC points"], "Specialises in power backup systems and apartment wiring. Carries common spares."),
  p("amit", "Amit Sharma", 179, 4.7, 5, 2.8, 198, 540, 1, ["Fans", "Lighting", "Switchboards"], "Budget-friendly help with everyday installations and repairs."),
  p("mahesh", "Mahesh Rao", 299, 4.9, 10, 3.5, 530, 1640, 0, ["Fault finding", "Rewiring", "MCB", "Earthing"], "Senior electrician for complex faults, rewiring and safety audits."),
  p("ramesh", "Ramesh Yadav", 199, 4.6, 7, 1.8, 241, 815, 3, ["Fans", "MCB", "Inverters"], "Dependable for breaker, fan and inverter problems, often available at short notice."),
  p("kiran", "Kiran Kumar", 229, 4.8, 9, 4.0, 367, 1025, 5, ["Lighting", "Smart switches", "AC points"], "Neat finishing on decorative lighting and smart home switches."),
  p("venkatesh", "Venkatesh", 189, 4.7, 5, 2.5, 173, 492, 6, ["Switchboards", "Fans", "Wiring"], "Patient and punctual, with a focus on switchboard and socket repairs."),
  p("pradeep", "Pradeep Singh", 279, 4.9, 11, 3.2, 604, 1890, 2, ["Rewiring", "MCB", "Inverters", "Inspection"], "Over a decade of residential and small office electrical work."),
];

export const getElectrician = (id?: string) => electricians.find((e) => e.id === id);

export const reviews = [
  { name: "Sneha P.", stars: 5, text: "Arrived on time and fixed the issue quickly. Explained the cost clearly." },
  { name: "Arjun M.", stars: 5, text: "Very professional and cleaned up after the work." },
  { name: "Farah K.", stars: 4, text: "Good work. Took a little longer than estimated to source a part." },
];
