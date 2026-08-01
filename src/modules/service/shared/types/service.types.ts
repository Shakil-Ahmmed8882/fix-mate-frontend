export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface ServiceTechnician {
  id: string;
  name: string;
  profile?: {
    bio: string | null;
    profilePhoto: string | null;
    address: string | null;
  } | null;
  technicianProfile?: {
    skills: string[];
    experienceYears: number;
    isAvailable: boolean;
  } | null;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  isActive: boolean;
  category: Category;
  technician: ServiceTechnician;
}

export interface ServiceListParams {
  page: number;
  limit: number;
  categoryId?: string;
  searchTerm?: string;
}
