import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ProjectCard } from '../components/ProjectCard';
import { ProgressRing } from '../components/ProgressRing';
import { BookOpen, Clock, Trophy } from 'lucide-react';

export function Home() {
  const { projects, progress, loadFromLocalStorage, saveToLocalStorage } = useAppStore();

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  useEffect(() => {
    saveToLocalStorage();
  }, [progress, saveToLocalStorage]);

  const overallProgress = Math.round(
    (progress.completedProjects / progress.totalProjects) * 100
  );

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}小时${mins}分钟`;
    }
    return `${mins}分钟`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            欢迎来到 Python 学习平台
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            从零基础开始，通过10个实战项目系统学习Python编程
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <ProgressRing progress={overallProgress} size={80} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-1">总体进度</h3>
            <p className="text-slate-500">完成度</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {progress.completedProjects}
            </div>
            <p className="text-slate-500">已完成项目</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {formatStudyTime(progress.totalStudyTime)}
            </div>
            <p className="text-slate-500">累计学习</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {progress.totalProjects}
            </div>
            <p className="text-slate-500">全部项目</p>
          </div>
        </div>

        {/* Projects Grid */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">学习项目</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                progress={progress.projects[project.id]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
