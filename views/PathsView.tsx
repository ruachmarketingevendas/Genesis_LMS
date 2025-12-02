
import React from 'react';
import { LearningPath, Course, ThemeConfig } from '../types';
import { CourseCard } from '../components/CourseCard';
import { Map } from 'lucide-react';

interface PathsViewProps {
  paths: LearningPath[];
  courses: Course[];
  onCourseSelect: (id: string) => void;
  theme: ThemeConfig;
}

export const PathsView: React.FC<PathsViewProps> = ({ paths, courses, onCourseSelect, theme }) => {
  return (
    <div className="min-h-screen pt-24 px-4 md:px-12 pb-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
          <Map className="w-10 h-10 text-blue-500" />
          Trilhas de Aprendizagem
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl">
          Siga nossos caminhos estruturados para dominar uma nova habilidade do início ao fim.
        </p>
      </div>

      {paths.length === 0 ? (
        <div className="text-center py-20 bg-gray-900 rounded-xl border border-gray-800">
          <Map className="w-16 h-16 mx-auto text-gray-600 mb-4" />
          <h3 className="text-xl font-bold text-gray-400">Nenhuma trilha disponível no momento.</h3>
          <p className="text-gray-500">Volte em breve para novos conteúdos.</p>
        </div>
      ) : (
        <div className="space-y-16">
          {paths.map(path => {
            const pathCourses = courses.filter(c => path.courses.includes(c.id));
            
            return (
              <div key={path.id} className="relative group">
                <div className="flex flex-col md:flex-row gap-8 items-start mb-6">
                  <div className="w-full md:w-64 aspect-video rounded-lg overflow-hidden shadow-2xl shrink-0">
                    <img src={path.coverImage} alt={path.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{path.title}</h2>
                    <p className="text-gray-300 mb-4 max-w-2xl">{path.description}</p>
                    <div className="flex items-center gap-2 text-sm text-blue-400 font-medium">
                      <span>{pathCourses.length} Cursos</span>
                      <span>•</span>
                      <span>Trilha Completa</span>
                    </div>
                  </div>
                </div>

                {/* Course List for Path */}
                <div className="relative pl-4 md:pl-0">
                   {/* Connection Line Visual */}
                   <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-transparent md:hidden"></div>

                   <div className="flex gap-4 overflow-x-auto pb-8 hide-scroll snap-x">
                      {pathCourses.map((course, idx) => (
                         <div key={course.id} className="snap-start flex-shrink-0 relative">
                            {/* Connector Line for desktop could be added here */}
                            <div className="mb-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                              Passo {idx + 1}
                            </div>
                            <CourseCard course={course} onClick={onCourseSelect} />
                         </div>
                      ))}
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
