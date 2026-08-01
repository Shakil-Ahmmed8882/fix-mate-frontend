import { ShieldCheck, CreditCard, ClipboardCheck, type LucideIcon } from "lucide-react";

export interface ValueProp {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const VALUE_PROPS: ValueProp[] = [
  {
    title: "Vetted technicians",
    description: "Every technician on FixMate is reviewed before they can accept a job.",
    icon: ShieldCheck,
  },
  {
    title: "Pay after acceptance",
    description: "You only pay once a technician accepts your request — never before.",
    icon: CreditCard,
  },
  {
    title: "Every job on record",
    description: "Status, payment, and review all live in one place, from start to finish.",
    icon: ClipboardCheck,
  },
];
