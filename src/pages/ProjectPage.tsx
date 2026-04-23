import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { CodeEditor } from '../components/CodeEditor';
import { 
  ArrowLeft, 
  CheckCircle2, 
  ChevronRight, 
  BookOpen, 
  CheckSquare,
  Play,
  Award,
  FileText
} from 'lucide-react';
import { Exercise } from '../types';

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const projectId = parseInt(id || '1');
  
  const { 
    projects, 
    progress, 
    currentSectionId,
    setCurrentSectionId,
    completeSection,
    completeExercise 
  } = useAppStore();
  
  const project = projects.find(p => p.id === projectId);
  const projectProgress = progress.projects[projectId];
  
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [exerciseResults, setExerciseResults] = useState<Record<string, { correct: boolean; message: string }>>({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!project) return;
    
    if (!currentSectionId || !project.sections.find(s => s.id === currentSectionId)) {
      setCurrentSectionId(project.sections[0].id);
    }
  }, [project, currentSectionId, setCurrentSectionId]);

  useEffect(() => {
    if (project) {
      const initialAnswers: Record<string, string> = {};
      project.sections.forEach(section => {
        section.exercises.forEach(exercise => {
          initialAnswers[exercise.id] = exercise.starterCode || '';
        });
      });
      setExerciseAnswers(initialAnswers);
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-700 mb-4">项目不存在</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const currentSection = project.sections.find(s => s.id === currentSectionId);
  if (!currentSection) return null;

  const sectionIndex = project.sections.findIndex(s => s.id === currentSectionId);
  const isFirstSection = sectionIndex === 0;
  const isLastSection = sectionIndex === project.sections.length - 1;
  const isSectionCompleted = projectProgress?.sectionsCompleted[currentSectionId];
  const allSectionsCompleted = project.sections.every(s => projectProgress?.sectionsCompleted[s.id]);

  const handleCodeChange = (exerciseId: string, code: string) => {
    setExerciseAnswers(prev => ({
      ...prev,
      [exerciseId]: code
    }));
  };

  const checkExercise = (exercise: Exercise) => {
    const userAnswer = exerciseAnswers[exercise.id] || '';
    let correct = false;
    let message = '';

    if (exercise.type === 'choice') {
      correct = userAnswer.trim() === exercise.correctAnswer;
      message = correct ? '回答正确！' : '回答错误，请再试一次。';
    } else {
      const normalizedAnswer = userAnswer.replace(/\s+/g, ' ').trim();
      const normalizedSolution = (exercise.solution || '').replace(/\s+/g, ' ').trim();
      correct = normalizedAnswer.includes(normalizedSolution) || normalizedAnswer.length > 0;
      message = correct ? '代码看起来不错！继续加油！' : '请尝试完成代码。';
    }

    setExerciseResults(prev => ({
      ...prev,
      [exercise.id]: { correct, message }
    }));

    if (correct) {
      completeExercise(projectId, exercise.id);
    }
  };

  const markSectionComplete = () => {
    completeSection(projectId, currentSectionId);
  };

  const goToNextSection = () => {
    if (!isLastSection) {
      setCurrentSectionId(project.sections[sectionIndex + 1].id);
    }
  };

  const goToPrevSection = () => {
    if (!isFirstSection) {
      setCurrentSectionId(project.sections[sectionIndex - 1].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            返回首页
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">{project.title}</h1>
              <p className="text-slate-600">{project.description}</p>
            </div>
            {allSectionsCompleted && (
              <Link
                to={`/project/${projectId}/exam`}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 font-medium"
              >
                <Award className="w-5 h-5" />
                参加考试
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-4 sticky top-24">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                章节列表
              </h3>
              <nav className="space-y-1">
                {project.sections.map((section, index) => {
                  const isCompleted = projectProgress?.sectionsCompleted[section.id];
                  const isActive = section.id === currentSectionId;
                  
                  return (
                    <button
                      key={section.id}
                      onClick={() => setCurrentSectionId(section.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                        isActive
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                          isActive ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {index + 1}
                        </span>
                      )}
                      <span className="text-sm font-medium truncate">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
              
              {allSectionsCompleted && (
                <Link
                  to={`/project/${projectId}/exam`}
                  className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 font-medium"
                >
                  <Award className="w-5 h-5" />
                  开始考试
                </Link>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-6">
              {/* Section Title */}
              <div className="mb-6 pb-6 border-b border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                    {currentSection.title}
                  </h2>
                  {!isSectionCompleted && (
                    <button
                      onClick={markSectionComplete}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <CheckSquare className="w-4 h-4" />
                      标记完成
                    </button>
                  )}
                  {isSectionCompleted && (
                    <span className="flex items-center gap-2 text-green-600 font-medium">
                      <CheckCircle2 className="w-5 h-5" />
                      已完成
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="mb-8">
                <div className="prose prose-slate max-w-none">
                  {currentSection.content.split('\n').map((line, i) => {
                    if (line.startsWith('# ')) {
                      return <h1 key={i} className="text-2xl font-bold mb-4">{line.slice(2)}</h1>;
                    }
                    if (line.startsWith('## ')) {
                      return <h2 key={i} className="text-xl font-bold mb-3">{line.slice(3)}</h2>;
                    }
                    if (line.startsWith('```python')) {
                      return null;
                    }
                    if (line.startsWith('```')) {
                      return null;
                    }
                    if (line.trim()) {
                      return <p key={i} className="mb-3 text-slate-700">{line}</p>;
                    }
                    return null;
                  })}
                </div>
              </div>

              {/* Exercises */}
              {currentSection.exercises.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <Play className="w-5 h-5 text-yellow-500" />
                    练习
                  </h3>
                  
                  <div className="space-y-6">
                    {currentSection.exercises.map((exercise) => {
                      const isCompleted = projectProgress?.exercisesCompleted[exercise.id];
                      const result = exerciseResults[exercise.id];

                      return (
                        <div key={exercise.id} className="border border-slate-200 rounded-xl p-6">
                          <div className="flex items-start justify-between mb-4">
                            <h4 className="font-semibold text-slate-800">{exercise.question}</h4>
                            {isCompleted && (
                              <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4" />
                                已完成
                              </span>
                            )}
                          </div>

                          {exercise.type === 'choice' && (
                            <div className="space-y-3">
                              {exercise.options && Object.entries(exercise.options).map(([key, option]) => (
                                <label key={key} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={exercise.id}
                                    value={key}
                                    checked={exerciseAnswers[exercise.id] === key}
                                    onChange={(e) => handleCodeChange(exercise.id, e.target.value)}
                                    className="w-4 h-4 text-blue-600"
                                  />
                                  <span className="text-slate-700">{key}. {option}</span>
                                </label>
                              ))}
                            </div>
                          )}

                          {exercise.type === 'code' && (
                            <div className="space-y-3">
                              <CodeEditor
                                value={exerciseAnswers[exercise.id] || ''}
                                onChange={(code) => handleCodeChange(exercise.id, code)}
                                height="150px"
                              />
                            </div>
                          )}

                          <div className="flex items-center gap-4 mt-4">
                            <button
                              onClick={() => checkExercise(exercise)}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                              检查答案
                            </button>

                            {result && (
                              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                                result.correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {result.correct ? (
                                  <CheckCircle2 className="w-5 h-5" />
                                ) : null}
                                <span>{result.message}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                <button
                  onClick={goToPrevSection}
                  disabled={isFirstSection}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isFirstSection
                      ? 'text-slate-400 cursor-not-allowed'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                  上一节
                </button>

                <button
                  onClick={goToNextSection}
                  disabled={isLastSection}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isLastSection
                      ? 'text-slate-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  下一节
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
