
import React from 'react';
import { User, Course, ThemeConfig } from '../types';
import { CourseCard } from '../components/CourseCard';
import { Trophy, Award, Briefcase, Users, Clock, BookOpen, Star } from 'lucide-react';

interface ProfileViewProps {
  user: User;
  courses: Course[];
  onCourseSelect: (id: string) => void;
  theme: ThemeConfig;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, courses, onCourseSelect, theme }) => {
  // Filter courses started by user
  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100);
  const completedCourses = courses.filter(c => c.progress === 100);
  
  // Calculate stats
  const totalStudyHours = courses.reduce((acc, c) => acc + (c.progress > 0 ? 5 : 0), 0); // Mock 5h per started course

  return (
    <div className="min-h-screen bg-[#141414] pb-20">
      {/* Header Cover */}
      <div className="h-64 relative bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#141414] to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-end md:items-center gap-6 mb-8">
          {/* Avatar */}
          <div className="relative">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-40 h-40 rounded-full border-4 border-[#141414] shadow-2xl"
            />
            <div className="absolute bottom-2 right-2 bg-yellow-500 text-black font-bold text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
               <Trophy className="w-3 h-3" /> Lvl {user.level}
            </div>
          </div>
          
          {/* User Info */}
          <div className="flex-1 mb-2">
            <h1 className="text-4xl font-bold text-white mb-1">{user.name}</h1>
            <p className="text-gray-400 text-lg flex items-center gap-2">
              {user.jobTitle || 'Colaborador'} 
              <span className="w-1 h-1 bg-gray-500 rounded-full"></span> 
              {user.department || 'Geral'}
            </p>
          </div>

          {/* XP Bar */}
          <div className="w-full md:w-64 bg-gray-800 rounded-lg p-4 border border-gray-700">
             <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>XP Atual</span>
                <span>{user.xp} / {(user.level * 1000)}</span>
             </div>
             <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                   className="h-full bg-gradient-to-r from-yellow-500 to-orange-500" 
                   style={{ width: `${(user.xp % 1000) / 10}%` }}
                ></div>
             </div>
             <p className="text-xs text-gray-500 mt-2 text-center">Faltam {1000 - (user.xp % 1000)} XP para o próximo nível</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Left Column: Stats & Info */}
           <div className="space-y-6">
              {/* Corporate Card */}
              <div className="bg-[#1f1f1f] rounded-xl p-6 border border-gray-800">
                 <h3 className="font-bold text-gray-200 mb-4 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-500" /> Dados Corporativos
                 </h3>
                 <div className="space-y-4">
                    <div>
                       <p className="text-xs text-gray-500 uppercase">Cargo</p>
                       <p className="text-white">{user.jobTitle || 'Não informado'}</p>
                    </div>
                    <div>
                       <p className="text-xs text-gray-500 uppercase">Departamento</p>
                       <p className="text-white">{user.department || 'Não informado'}</p>
                    </div>
                    <div>
                       <p className="text-xs text-gray-500 uppercase">Gestor Imediato</p>
                       <div className="flex items-center gap-2 mt-1">
                          <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs">
                             <Users className="w-3 h-3 text-gray-400" />
                          </div>
                          <p className="text-white">{user.manager || 'Não informado'}</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Stats Card */}
              <div className="bg-[#1f1f1f] rounded-xl p-6 border border-gray-800">
                 <h3 className="font-bold text-gray-200 mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" /> Estatísticas
                 </h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/40 p-3 rounded-lg text-center">
                       <Award className="w-6 h-6 text-green-500 mx-auto mb-1" />
                       <p className="text-2xl font-bold text-white">{completedCourses.length}</p>
                       <p className="text-xs text-gray-500">Conclusões</p>
                    </div>
                    <div className="bg-black/40 p-3 rounded-lg text-center">
                       <Clock className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                       <p className="text-2xl font-bold text-white">{totalStudyHours}h</p>
                       <p className="text-xs text-gray-500">Estudadas</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Right Column: Courses */}
           <div className="lg:col-span-2 space-y-8">
              {/* In Progress */}
              <div>
                 <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-400" /> Continuando
                 </h2>
                 {inProgressCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {inProgressCourses.map(course => (
                          <CourseCard key={course.id} course={course} onClick={onCourseSelect} />
                       ))}
                    </div>
                 ) : (
                    <div className="bg-[#1f1f1f] border border-gray-800 rounded-lg p-8 text-center text-gray-500">
                       Você não tem cursos em andamento no momento.
                    </div>
                 )}
              </div>

              {/* Completed History */}
              <div>
                 <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-green-400" /> Histórico de Conclusão
                 </h2>
                 {completedCourses.length > 0 ? (
                    <div className="space-y-3">
                       {completedCourses.map(course => (
                          <div key={course.id} className="bg-[#1f1f1f] border border-gray-800 p-4 rounded-lg flex items-center gap-4">
                             <img src={course.thumbnail} className="w-16 h-9 object-cover rounded" alt="" />
                             <div className="flex-1">
                                <h4 className="font-bold text-sm text-white">{course.title}</h4>
                                <p className="text-xs text-gray-400">Concluído em {new Date().toLocaleDateString()}</p>
                             </div>
                             <button className="text-xs border border-gray-600 px-3 py-1 rounded hover:bg-gray-700 transition">
                                Ver Certificado
                             </button>
                          </div>
                       ))}
                    </div>
                 ) : (
                    <p className="text-gray-500 text-sm">Nenhum curso concluído ainda.</p>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
