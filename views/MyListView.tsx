
import React from 'react';
import { Course, User } from '../types';
import { CourseCard } from '../components/CourseCard';
import { PlusCircle, Bookmark } from 'lucide-react';

interface MyListViewProps {
  courses: Course[];
  user: User;
  onCourseSelect: (id: string) => void;
}

export const MyListView: React.FC<MyListViewProps> = ({ courses, user, onCourseSelect }) => {
  const myListIds = user.myList || [];
  const myListCourses = courses.filter(c => myListIds.includes(c.id));

  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-20 animate-fade-in">
      <div className="mb-8 flex items-center gap-3">
        <Bookmark className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold text-white">Minha Lista</h1>
      </div>
      
      {myListCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {myListCourses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onClick={onCourseSelect} 
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-gray-500 bg-[#1f1f1f]/50 rounded-xl border border-gray-800 border-dashed">
          <PlusCircle className="w-16 h-16 mb-4 opacity-30" />
          <h2 className="text-xl font-bold mb-2 text-gray-400">Sua lista está vazia</h2>
          <p className="max-w-md text-center">Adicione cursos à sua lista clicando no ícone "+" nos cartões de curso para assisti-los mais tarde.</p>
        </div>
      )}
    </div>
  );
};
