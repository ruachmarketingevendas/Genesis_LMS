
import React from 'react';
import { User, ViewState, ThemeConfig } from '../types';
import { Bell, Search, Trophy, User as UserIcon, LogOut, Layout, EyeOff } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  setView: (view: ViewState) => void;
  onLogout: () => void;
  theme: ThemeConfig;
  isSpying?: boolean;
  onStopSpying?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, setView, onLogout, theme, isSpying, onStopSpying }) => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!user) return null;

  return (
    <>
      {/* Spy Mode Banner */}
      {isSpying && (
        <div className="fixed top-0 w-full z-[60] bg-red-600 text-white px-4 py-2 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2 text-sm font-bold">
            <EyeOff className="w-4 h-4" />
            MODO ESPIÃO ATIVO: Visualizando como {user.name}
          </div>
          <button 
            onClick={onStopSpying}
            className="bg-white text-red-600 px-3 py-1 rounded text-xs font-bold hover:bg-gray-100 transition"
          >
            SAIR DO MODO ESPIÃO
          </button>
        </div>
      )}

      <nav 
        className={`fixed w-full z-50 transition-colors duration-300 ${scrolled ? 'shadow-md' : ''}`}
        style={{ 
          top: isSpying ? '40px' : '0', // Push down if spying
          backgroundColor: scrolled ? theme.headerColor : 'transparent',
          background: scrolled ? undefined : `linear-gradient(to bottom, ${theme.headerColor} 0%, transparent 100%)`
        }}
      >
        <div className="px-4 md:px-12 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div 
              className="cursor-pointer"
              onClick={() => setView({ type: 'HOME' })}
            >
               {theme.logoUrl ? (
                 <img 
                    src={theme.logoUrl} 
                    alt={theme.appName} 
                    className="h-20 md:h-24 max-h-[250px] w-auto object-contain transition-all duration-300" 
                 />
               ) : (
                  <h1 
                    className="text-2xl md:text-4xl font-bold tracking-tighter"
                    style={{ color: theme.primaryColor }}
                  >
                    {theme.appName.toUpperCase()}
                  </h1>
               )}
            </div>
            <ul className="hidden md:flex gap-6 text-sm font-medium text-gray-300 items-center">
              <li className="hover:text-white cursor-pointer transition" onClick={() => setView({ type: 'HOME' })}>Início</li>
              <li className="hover:text-white cursor-pointer transition" onClick={() => setView({ type: 'MY_LIST' })}>Minha Lista</li>
              <li className="hover:text-white cursor-pointer transition" onClick={() => setView({ type: 'PATHS' })}>Trilhas</li>
              {user.role === 'ADMIN' && (
                <li 
                  className="hover:text-white cursor-pointer transition"
                  style={{ color: theme.primaryColor }}
                  onClick={() => setView({ type: 'ADMIN' })}
                >
                  Painel Admin
                </li>
              )}
            </ul>
          </div>

          <div className="flex items-center gap-6 text-white">
            <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
            
            <div className="flex items-center gap-1 text-yellow-400">
              <Trophy className="w-4 h-4" />
              <span className="text-sm font-bold">{user.level} Lvl</span>
            </div>

            <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" />

            <div className="group relative flex items-center gap-2 cursor-pointer">
              <img 
                src={user.avatar} 
                alt="Avatar" 
                className="w-8 h-8 rounded-md object-cover border border-transparent group-hover:border-white transition"
              />
              <div className="absolute top-full right-0 mt-2 w-48 bg-black/95 border border-gray-800 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-3 border-b border-gray-800">
                  <p className="text-sm font-bold">{user.name}</p>
                  <p className="text-xs text-gray-400">XP: {user.xp}/1000</p>
                </div>
                <button 
                  onClick={() => setView({ type: 'PROFILE' })}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-gray-800 transition flex items-center gap-2"
                >
                  <UserIcon className="w-4 h-4" /> Meu Perfil
                </button>
                {user.role === 'ADMIN' && (
                   <button 
                     onClick={() => setView({ type: 'ADMIN' })}
                     className="w-full text-left px-4 py-3 text-sm hover:bg-gray-800 transition flex items-center gap-2 md:hidden"
                   >
                     <Layout className="w-4 h-4" /> Painel Admin
                   </button>
                )}
                <button 
                  onClick={onLogout}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-gray-800 transition flex items-center gap-2 border-t border-gray-800"
                >
                  <LogOut className="w-4 h-4" /> Sair
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
