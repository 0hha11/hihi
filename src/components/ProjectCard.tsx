import { Project, ProjectProgress } from '../types';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, PlayCircle, Clock, BookOpen } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  progress?: ProjectProgress;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700'
};

const difficultyLabels = {
  beginner: '入门',
  intermediate: '进阶',
  advanced: '高级'
};

export function ProjectCard({ project, progress }: ProjectCardProps) {
  const navigate = useNavigate();
  const currentProgress = progress?.progress || 0;
  const status = progress?.status || 'not-started';

  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-6 h-6 text-yellow-500" />;
      default:
        return <BookOpen className="w-6 h-6 text-slate-400" />;
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => navigate(`/project/${project.id}`)}
    >
      <div className={`h-2 ${status === 'completed' ? 'bg-green-500' : status === 'in-progress' ? 'bg-blue-500' : 'bg-slate-200'}`} />
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {getStatusIcon()}
            <div>
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <span className={`inline-block mt-1 text-xs px-2 py-1 rounded-full ${difficultyColors[project.difficulty]}`}>
                {difficultyLabels[project.difficulty]}
              </span>
            </div>
          </div>
          {currentProgress > 0 && (
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{currentProgress}%</div>
              <div className="text-xs text-slate-500">完成度</div>
            </div>
          )}
        </div>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">
            {project.sections.length} 个章节
          </div>
          <div className="flex items-center gap-2 text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
            开始学习
            <PlayCircle className="w-4 h-4" />
          </div>
        </div>
        
        {currentProgress > 0 && (
          <div className="mt-4">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}`}
                style={{ width: `${currentProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
