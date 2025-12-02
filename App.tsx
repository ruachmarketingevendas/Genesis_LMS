
import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { PlayerView } from './views/PlayerView';
import { PathsView } from './views/PathsView';
import { AdminDashboard } from './views/AdminDashboard';
import { MasterDashboard } from './views/MasterDashboard';
import { ProfileView } from './views/ProfileView';
import { MyListView } from './views/MyListView';
import { User, ViewState, Course, ThemeConfig, Client, LearningPath } from './types';
import { MOCK_USER } from './constants';

const App: React.FC = () => {
  // --- MASTER STATE ---
  const [activeClient, setActiveClient] = useState<Client | null>(null);

  // --- CLIENT SESSION STATE ---
  // These initialize only when a client is selected
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>({ type: 'LOGIN' });
  const [theme, setTheme] = useState<ThemeConfig | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [paths, setPaths] = useState<LearningPath[]>([]);

  // SPY MODE STATE
  const [originalAdminUser, setOriginalAdminUser] = useState<User | null>(null);

  // Track previous client ID to prevent unnecessary re-logins/resets
  const prevClientIdRef = useRef<string | null>(null);

  // Effect: When client changes, load their data
  useEffect(() => {
    if (activeClient) {
      // Always sync state (in case of updates)
      setTheme(activeClient.theme);
      setCourses(activeClient.courses);
      setUsers(activeClient.users);
      setPaths(activeClient.paths);

      // Only reset session if the actual Client ID changed (switching companies)
      if (activeClient.id !== prevClientIdRef.current) {
        setView({ type: 'LOGIN' });
        setUser(null);
        setOriginalAdminUser(null);
        prevClientIdRef.current = activeClient.id;
      }
    }
  }, [activeClient]);

  // Effect: Sync local state back to activeClient object (Pseudo-Persistence)
  const handleUpdateCourses = (newCourses: Course[]) => {
    setCourses(newCourses);
    if (activeClient) {
      setActiveClient({ ...activeClient, courses: newCourses });
    }
  };

  const handleUpdateUsers = (newUsers: User[]) => {
    setUsers(newUsers);
    if (activeClient) {
      setActiveClient({ ...activeClient, users: newUsers });
    }
  };

  const handleUpdatePaths = (newPaths: LearningPath[]) => {
    setPaths(newPaths);
    if (activeClient) {
      setActiveClient({ ...activeClient, paths: newPaths });
    }
  };

  const handleUpdateTheme = (newTheme: ThemeConfig) => {
    setTheme(newTheme);
    if (activeClient) {
      setActiveClient({ ...activeClient, theme: newTheme });
    }
  };

  const handleToggleMyList = (courseId: string) => {
    if (!user) return;
    const currentList = user.myList || [];
    const newList = currentList.includes(courseId)
      ? currentList.filter(id => id !== courseId)
      : [...currentList, courseId];
    
    const updatedUser = { ...user, myList: newList };
    setUser(updatedUser);
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    handleUpdateUsers(updatedUsers);
  };

  const handleLessonComplete = (courseId: string, lessonId: string) => {
    if (!user) return;

    // 1. Update Course Progress locally
    const updatedCourses = courses.map(c => {
      if (c.id !== courseId) return c;
      
      const updatedModules = c.modules.map(m => ({
        ...m,
        lessons: m.lessons.map(l => {
          if (l.id === lessonId) return { ...l, completed: true };
          return l;
        })
      }));

      // Recalculate progress
      const totalLessons = updatedModules.flatMap(m => m.lessons).length;
      const completedLessons = updatedModules.flatMap(m => m.lessons).filter(l => l.completed).length;
      const newProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

      return { ...c, modules: updatedModules, progress: newProgress };
    });

    handleUpdateCourses(updatedCourses);

    // 2. Award XP to User
    const xpGain = 50;
    const newXp = user.xp + xpGain;
    const newLevel = Math.floor(newXp / 1000) + 1;
    
    const updatedUser = { ...user, xp: newXp, level: newLevel };
    setUser(updatedUser); // Update local session user
    
    // Update user in the "database" list
    const updatedUserList = users.map(u => u.id === user.id ? updatedUser : u);
    handleUpdateUsers(updatedUserList);
  };

  // SPY MODE HANDLERS
  const handleSpyUser = (targetUser: User) => {
    setOriginalAdminUser(user); // Save the current admin
    setUser(targetUser); // Impersonate target
    setView({ type: 'HOME' }); // Go to home view as that user
  };

  const handleStopSpying = () => {
    if (originalAdminUser) {
      setUser(originalAdminUser);
      setOriginalAdminUser(null);
      setView({ type: 'ADMIN' }); // Return to dashboard
    }
  };

  // Effect: Apply theme variables
  useEffect(() => {
    if (theme) {
      const root = document.documentElement;
      root.style.setProperty('--primary-color', theme.primaryColor);
      root.style.setProperty('--bg-color', theme.backgroundColor);
      root.style.setProperty('--text-color', theme.textColor);
    }
  }, [theme]);

  // Security Redirect (Ignored if spying)
  useEffect(() => {
    if (view.type === 'ADMIN' && user?.role !== 'ADMIN' && !originalAdminUser) {
      setView({ type: 'HOME' });
      alert('Acesso negado: Apenas administradores podem acessar esta área.');
    }
  }, [view, user, originalAdminUser]);

  // If no client selected, show Master Dashboard
  if (!activeClient) {
    return <MasterDashboard onSelectClient={setActiveClient} />;
  }

  // Ensure theme is loaded
  if (!theme) return null;

  // Simple Login View (Dynamic based on Client)
  const LoginView = () => (
    <div 
      className="min-h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{ 
        backgroundImage: `url('${theme.loginBackgroundUrl || "https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg"}')`,
      }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative z-10 w-full max-w-xl p-4">
        <button 
          onClick={() => {
            setActiveClient(null);
            prevClientIdRef.current = null;
          }} 
          className="absolute -top-12 left-0 text-white/50 hover:text-white text-sm"
        >
          &larr; Voltar para Master Admin
        </button>

        <div className="bg-black/75 p-12 rounded-lg w-full space-y-8 shadow-2xl flex flex-col items-center">
          <div className="text-center mb-4 w-full">
            {/* Login Logo - Targeting 500px on smaller side visually */}
            {theme.loginLogoUrl || theme.logoUrl ? (
              <img 
                src={theme.loginLogoUrl || theme.logoUrl} 
                alt={theme.appName} 
                className="w-auto h-auto max-h-[250px] max-w-full mx-auto object-contain" 
              />
            ) : (
              <h1 
                className="text-5xl font-bold tracking-tighter"
                style={{ color: theme.primaryColor }}
              >
                {theme.appName.toUpperCase()}
              </h1>
            )}
          </div>
          
          <div className="w-full">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Entrar</h2>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                // Simulate Admin Login for demo
                const adminUser = users.find(u => u.role === 'ADMIN') || MOCK_USER;
                setUser(adminUser);
                setView({ type: 'HOME' });
              }}
              className="space-y-4"
            >
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-[#333] text-white px-5 py-4 rounded focus:outline-none focus:bg-[#454545] transition"
                defaultValue="admin@cliente.com"
              />
              <input 
                type="password" 
                placeholder="Senha" 
                className="w-full bg-[#333] text-white px-5 py-4 rounded focus:outline-none focus:bg-[#454545] transition"
                defaultValue="password"
              />
              <button 
                type="submit"
                className="w-full text-white font-bold py-4 rounded hover:brightness-110 transition mt-8"
                style={{ backgroundColor: theme.primaryColor }}
              >
                Entrar
              </button>
            </form>
          </div>
          <div className="text-gray-500 text-sm mt-4 text-center">
             Ambiente seguro: {activeClient.name}
          </div>
        </div>
      </div>
    </div>
  );

  const renderView = () => {
    switch (view.type) {
      case 'LOGIN':
        return <LoginView />;
      case 'HOME':
        return (
          <HomeView 
            courses={courses} 
            onCourseSelect={(id) => setView({ type: 'PLAYER', courseId: id })}
            theme={theme}
          />
        );
      case 'PATHS':
        return (
          <PathsView 
            paths={paths}
            courses={courses}
            onCourseSelect={(id) => setView({ type: 'PLAYER', courseId: id })}
            theme={theme}
          />
        );
      case 'MY_LIST':
        return (
          <MyListView 
             courses={courses}
             user={user!}
             onCourseSelect={(id) => setView({ type: 'PLAYER', courseId: id })}
          />
        )
      case 'PROFILE':
        return (
          <ProfileView 
            user={user!}
            courses={courses}
            onCourseSelect={(id) => setView({ type: 'PLAYER', courseId: id })}
            theme={theme}
          />
        );
      case 'PLAYER':
        const course = courses.find(c => c.id === view.courseId);
        if (!course) return <div>Curso não encontrado</div>;
        return (
          <PlayerView 
            course={course} 
            initialLessonId={view.lessonId}
            onBack={() => setView({ type: 'HOME' })}
            onComplete={handleLessonComplete}
          />
        );
      case 'ADMIN':
        if (user?.role !== 'ADMIN' && !originalAdminUser) return null;
        return (
          <AdminDashboard 
            users={users} 
            courses={courses}
            paths={paths}
            onUpdateCourses={handleUpdateCourses}
            onUpdateUsers={handleUpdateUsers}
            onUpdatePaths={handleUpdatePaths}
            theme={theme}
            onUpdateTheme={handleUpdateTheme}
            onSpyUser={handleSpyUser}
          />
        );
      default:
        return <LoginView />;
    }
  };

  return (
    <div 
      className="min-h-screen font-sans selection:bg-red-900 selection:text-white"
      style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}
    >
      {view.type !== 'LOGIN' && view.type !== 'PLAYER' && (
        <Navbar 
          user={user} 
          setView={setView} 
          onLogout={() => {
            setUser(null);
            setView({ type: 'LOGIN' });
          }}
          theme={theme}
          isSpying={!!originalAdminUser}
          onStopSpying={handleStopSpying}
        />
      )}
      
      {renderView()}
    </div>
  );
};

export default App;
