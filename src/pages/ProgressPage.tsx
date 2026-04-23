import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { ProgressRing } from '../components/ProgressRing';
import { 
  Trophy, 
  CheckCircle2, 
  Clock, 
  BookOpen,
  Award,
  Calendar,
  TrendingUp
} from 'lucide-react';

export function ProgressPage() {
  const { projects, progress } = useAppStore();

  const overallProgress = Math.round(
    (progress.completedProjects / progress.totalProjects) * 100
  );

  const formatStudyTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours} 小时 ${mins} 分钟`;
    }
    return `${mins} 分钟`;
  };

  const completedProjects = projects.filter(p => 
    progress.projects[p.id]?.status === 'completed'
  );

  const inProgressProjects = projects.filter(p => 
    progress.projects[p.id]?.status === 'in-progress'
  );

  const notStartedProjects = projects.filter(p => 
    !progress.projects[p.id] || progress.projects[p.id]?.status === 'not-started'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">学习进度</h1>
          <p className="text-slate-600">追踪你的学习旅程</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="flex justify-center mb-4">
              <ProgressRing progress={overallProgress} size={80} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-1">总体进度</h3>
            <p className="text-slate-500">{progress.completedProjects}/{progress.totalProjects} 项目</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">{progress.completedProjects}</div>
            <p className="text-slate-500">已完成项目</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">{formatStudyTime(progress.totalStudyTime)}</div>
            <p className="text-slate-500">累计学习</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="text-3xl font-bold text-slate-800 mb-1">
              {completedProjects.filter(p => progress.projects[p.id]?.score && progress.projects[p.id].score! > 60).length}
            </div>
            <p className="text-slate-500">获得徽章</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Status */}
          <div className="lg:col-span-2 space-y-8">
            {/* Completed Projects */}
            {completedProjects.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  已完成项目
                </h2>
                <div className="space-y-4">
                  {completedProjects.map(project => {
                    const projProgress = progress.projects[project.id];
                    return (
                      <Link
                        key={project.id}
                        to={`/project/${project.id}`}
                        className="block p-4 border border-green-200 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                              <Trophy className="w-5 h-5 text-yellow-500" />
                              {project.title}
                            </h3>
                            <p className="text-sm text-slate-600">{project.description}</p>
                          </div>
                          {projProgress?.score !== undefined && (
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">{projProgress.score}分</div>
                              <div className="text-xs text-slate-500">考试成绩</div>
                            </div>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* In Progress */}
            {inProgressProjects.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  正在学习
                </h2>
                <div className="space-y-4">
                  {inProgressProjects.map(project => {
                    const projProgress = progress.projects[project.id];
                    return (
                      <Link
                        key={project.id}
                        to={`/project/${project.id}`}
                        className="block p-4 border border-blue-200 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-slate-800">{project.title}</h3>
                            <p className="text-sm text-slate-600">{project.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">{projProgress?.progress}%</div>
                            <div className="text-xs text-slate-500">完成度</div>
                          </div>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 transition-all"
                            style={{ width: `${projProgress?.progress || 0}%` }}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Not Started */}
            {notStartedProjects.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-slate-500" />
                  待开始
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {notStartedProjects.map(project => (
                    <Link
                      key={project.id}
                      to={`/project/${project.id}`}
                      className="block p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <h3 className="font-semibold text-slate-800">{project.title}</h3>
                      <p className="text-sm text-slate-600 line-clamp-2">{project.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-purple-600" />
                最近学习
              </h2>
              <div className="space-y-3">
                {progress.records.slice().reverse().slice(0, 5).map((record, i) => {
                  const project = projects.find(p => p.id === record.projectId);
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">
                          {project?.title || '学习'}
                        </p>
                        <p className="text-xs text-slate-500">
                          学习了 {Math.round(record.duration / 60)} 分钟
                        </p>
                      </div>
                    </div>
                  );
                })}
                {progress.records.length === 0 && (
                  <p className="text-slate-500 text-center py-4">还没有学习记录</p>
                )}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-600" />
                成就
              </h2>
              <div className="space-y-3">
                <div className={`p-4 rounded-lg border-2 ${progress.completedProjects >= 1 ? 'border-yellow-400 bg-yellow-50' : 'border-slate-200 opacity-50'}`}>
                  <div className="flex items-center gap-3">
                    <Trophy className={`w-8 h-8 ${progress.completedProjects >= 1 ? 'text-yellow-500' : 'text-slate-400'}`} />
                    <div>
                      <h4 className="font-medium text-slate-800">起步者</h4>
                      <p className="text-sm text-slate-600">完成第一个项目</p>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${progress.completedProjects >= 3 ? 'border-yellow-400 bg-yellow-50' : 'border-slate-200 opacity-50'}`}>
                  <div className="flex items-center gap-3">
                    <Trophy className={`w-8 h-8 ${progress.completedProjects >= 3 ? 'text-yellow-500' : 'text-slate-400'}`} />
                    <div>
                      <h4 className="font-medium text-slate-800">学习达人</h4>
                      <p className="text-sm text-slate-600">完成 3 个项目</p>
                    </div>
                  </div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${progress.completedProjects >= projects.length ? 'border-yellow-400 bg-yellow-50' : 'border-slate-200 opacity-50'}`}>
                  <div className="flex items-center gap-3">
                    <Trophy className={`w-8 h-8 ${progress.completedProjects >= projects.length ? 'text-yellow-500' : 'text-slate-400'}`} />
                    <div>
                      <h4 className="font-medium text-slate-800">Python大师</h4>
                      <p className="text-sm text-slate-600">完成所有项目</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
