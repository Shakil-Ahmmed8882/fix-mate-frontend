export interface TrustHighlight {
  quote: string;
  name: string;
  role: string;
}

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    quote:
      "I could see exactly when the technician accepted, when they were on the way, and when the job was done. No guessing.",
    name: "Sample customer",
    role: "Plumbing booking",
  },
  {
    quote:
      "Payment clears before I show up to the job, and it's all in the app. No chasing anyone for cash.",
    name: "Sample technician",
    role: "Electrical services",
  },
  {
    quote:
      "The review only unlocks after the job is marked complete — so it actually means something.",
    name: "Sample customer",
    role: "Cleaning booking",
  },
];
