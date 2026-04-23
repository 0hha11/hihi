## 1. Architecture Design
纯前端架构，使用 React + TypeScript + Vite，本地存储用于数据持久化。

```mermaid
graph TB
    subgraph Frontend
        A[React App]
        B[Components]
        C[Pages]
        D[State Management]
    end
    subgraph Storage
        E[LocalStorage]
        F[Mock Data]
    end
    A --> B
    A --> C
    A --> D
    D --> E
    C --> F
```

## 2. Technology Description
- **前端框架**: React@18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS
- **状态管理**: Zustand
- **代码编辑器**: CodeMirror (Python语法高亮)
- **路由**: React Router v6
- **本地存储**: localStorage 持久化用户数据

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 - 项目列表和进度概览 |
| /project/:id | 项目学习页 |
| /project/:id/exam | 考试页 |
| /progress | 学习进度页 |

## 4. Data Model

### 4.1 Data Model Definition
```mermaid
erDiagram
    USER_PROGRESS {
        string userId
        int totalProjects
        int completedProjects
        int totalStudyTime
        date lastStudyDate
    }
    
    PROJECT_PROGRESS {
        int projectId
        string status
        int progress
        int score
        date completedAt
        json sectionsCompleted
    }
    
    LEARNING_RECORD {
        int recordId
        int projectId
        string sectionId
        date startTime
        int duration
        boolean completed
    }
```

### 4.2 数据类型定义
```typescript
// 项目数据
interface Project {
  id: number;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  sections: Section[];
  exam: Exam;
}

// 学习章节
interface Section {
  id: string;
  title: string;
  content: string;
  exercises: Exercise[];
}

// 练习题目
interface Exercise {
  id: string;
  type: 'code' | 'choice';
  question: string;
  starterCode?: string;
  solution?: string;
  options?: { [key: string]: string };
  correctAnswer: string;
}

// 考试数据
interface Exam {
  questions: ExamQuestion[];
  passScore: number;
  timeLimit: number;
}

// 考试题目
interface ExamQuestion {
  id: string;
  type: 'choice' | 'code';
  question: string;
  points: number;
  options?: { [key: string]: string };
  correctAnswer: string;
  starterCode?: string;
}

// 学习进度
interface UserProgress {
  totalProjects: number;
  completedProjects: number;
  totalStudyTime: number;
  lastStudyDate: string;
  projects: { [projectId: number]: ProjectProgress };
  records: LearningRecord[];
}

// 项目进度
interface ProjectProgress {
  projectId: number;
  status: 'not-started' | 'in-progress' | 'completed';
  progress: number;
  score?: number;
  completedAt?: string;
  sectionsCompleted: { [sectionId: string]: boolean };
  exercisesCompleted: { [exerciseId: string]: boolean };
}

// 学习记录
interface LearningRecord {
  id: string;
  projectId: number;
  sectionId?: string;
  startTime: string;
  duration: number;
  completed: boolean;
}
```

## 5. 核心功能模块

### 5.1 状态管理 (Zustand Store)
```typescript
interface AppState {
  projects: Project[];
  progress: UserProgress;
  currentProject: Project | null;
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project) => void;
  updateProjectProgress: (projectId: number, update: Partial<ProjectProgress>) => void;
  completeSection: (projectId: number, sectionId: string) => void;
  completeExercise: (projectId: number, exerciseId: string) => void;
  saveExamScore: (projectId: number, score: number) => void;
  addLearningRecord: (record: LearningRecord) => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
}
```

### 5.2 主要组件结构
- `App`: 主应用组件，路由配置
- `Header`: 导航栏
- `HomePage`: 首页
- `ProjectCard`: 项目卡片组件
- `ProjectPage`: 项目学习页
- `SectionNavigation`: 章节导航
- `LearningSection`: 学习内容区域
- `CodeEditor`: 代码编辑器组件
- `ExerciseComponent`: 练习组件
- `ExamPage`: 考试页
- `ProgressPage`: 进度页
- `ProgressRing`: 进度环组件
- `LearningTimeline`: 学习时间轴

## 6. 初始化数据
平台内置10个Python学习项目，包含完整的学习内容、练习和考试题目，数据预先构建在应用中。
