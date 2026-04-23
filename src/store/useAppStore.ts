import { create } from 'zustand';
import { Project, UserProgress, ProjectProgress, LearningRecord } from '../types';
import { projects as initialProjects } from '../data/projects';

interface AppState {
  projects: Project[];
  progress: UserProgress;
  currentProject: Project | null;
  currentSectionId: string | null;
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  setCurrentSectionId: (sectionId: string | null) => void;
  updateProjectProgress: (projectId: number, update: Partial<ProjectProgress>) => void;
  completeSection: (projectId: number, sectionId: string) => void;
  completeExercise: (projectId: number, exerciseId: string) => void;
  saveExamScore: (projectId: number, score: number) => void;
  addLearningRecord: (record: LearningRecord) => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  resetProgress: () => void;
}

const initialProgress: UserProgress = {
  totalProjects: 10,
  completedProjects: 0,
  totalStudyTime: 0,
  lastStudyDate: new Date().toISOString(),
  projects: {},
  records: []
};

export const useAppStore = create<AppState>((set, get) => ({
  projects: initialProjects,
  progress: initialProgress,
  currentProject: null,
  currentSectionId: null,

  setProjects: (projects) => set({ projects }),
  
  setCurrentProject: (project) => set({ currentProject: project }),
  
  setCurrentSectionId: (sectionId) => set({ currentSectionId: sectionId }),

  updateProjectProgress: (projectId, update) => 
    set((state) => {
      const currentProjProgress = state.progress.projects[projectId] || {
        projectId,
        status: 'not-started',
        progress: 0,
        sectionsCompleted: {},
        exercisesCompleted: {}
      };
      
      const newProjProgress = { ...currentProjProgress, ...update };
      
      const newProjects = {
        ...state.progress.projects,
        [projectId]: newProjProgress
      };
      
      const completedCount = Object.values(newProjects).filter(
        p => p.status === 'completed'
      ).length;
      
      return {
        progress: {
          ...state.progress,
          projects: newProjects,
          completedProjects: completedCount,
          lastStudyDate: new Date().toISOString()
        }
      };
    }),

  completeSection: (projectId, sectionId) => {
    const state = get();
    const project = state.projects.find(p => p.id === projectId);
    if (!project) return;
    
    const currentProgress = state.progress.projects[projectId] || {
      projectId,
      status: 'not-started',
      progress: 0,
      sectionsCompleted: {},
      exercisesCompleted: {}
    };
    
    const newSectionsCompleted = {
      ...currentProgress.sectionsCompleted,
      [sectionId]: true
    };
    
    const completedCount = Object.keys(newSectionsCompleted).length;
    const totalSections = project.sections.length;
    const progressPercent = Math.round((completedCount / totalSections) * 100);
    
    let newStatus: ProjectProgress['status'] = currentProgress.status;
    if (newStatus === 'not-started') newStatus = 'in-progress';
    if (progressPercent === 100 && !currentProgress.score) newStatus = 'in-progress';
    if (progressPercent === 100 && currentProgress.score) newStatus = 'completed';
    
    get().updateProjectProgress(projectId, {
      sectionsCompleted: newSectionsCompleted,
      progress: progressPercent,
      status: newStatus
    });
  },

  completeExercise: (projectId, exerciseId) => {
    const state = get();
    const currentProgress = state.progress.projects[projectId];
    if (!currentProgress) return;
    
    const newExercisesCompleted = {
      ...currentProgress.exercisesCompleted,
      [exerciseId]: true
    };
    
    get().updateProjectProgress(projectId, {
      exercisesCompleted: newExercisesCompleted
    });
  },

  saveExamScore: (projectId, score) => {
    const state = get();
    const currentProgress = state.progress.projects[projectId];
    if (!currentProgress) return;
    
    let newStatus: ProjectProgress['status'] = currentProgress.status;
    if (currentProgress.progress === 100) {
      newStatus = 'completed';
    }
    
    get().updateProjectProgress(projectId, {
      score,
      status: newStatus,
      completedAt: new Date().toISOString()
    });
  },

  addLearningRecord: (record) => 
    set((state) => ({
      progress: {
        ...state.progress,
        totalStudyTime: state.progress.totalStudyTime + record.duration,
        records: [...state.progress.records, record]
      }
    })),

  saveToLocalStorage: () => {
    const state = get();
    localStorage.setItem('pythonLearningProgress', JSON.stringify(state.progress));
  },

  loadFromLocalStorage: () => {
    const saved = localStorage.getItem('pythonLearningProgress');
    if (saved) {
      try {
        const progress = JSON.parse(saved);
        set({ progress });
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }
  },

  resetProgress: () => set({ progress: initialProgress })
}));
