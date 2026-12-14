import type { Registration } from "@/types/partner";

export const FEE = 1000;
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const STEPS = ["Mobile", "Personal", "Work", "Documents", "Availability", "Bank", "Review", "Payment"];

export const isMobile = (m: string) => /^[6-9]\d{9}$/.test(m);

export const age = (dob: string) => {
  const b = new Date(`${dob}T00:00:00`);
  const now = new Date();
  const hadBirthday = now.getMonth() > b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() >= b.getDate());
  return now.getFullYear() - b.getFullYear() - (hadBirthday ? 0 : 1);
};

/** What still has to be done on a step, or null when it is complete. */
export function problem(step: number, r: Registration): string | null {
  const { personal: p, work: w, docs: d, bank: b } = r;
  switch (step) {
    case 0:
      return r.verified ? null : "Verify your mobile number to continue.";
    case 1:
      if (p.name.trim().length < 3) return "Enter your full name.";
      if (p.email && !/^\S+@\S+\.\S+$/.test(p.email)) return "Enter a valid email address or leave it empty.";
      if (!p.dob) return "Enter your date of birth.";
      if (!(age(p.dob) >= 18 && age(p.dob) <= 75)) return "You must be between 18 and 75 years old.";
      if (p.address.trim().length < 5) return "Enter your address.";
      if (!p.locality) return "Choose your locality.";
      return /^[1-9]\d{5}$/.test(p.pin) ? null : "Enter a 6-digit PIN code.";
    case 2:
      if (!w.experience || Number(w.experience) > 50) return "Enter your experience in years (0 to 50).";
      if (!(Number(w.rate) >= 100 && Number(w.rate) <= 5000)) return "Enter an hourly rate between ₹100 and ₹5,000.";
      if (!w.skills.length) return "Select at least one skill.";
      return w.areas.length ? null : "Select at least one service area.";
    case 3:
      if (!d.idLast4) return `Enter a valid ${d.idType} number.`;
      if (!d.photo) return "Add your photo.";
      return d.idProof ? null : "Add your ID proof.";
    case 4: {
      const days = Object.values(r.slots);
      if (!days.length) return "Turn on at least one working day.";
      return days.every((times) => times?.length) ? null : "Choose a time slot for every working day, or turn the day off.";
    }
    case 5:
      if (b.holder.trim().length < 3) return "Enter the account holder name.";
      if (!b.last4) return "Enter and confirm your account number.";
      return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(b.ifsc) ? null : "Enter a valid IFSC code, for example SBIN0001234.";
    case 6:
      return r.terms ? null : "Accept the terms to continue.";
    default:
      return null;
  }
}

/** The furthest step that may be opened: the first incomplete one. */
export const reachable = (r: Registration) => {
  const i = STEPS.findIndex((_, step) => problem(step, r));
  return i === -1 ? STEPS.length - 1 : i;
};
