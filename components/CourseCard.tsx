import React from 'react';
import { Course } from '../types';
import { Play, Info, CheckCircle } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  return (
    <div 
      className="group relative h-40 md:h-48 min-w-[280px] md:min-w-[320px] cursor-pointer transition-transform duration-300 hover:z-30 hover:scale-105"
      onClick={() => onClick(course.id)}
    >
      <img 
        src={course.thumbnail} 
        alt={course.title}
        className="w-full h-full object-cover rounded-md shadow-lg"
      />
      
      {/* Progress Bar Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700/50 rounded-b-md overflow-hidden">
        <div 
          className="h-full bg-genesis-red" 
          style={{ width: `${course.progress}%` }}
        ></div>
      </div>

      {/* Hover Details - Simple Version */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 rounded-md">
        <h3 className="font-bold text-white text-lg drop-shadow-md">{course.title}</h3>
        <div className="flex items-center gap-2 mt-2">
          <button className="bg-white text-black p-1.5 rounded-full hover:bg-gray-200">
            <Play className="w-4 h-4 fill-black" />
          </button>
          <button className="border border-gray-400 text-white p-1.5 rounded-full hover:border-white">
            <Info className="w-4 h-4" />
          </button>
          {course.progress === 100 && (
             <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
          )}
        </div>
        <p className="text-xs text-gray-300 mt-2 line-clamp-1">{course.category} • {course.tags[0]}</p>
      </div>
    </div>
  );
};