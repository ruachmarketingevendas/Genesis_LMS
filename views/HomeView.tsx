
import React from 'react';
import { Course, ThemeConfig } from '../types';
import { CourseCard } from '../components/CourseCard';
import { Play, Info } from 'lucide-react';

interface HomeViewProps {
  courses: Course[];
  onCourseSelect: (id: string) => void;
  theme: ThemeConfig;
}

export const HomeView: React.FC<HomeViewProps> = ({ courses, onCourseSelect, theme }) => {
  // Mock Featured Course
  const featuredCourse = courses[0];

  const categories = Array.from(new Set(courses.map(c => c.category)));

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full">
        <div className="absolute inset-0">
          <img 
            src={featuredCourse?.coverImage} 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
          <div 
             className="absolute inset-0 bg-gradient-to-t via-transparent to-transparent" 
             style={{ '--tw-gradient-from': theme.backgroundColor } as React.CSSProperties}
          />
          <div 
             className="absolute bottom-0 w-full h-32 bg-gradient-to-t"
             style={{ backgroundImage: `linear-gradient(to top, ${theme.backgroundColor}, transparent)` }}
          ></div>
        </div>
        
        <div className="absolute top-[30%] left-4 md:left-12 max-w-2xl z-10 space-y-4">
          <span 
             className="text-xs font-bold px-2 py-1 rounded border uppercase tracking-wider bg-opacity-20 bg-white"
             style={{ 
               color: theme.primaryColor, 
               borderColor: theme.primaryColor,
               backgroundColor: `${theme.primaryColor}33` // 20% opacity hex
             }}
          >
            Destaque da Semana
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg leading-tight">
            {featuredCourse?.title}
          </h1>
          <p className="text-lg text-gray-300 line-clamp-3 drop-shadow-md">
            {featuredCourse?.description}
          </p>
          <div className="flex items-center gap-4 pt-4">
            <button 
              onClick={() => onCourseSelect(featuredCourse.id)}
              className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded font-bold hover:bg-gray-200 transition"
            >
              <Play className="w-5 h-5 fill-black" />
              Continuar Aula
            </button>
            <button className="flex items-center gap-2 bg-gray-500/40 text-white px-6 py-3 rounded font-bold backdrop-blur-sm hover:bg-gray-500/60 transition">
              <Info className="w-5 h-5" />
              Mais Informações
            </button>
          </div>
        </div>
      </div>

      {/* Carousels */}
      <div className="-mt-32 relative z-20 space-y-12 px-4 md:px-12">
        {categories.map(category => (
          <div key={category}>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2 group cursor-pointer">
              {category}
              <span className="text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">Ver todos</span>
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-8 hide-scroll scroll-smooth">
              {courses.filter(c => c.category === category).map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={onCourseSelect} 
                />
              ))}
            </div>
          </div>
        ))}

        {/* Continue Watching Section */}
        <div>
           <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Continuar Assistindo</h2>
           <div className="flex gap-4 overflow-x-auto pb-8 hide-scroll">
              {courses.filter(c => c.progress > 0 && c.progress < 100).map(course => (
                 <CourseCard key={course.id} course={course} onClick={onCourseSelect} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
