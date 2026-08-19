export interface ChallengeItem {
  id: string;
  title: string;
  description: string;
}

export interface ProgramCard {
  id: string;
  title: string;
  description: string;
  category: string;
}

export interface MonthCampaign {
  month: string;
  campaign: string;
  description: string;
  color: string;
  freeMaterialUrl?: string;
  freeMaterialLabel?: string;
  recommendedLectures?: string[];
  recommendedActionCombo?: string;
  recommendedActionDescription?: string;
}

export interface HealthAction {
  title: string;
  description: string;
}

export interface CheckupCard {
  title: string;
  items: string[];
  type: "woman" | "man" | "custom";
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
}

export interface LectureCategory {
  id: string;
  category: string;
  description: string;
  items: string[];
  recommendedAction?: string;
}

export interface NrTraining {
  code: string;
  title: string;
  description: string;
  modalities: string[];
  badge?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  employeeCount: string;
  actionDurationAndPeriods?: string;
  serviceInterest: string;
  message: string;
}
