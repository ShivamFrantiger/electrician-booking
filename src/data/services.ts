import type { Service } from "@/types";

export const services: Service[] = [
  { id: "fan", name: "Fan repair & installation", short: "Fan repair", hours: 1, popular: true, image: "/images/fan.jpg", description: "Repair noisy or slow fans and install new ceiling, wall or exhaust fans.", problems: ["Fan is making noise", "Rotating slowly", "Not turning on", "Regulator not working", "New fan installation"] },
  { id: "switchboard", name: "Switchboard repair", short: "Switchboard", hours: 1, popular: true, image: "/images/switchboard.jpg", description: "Fix or replace faulty switches, sockets and complete switchboards.", problems: ["Switch not working", "Loose or sparking socket", "Burnt switchboard", "Add a new power point"] },
  { id: "wiring", name: "Wiring & electrical faults", short: "Wiring & faults", hours: 2, popular: true, image: "/images/wiring.jpg", description: "Trace and repair short circuits, damaged wiring and power failures.", problems: ["Short circuit", "Partial power failure", "Burning smell", "Damaged wiring", "New wiring point"] },
  { id: "light", name: "Light installation", short: "Lights", hours: 1, image: "/images/light.jpg", description: "Install or repair ceiling lights, chandeliers, strips and outdoor lighting.", problems: ["Install a new light", "Light flickering", "Chandelier fitting", "LED strip setup"] },
  { id: "mcb", name: "MCB & circuit breaker repair", short: "MCB & breaker", hours: 1, popular: true, image: "/images/mcb.jpg", description: "Diagnose frequent tripping and replace faulty MCBs, RCCBs and fuses.", problems: ["MCB keeps tripping", "No power from one circuit", "Replace fuse box", "RCCB installation"] },
  { id: "inverter", name: "Inverter & power backup", short: "Inverter", hours: 1.5, image: "/images/inverter.jpg", description: "Installation, servicing and fault repair for inverters and batteries.", problems: ["Backup not working", "Battery drains quickly", "New inverter setup", "Battery replacement"] },
  { id: "ac", name: "AC electrical issues", short: "AC electrical", hours: 1.5, image: "/images/ac.jpg", description: "Fix power supply, socket and breaker problems affecting your AC. Gas and cooling work is not included.", problems: ["AC not powering on", "Breaker trips with AC", "Burnt AC socket", "Stabiliser issue"] },
  { id: "inspection", name: "General electrical inspection", short: "Inspection", hours: 1, image: "/images/inspection.jpg", description: "A full safety check of wiring, earthing, breakers and appliance points.", problems: ["Annual safety check", "Moving into a new home", "High electricity bill", "Earthing check"] },
];

export const getService = (id?: string) => services.find((s) => s.id === id);
