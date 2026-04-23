export interface Exercise {
  id: string;
  type: 'code' | 'choice';
  question: string;
  starterCode?: string;
  solution?: string;
  options?: { [key: string]: string };
  correctAnswer: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  exercises: Exercise[];
}

export interface ExamQuestion {
  id: string;
  type: 'choice' | 'code';
  question: string;
  points: number;
  options?: { [key: string]: string };
  correctAnswer: string;
  starterCode?: string;
}

export interface Exam {
  questions: ExamQuestion[];
  passScore: number;
  timeLimit: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  sections: Section[];
  exam: Exam;
}

export interface ProjectProgress {
  projectId: number;
  status: 'not-started' | 'in-progress' | 'completed';
  progress: number;
  score?: number;
  completedAt?: string;
  sectionsCompleted: { [sectionId: string]: boolean };
  exercisesCompleted: { [exerciseId: string]: boolean };
}

export interface LearningRecord {
  id: string;
  projectId: number;
  sectionId?: string;
  startTime: string;
  duration: number;
  completed: boolean;
}

export interface UserProgress {
  totalProjects: number;
  completedProjects: number;
  totalStudyTime: number;
  lastStudyDate: string;
  projects: { [projectId: number]: ProjectProgress };
  records: LearningRecord[];
}
