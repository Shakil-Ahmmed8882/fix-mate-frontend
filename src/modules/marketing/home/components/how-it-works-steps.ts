export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Request",
    description: "Pick a service and a time slot. Your request goes straight to a technician.",
  },
  {
    step: "02",
    title: "Accept",
    description: "The technician accepts or declines — no bidding, no waiting on hold.",
  },
  {
    step: "03",
    title: "Pay",
    description: "Once accepted, pay securely through Stripe. Nothing changes hands in cash.",
  },
  {
    step: "04",
    title: "Work",
    description: "The technician starts the job, and the status updates the moment they do.",
  },
  {
    step: "05",
    title: "Review",
    description: "When the job's marked complete, leave a review — on the record, for good.",
  },
];
