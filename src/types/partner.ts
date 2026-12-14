export type PayMethod = "UPI" | "Card" | "Net banking";

/** Sensitive numbers are never stored in full, only their last four characters. */
export type Registration = {
  step: number;
  mobile: string;
  verified: boolean;
  personal: { name: string; email: string; dob: string; address: string; locality: string; pin: string };
  work: { experience: string; rate: string; skills: string[]; areas: string[]; bio: string };
  docs: { idType: string; idLast4: string; photo: string; idProof: string; licence: string };
  /** Keyed by weekday, 0 = Monday. A missing day is a day off. */
  slots: Partial<Record<number, string[]>>;
  bank: { holder: string; last4: string; ifsc: string };
  terms: boolean;
  payment?: { method: PayMethod; reference: string; applicationId: string; paidAt: string };
};
