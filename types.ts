
export interface LessonPlan {
  objective: string;
  materials: string[];
  alternatives: string;
  hook_desc: string;
  hook_script: string;
  activity_steps: string[];
  discussion: string[];
  tips: string;
  standards: string;
  isRemixed?: boolean;
  remixExplanation?: string;
}

export interface Pillar {
  id: string;
  name: string;
  description: string;
  evidence: string;
}

export interface Topic {
  id: string;
  title: string;
  minGrade: number;
}

export type GradeLevel = 'tk' | 'k' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';

export interface AppState {
  pillar: string;
  grade: GradeLevel;
  topic: string;
  duration: number;
  lesson: LessonPlan | null;
  loading: boolean;
  remixing: boolean;
  error: string | null;
  researchContext: string;
  showResearch: boolean;
  parentEmail: string | null;
}
