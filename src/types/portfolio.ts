export type SkillCategory = 'Programming' | 'Development' | 'Design' | 'Other Skills';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  /** Configurable level (0-100) or null if not yet configured */
  proficiency: number | null;
  levelLabel: string;
  note: string;
}

export type ProjectCategory = 'Python' | 'C Programming' | 'Web Development' | 'UI/UX Design';

export interface ProjectItem {
  id: string;
  name: string;
  shortDescription: string;
  category: ProjectCategory;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
  isPlaceholder?: boolean;
  accentColor: 'blue' | 'cyan' | 'violet';
}

export type AchievementCategory =
  | 'Academic Achievements'
  | 'Technical Achievements'
  | 'Hackathons'
  | 'Competitions'
  | 'Certifications'
  | 'Workshops'
  | 'Events and Participation';

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: AchievementCategory;
  description: string;
  proofLabel: string;
  linkUrl: string;
  isPlaceholder?: boolean;
}

export type GoalHorizon = 'Short-Term' | 'Mid-Term' | 'Long-Term';
export type GoalStatus = 'Not Started' | 'In Progress' | 'Active Focus' | 'Completed';

export interface GoalItem {
  id: string;
  horizon: GoalHorizon;
  title: string;
  status: GoalStatus;
  progress: number;
}

export type ExperienceCategory =
  | 'Internships'
  | 'Technical Events'
  | 'Workshops'
  | 'College Activities'
  | 'Team Projects'
  | 'Volunteering'
  | 'Leadership';

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: ExperienceCategory;
  description: string;
  isPlaceholder?: boolean;
}

export type LearningStatus = 'Exploring' | 'Practicing' | 'Deep Dive' | 'Planned';

export interface ExploringItem {
  id: string;
  topic: string;
  domain: string;
  status: LearningStatus;
  summary: string;
}

export interface DashboardStat {
  id: string;
  label: string;
  value: number | null;
  displayPlaceholder: string;
  unit?: string;
  note: string;
}

export interface ProfileInfo {
  name: string;
  initials: string;
  headline: string;
  subtitle: string;
  description: string;
  statusText: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  institution: string;
  educationStatus: string;
  degreeDepartment: string;
  graduationYear: string;
  location: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  dashboardStats: DashboardStat[];
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  goals: GoalItem[];
  experiences: ExperienceItem[];
  exploring: ExploringItem[];
}
