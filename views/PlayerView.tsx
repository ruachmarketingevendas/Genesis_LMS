
import React, { useState, useEffect } from 'react';
import { Course, Lesson, ContentType } from '../types';
import { AiTutor } from '../components/AiTutor';
import { ChevronLeft, PlayCircle, FileText, HelpCircle, CheckCircle, Lock, Menu, AlertTriangle } from 'lucide-react';

interface PlayerViewProps {
  course: Course;
  initialLessonId?: string;
  onBack: () => void;
  onComplete: (courseId: string, lessonId: string) => void;
}

export const PlayerView: React.FC<PlayerViewProps> = ({ course, initialLessonId, onBack, onComplete }) => {
  // Flatten modules to find lesson
  const allLessons = course.modules.flatMap(m => m.lessons);
  const [currentLesson, setCurrentLesson] = useState<Lesson | undefined>(
    initialLessonId ? allLessons.find(l => l.id === initialLessonId) || allLessons[0] : allLessons[0]
  );
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isAiOpen, setAiOpen] = useState(false);

  // Sync currentLesson completion status with props
  useEffect(() => {
    if (currentLesson) {
      const updatedLesson = allLessons.find(l => l.id === currentLesson.id);
      if (updatedLesson && updatedLesson.completed !== currentLesson.completed) {
        setCurrentLesson(updatedLesson);
      }
    }
  }, [course, allLessons, currentLesson]);

  // Determine context string for AI based on current lesson type
  const getContextForAi = () => {
    if (!currentLesson) return "Este curso ainda não possui conteúdo.";
    return `
      Curso: ${course.title}
      Módulo Atual: ${course.modules.find(m => m.lessons.includes(currentLesson))?.title}
      Lição: ${currentLesson.title}
      Descrição: ${currentLesson.description || "Sem descrição disponível."}
      Tipo de Conteúdo: ${currentLesson.type}
    `;
  };

  const renderContent = () => {
    if (!currentLesson) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center">
          <AlertTriangle className="w-16 h-16 mb-4 text-yellow-500" />
          <h2 className="text-2xl font-bold text-white mb-2">Conteúdo Indisponível</h2>
          <p>Este curso ainda não possui aulas cadastradas.</p>
          <button 
            onClick={onBack}
            className="mt-6 px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded text-white transition"
          >
            Voltar para o Início
          </button>
        </div>
      );
    }

    switch (currentLesson.type) {
      case ContentType.VIDEO:
        return (
          <div className="w-full h-full bg-black flex items-center justify-center relative group">
            <img 
               src={`https://picsum.photos/1200/800?random=${currentLesson.id}`} 
               alt="Video Placeholder" 
               className="w-full h-full object-cover opacity-60"
            />
            <button className="absolute p-4 bg-genesis-red rounded-full hover:scale-110 transition shadow-lg shadow-red-900/50">
               <PlayCircle className="w-12 h-12 fill-white text-white" />
            </button>
            <div className="absolute bottom-8 left-8">
               <h2 className="text-2xl font-bold">{currentLesson.title}</h2>
               <p className="text-gray-300">Duração: {currentLesson.duration}</p>
            </div>
            {/* Simulating a video player UI */}
            <div className="absolute bottom-0 w-full h-1 bg-gray-600">
               <div className="w-1/3 h-full bg-red-600"></div>
            </div>
          </div>
        );
      case ContentType.PDF:
        return (
          <div className="w-full h-full bg-gray-800 flex flex-col items-center justify-center p-8 text-center">
            <FileText className="w-24 h-24 text-gray-500 mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">{currentLesson.title}</h2>
            <p className="text-gray-400 max-w-md">Este é um visualizador de PDF simulado. Em produção, aqui renderizaria o arquivo PDF.</p>
            <button className="mt-6 px-6 py-2 bg-blue-600 rounded hover:bg-blue-500 transition">Baixar PDF</button>
          </div>
        );
       case ContentType.QUIZ:
        // Use actual quiz data if available, otherwise use a fallback mock for demo purposes if user hasn't created questions
        const questions = currentLesson.quizData && currentLesson.quizData.length > 0 
          ? currentLesson.quizData 
          : [{
              id: 'mock1',
              text: 'Nenhuma pergunta cadastrada para este quiz ainda.',
              options: ['Opção A', 'Opção B'],
              correctOptionIndex: 0
            }];

        return (
          <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center p-8 overflow-y-auto">
             <div className="max-w-2xl w-full bg-gray-800 p-8 rounded-xl shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                   <h2 className="text-2xl font-bold text-white">Avaliação do Módulo</h2>
                   <span className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded text-xs font-bold">{questions.length} Questões</span>
                </div>
                
                <div className="space-y-8">
                   {questions.map((q, qIdx) => (
                     <div key={q.id} className="space-y-3">
                        <p className="text-lg font-medium">{qIdx + 1}. {q.text}</p>
                        <div className="space-y-2">
                           {q.options.map((opt, optIdx) => (
                              <button key={optIdx} className="w-full text-left p-3 rounded bg-gray-700 hover:bg-gray-600 transition border border-transparent hover:border-gray-500 text-sm">
                                 {opt}
                              </button>
                           ))}
                        </div>
                     </div>
                   ))}
                </div>

                <div className="mt-8 flex justify-end">
                   <button 
                     onClick={() => onComplete(course.id, currentLesson.id)}
                     className="bg-genesis-red px-6 py-2 rounded font-bold hover:bg-red-700 transition"
                   >
                     Enviar Respostas
                   </button>
                </div>
             </div>
          </div>
        )
      default:
        return <div className="p-10">Conteúdo não suportado na demonstração.</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#141414] overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Top Bar */}
        <div className="absolute top-0 left-0 w-full p-4 z-20 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
          <button 
            onClick={onBack}
            className="pointer-events-auto flex items-center gap-2 text-gray-300 hover:text-white bg-black/40 p-2 rounded-lg backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" /> Voltar
          </button>
          
          <div className="pointer-events-auto flex items-center gap-4">
             {currentLesson && !currentLesson.completed && (
                <button
                   onClick={() => onComplete(course.id, currentLesson.id)}
                   className="flex items-center gap-2 bg-green-600/90 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-500 transition"
                >
                   <CheckCircle className="w-4 h-4" /> Concluir
                </button>
             )}
             {currentLesson && (
                <button 
                  onClick={() => setAiOpen(!isAiOpen)}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:brightness-110 transition animate-pulse"
                >
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  Tutor IA
                </button>
             )}
          </div>
        </div>

        {/* Content Render */}
        <div className="flex-1 bg-black">
          {renderContent()}
        </div>
      </div>

      {/* Sidebar (Syllabus) */}
      <div className={`w-80 bg-[#1a1a1a] border-l border-gray-800 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full hidden'}`}>
         <div className="p-4 border-b border-gray-800">
            <h3 className="font-bold text-gray-200">Conteúdo do Curso</h3>
            <p className="text-xs text-gray-500 mt-1">{course.modules.length} Módulos • {allLessons.length} Lições</p>
         </div>
         <div className="flex-1 overflow-y-auto">
            {course.modules.length === 0 ? (
               <div className="p-4 text-sm text-gray-500 text-center">Nenhum módulo disponível.</div>
            ) : (
              course.modules.map(module => (
               <div key={module.id} className="border-b border-gray-800/50">
                  <div className="p-4 bg-gray-800/30">
                     <h4 className="text-sm font-semibold text-gray-300">{module.title}</h4>
                  </div>
                  <div>
                     {module.lessons.map(lesson => (
                        <button
                           key={lesson.id}
                           onClick={() => setCurrentLesson(lesson)}
                           className={`w-full flex items-center gap-3 p-3 text-left text-sm hover:bg-gray-800 transition border-l-2 ${currentLesson?.id === lesson.id ? 'bg-gray-800 border-genesis-red text-white' : 'border-transparent text-gray-400'}`}
                        >
                           {lesson.completed ? (
                              <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                           ) : lesson.type === ContentType.QUIZ ? (
                              <HelpCircle className="w-4 h-4 shrink-0" />
                           ) : (
                              <PlayCircle className="w-4 h-4 shrink-0" />
                           )}
                           <span className="line-clamp-1">{lesson.title}</span>
                           <span className="ml-auto text-xs opacity-60">{lesson.duration}</span>
                        </button>
                     ))}
                  </div>
               </div>
              ))
            )}
         </div>
      </div>

      {/* AI Tutor Overlay */}
      <AiTutor 
        context={getContextForAi()} 
        isOpen={isAiOpen} 
        onClose={() => setAiOpen(false)} 
      />
    </div>
  );
};
