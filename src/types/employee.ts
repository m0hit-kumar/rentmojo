export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  status: 'active' | 'bench' | 'rented';
  experience: number;
  skills: string[];
  hourlyRate: number;
  profileComplete: boolean;
  lastActive: string;
  joinDate: string;
  // Additional profile fields
  phone?: string;
  location?: string;
  bio?: string;
  education?: Education[];
  workExperience?: WorkExperience[];
  certifications?: Certification[];
  availability?: 'full-time' | 'part-time' | 'contract' | 'freelance';
  portfolio?: string;
  linkedin?: string;
  github?: string;
  profileLink?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  gpa?: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface EmployeeFilters {
  status: string;
  department: string;
  experience: string;
  skills: string;
  profileComplete: string;
  search: string;
  availability?: string;
  location?: string;
}

export interface EmployeeProfileForm {
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  skills: string;
  experience: string;
  education: string;
  hourlyRate: number;
  availability: 'full-time' | 'part-time' | 'contract' | 'freelance';
  portfolio: string;
  linkedin: string;
  github: string;
}

export interface EmployeeProfileData {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  skills: string[];
  hourlyRate: number;
  availability: 'full-time' | 'part-time' | 'contract' | 'freelance';
  portfolio: string;
  linkedin: string;
  github: string;
  workExperience: WorkExperience[];
  education: Education[];
  certifications: Certification[];
} 