import type { StaticImageData } from 'next/image';
import type { LucideIcon } from 'lucide-react';

export type TechDetails = {
  logo: string | StaticImageData;
  darkModeLogo?: string | StaticImageData;
  label: string;
  url: string;
};

export type SkillGroup = {
  category: string;
  icon: LucideIcon;
  summary: string;
  sets: { title: string; skills: string[] }[];
};

export type ExperienceDetails = {
  company: string;
  logo: string | StaticImageData;
  darkModeLogo?: string | StaticImageData;
  logoIsMark?: boolean;
  position: string;
  positionHistory?: string;
  currentlyWorkHere?: boolean;
  startDate: Date;
  endDate?: Date;
  projects: {
    name: string;
    summary: string;
    description: string[];
    technologies: string[];
  }[];
};

export type ProjectDetails = {
  name: string;
  kind: string;
  description: string;
  url: string;
  previewImage?: string | StaticImageData;
  technologies: string[];
};

export type TestimonialDetails = {
  personName: string;
  personAvatar?: string | StaticImageData;
  testimonial: string;
  title: string;
};
