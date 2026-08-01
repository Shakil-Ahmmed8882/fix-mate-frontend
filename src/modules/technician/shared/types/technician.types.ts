export interface TechnicianTimeOfDay {
  display: string;
  hour: number;
  minute: number;
  period: "AM" | "PM";
  time24: string;
}

export interface TechnicianAvailabilitySlot {
  id: string;
  date: string;
  startTime: TechnicianTimeOfDay;
  endTime: TechnicianTimeOfDay;
}

export interface TechnicianOfferedService {
  id: string;
  title: string;
  description: string;
  price: string;
  isActive: boolean;
}

export interface TechnicianReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  customer?: { name: string } | null;
}

export interface TechnicianDetail {
  id: string;
  name: string;
  email: string;
  phone: string;
  activeStatus: "ACTIVE" | "BLOCKED";
  profile: {
    bio: string | null;
    profilePhoto: string | null;
    address: string | null;
  } | null;
  technicianProfile: {
    skills: string[];
    experienceYears: number;
    isAvailable: boolean;
    availabilitySlots: TechnicianAvailabilitySlot[];
  } | null;
  servicesOffered: TechnicianOfferedService[];
  reviewsReceived: TechnicianReview[];
}

export interface UpdateUserProfilePayload {
  name?: string;
  phone?: string;
  bio?: string;
  address?: string;
  profilePhoto?: string;
}

export interface UpdateTechnicianProfilePayload {
  skills?: string[];
  experienceYears?: number;
  isAvailable?: boolean;
}

export interface AvailabilitySlotInput {
  date: string;
  startTime: string;
  endTime: string;
}

export interface UpdateAvailabilityPayload {
  slots: AvailabilitySlotInput[];
}

export interface TechnicianServicePayload {
  title: string;
  description: string;
  price: number;
  categoryId: string;
}

export interface UpdateTechnicianServicePayload {
  title?: string;
  description?: string;
  price?: number;
  categoryId?: string;
  isActive?: boolean;
}
