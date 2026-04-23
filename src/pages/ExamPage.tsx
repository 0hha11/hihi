import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { CodeEditor } from '../components/CodeEditor';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Award,
  Clock,
  FileText
} from 'lucide-react';

export function ExamPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const projectId = parseInt(id || '1');
  
  const { projects, progress, saveExamScore } = useAppStore();
  const project = projects.find(p => p.id === projectId);
  
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    if (project) {
      const initialAnswers: Record<string, string> = {};
      project.exam.questions.forEach(q => {
        initialAnswers[q.id] = q.starterCode || '';
      });
      setAnswers(initialAnswers);
    }
  }, [project]);

  useEffect(() => {
    if (!isCompleted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isCompleted, timeLeft]);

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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = () => {
    let totalScore = 0;
    
    project.exam.questions.forEach(question => {
      const userAnswer = answers[question.id] || '';
      
      if (question.type === 'choice') {
        if (userAnswer.trim() === question.correctAnswer) {
          totalScore += question.points;
        }
      } else {
        if (userAnswer.trim().length > 0) {
          totalScore += question.points;
        }
      }
    });

    setScore(totalScore);
    setIsCompleted(true);
    saveExamScore(projectId, totalScore);
  };

  const maxScore = project.exam.questions.reduce((sum, q) => sum + q.points, 0);
  const isPassed = score >= project.exam.passScore;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/project/${projectId}`)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            返回学习
          </button>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  <Award className="w-7 h-7 text-yellow-500" />
                  {project.title} - 考试
                </h1>
                <p className="text-slate-600 mt-1">完成所有题目，获得结业证书</p>
              </div>
              
              <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-slate-600" />
                <span className={`font-mono text-lg ${timeLeft < 300 ? 'text-red-600' : 'text-slate-700'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {!isCompleted ? (
          <>
            {/* Questions */}
            <div className="space-y-6 mb-8">
              {project.exam.questions.map((question, index) => (
                <div key={question.id} className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-800">
                      <span className="text-blue-600 mr-2">{index + 1}.</span>
                      {question.question}
                    </h3>
                    <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      {question.points}分
                    </span>
                  </div>

                  {question.type === 'choice' && (
                    <div className="space-y-3">
                      {question.options && Object.entries(question.options).map(([key, option]) => (
                        <label key={key} className="flex items-center gap-3 p-4 border rounded-lg hover:bg-slate-50 cursor-pointer">
                          <input
                            type="radio"
                            name={question.id}
                            value={key}
                            checked={answers[question.id] === key}
                            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                            className="w-5 h-5 text-blue-600"
                          />
                          <span className="text-slate-700 text-lg">{key}. {option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === 'code' && (
                    <div className="space-y-3">
                      <CodeEditor
                        value={answers[question.id] || ''}
                        onChange={(code) => handleAnswerChange(question.id, code)}
                        height="200px"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 font-semibold text-lg shadow-lg"
              >
                <FileText className="w-6 h-6" />
                提交试卷
              </button>
            </div>
          </>
        ) : (
          /* Results */
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${isPassed ? 'bg-green-100' : 'bg-yellow-100'}`}>
              {isPassed ? (
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              ) : (
                <Award className="w-12 h-12 text-yellow-600" />
              )}
            </div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              {isPassed ? '恭喜通过！' : '继续加油！'}
            </h2>
            
            <div className="my-8">
              <div className="text-6xl font-bold mb-2">
                <span className={isPassed ? 'text-green-600' : 'text-yellow-600'}>{score}</span>
                <span className="text-3xl text-slate-400">/{maxScore}</span>
              </div>
              <p className="text-slate-600">及格分数：{project.exam.passScore}分</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
              >
                返回首页
              </Link>
              <button
                onClick={() => {
                  setIsCompleted(false);
                  setScore(0);
                  setTimeLeft(30 * 60);
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                重新考试
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
