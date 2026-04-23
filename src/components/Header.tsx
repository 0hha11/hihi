import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Trophy, Home } from 'lucide-react';

export function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Py</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Python学习平台</h1>
              <p className="text-xs text-slate-500">从零开始学Python</p>
            </div>
          </Link>
          
          <nav className="flex items-center gap-1">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/')
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">首页</span>
            </Link>
            <Link
              to="/progress"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/progress')
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Trophy className="w-5 h-5" />
              <span className="hidden sm:inline">学习进度</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
