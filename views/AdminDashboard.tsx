
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Course, ContentType, ThemeConfig, LearningPath, QuizQuestion, Lesson } from '../types';
import { 
  Users, BookOpen, Award, TrendingUp, LayoutDashboard, 
  Map, Settings, Plus, Trash2, Edit, ChevronRight, Save, Video, FileText, 
  Box, UploadCloud, Link, Palette, Image as ImageIcon, CheckCircle, Eye, Monitor
} from 'lucide-react';

interface AdminDashboardProps {
  users: User[];
  courses: Course[];
  paths: LearningPath[];
  theme: ThemeConfig;
  onUpdateUsers: (users: User[]) => void;
  onUpdateCourses: (courses: Course[]) => void;
  onUpdatePaths: (paths: LearningPath[]) => void;
  onUpdateTheme: (theme: ThemeConfig) => void;
  onSpyUser: (user: User) => void;
}

type AdminTab = 'DASHBOARD' | 'COURSES' | 'PATHS' | 'USERS' | 'SETTINGS';

// --- SUB-COMPONENTS ---

interface LessonEditorProps {
  lesson: Lesson;
  onUpdate: (updates: Partial<Lesson>) => void;
}

const LessonEditor: React.FC<LessonEditorProps> = ({ lesson, onUpdate }) => {
  const [localQuizQuestion, setLocalQuizQuestion] = useState<Partial<QuizQuestion>>({ text: '', options: ['', '', '', ''], correctOptionIndex: 0 });

  const addQuestion = () => {
    if (!localQuizQuestion.text) return;
    const newQuestion: QuizQuestion = {
      id: Date.now().toString(),
      text: localQuizQuestion.text || '',
      options: localQuizQuestion.options as string[],
      correctOptionIndex: localQuizQuestion.correctOptionIndex || 0
    };
    const currentQuestions = lesson.quizData || [];
    onUpdate({ quizData: [...currentQuestions, newQuestion] });
    setLocalQuizQuestion({ text: '', options: ['', '', '', ''], correctOptionIndex: 0 });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = URL.createObjectURL(file);
      onUpdate({ url: fakeUrl });
    }
  };

  return (
    <div className="mt-2 p-3 bg-black/20 rounded border border-gray-700 space-y-3">
      {/* Content Type Selector */}
      <div className="flex gap-2 mb-2">
         {Object.values(ContentType).map(type => (
           <button
              key={type}
              onClick={() => onUpdate({ type })}
              className={`text-xs px-2 py-1 rounded border ${lesson.type === type ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-600 text-gray-400'}`}
           >
             {type}
           </button>
         ))}
      </div>

      {/* Specific Editors based on Type */}
      {lesson.type === ContentType.VIDEO && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 font-semibold">Fonte do Vídeo</p>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Cole a URL do YouTube/Vimeo" 
              className="flex-1 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-white"
              value={lesson.url || ''}
              onChange={(e) => onUpdate({ url: e.target.value })}
            />
            <label className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
               <UploadCloud className="w-3 h-3" /> Upload
               <input type="file" className="hidden" accept="video/*" onChange={handleFileChange} />
            </label>
          </div>
          {lesson.url && <p className="text-green-500 text-xs flex items-center gap-1"><Link className="w-3 h-3"/> Mídia vinculada</p>}
        </div>
      )}

      {(lesson.type === ContentType.PDF || lesson.type === ContentType.SCORM) && (
        <div className="space-y-2">
          <div className="border-2 border-dashed border-gray-700 rounded p-4 text-center hover:border-blue-500 transition cursor-pointer relative">
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer"
              accept={lesson.type === ContentType.PDF ? ".pdf" : ".zip"}
              onChange={handleFileChange}
            />
            <UploadCloud className="w-6 h-6 mx-auto text-gray-500 mb-2" />
            <p className="text-xs text-gray-400">Clique para fazer upload do {lesson.type === ContentType.PDF ? 'PDF' : 'pacote SCORM (.zip)'}</p>
          </div>
          {lesson.url && <p className="text-green-500 text-xs text-center">Arquivo carregado com sucesso.</p>}
        </div>
      )}

      {lesson.type === ContentType.QUIZ && (
        <div className="space-y-3 border-t border-gray-700 pt-2">
          <h5 className="text-xs font-bold text-gray-300">Construtor de Quiz</h5>
          <div className="space-y-1">
            {lesson.quizData?.map((q, idx) => (
              <div key={q.id} className="flex justify-between bg-gray-800 p-2 rounded text-xs">
                 <span>{idx + 1}. {q.text}</span>
                 <button onClick={() => {
                   const newData = lesson.quizData?.filter(item => item.id !== q.id);
                   onUpdate({ quizData: newData });
                 }}><Trash2 className="w-3 h-3 text-red-500"/></button>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-800/50 p-2 rounded space-y-2">
             <input 
                placeholder="Enunciado da pergunta" 
                className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-white"
                value={localQuizQuestion.text}
                onChange={e => setLocalQuizQuestion({...localQuizQuestion, text: e.target.value})}
             />
             <div className="grid grid-cols-2 gap-2">
               {localQuizQuestion.options?.map((opt, i) => (
                 <div key={i} className="flex items-center gap-1">
                   <input 
                      type="radio" 
                      name="correct" 
                      checked={localQuizQuestion.correctOptionIndex === i}
                      onChange={() => setLocalQuizQuestion({...localQuizQuestion, correctOptionIndex: i})}
                   />
                   <input 
                      placeholder={`Opção ${i+1}`}
                      className="flex-1 bg-gray-900 border border-gray-700 rounded px-1 py-0.5 text-xs text-white"
                      value={opt}
                      onChange={e => {
                        const newOpts = [...(localQuizQuestion.options as string[])];
                        newOpts[i] = e.target.value;
                        setLocalQuizQuestion({...localQuizQuestion, options: newOpts});
                      }}
                   />
                 </div>
               ))}
             </div>
             <button onClick={addQuestion} className="w-full bg-green-600 text-white text-xs py-1 rounded hover:bg-green-500">Adicionar Pergunta</button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- HELPER: IMAGE RESIZER ---
const resizeImage = (file: File, maxWidth = 800, maxHeight = 600): Promise<string> => {
  return new Promise((resolve) => {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(img.src);

      let width = img.width;
      let height = img.height;

      // Maintain aspect ratio
      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL(file.type));
    };
  });
};

// --- MAIN COMPONENT ---

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  users, courses, paths, theme, onUpdateUsers, onUpdateCourses, onUpdatePaths, onUpdateTheme, onSpyUser
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('DASHBOARD');
  const [showToast, setShowToast] = useState<{message: string, type: 'success'|'error'} | null>(null);
  
  // --- STATE FOR MODALS & FORMS ---
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  // New path state
  const [isPathModalOpen, setIsPathModalOpen] = useState(false);
  const [newPath, setNewPath] = useState<Partial<LearningPath>>({ title: '', description: '', courses: [] });

  // Form States
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'USER' });
  const [newCourse, setNewCourse] = useState<Partial<Course>>({
    title: '', description: '', category: '', coverImage: 'https://picsum.photos/1920/1080', modules: []
  });
  const [selectedPathForCourse, setSelectedPathForCourse] = useState<string>(''); // Link course to path

  // --- HELPERS ---

  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    setShowToast({ message, type });
    setTimeout(() => setShowToast(null), 3000);
  };
  
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        // Larger constraint for navbar logo (approx 250px on smaller side usually implies higher res source)
        const resizedUrl = await resizeImage(file, 800, 250);
        onUpdateTheme({...theme, logoUrl: resizedUrl});
        triggerToast(`Logo principal carregado!`, 'success');
      } catch (err) {
        triggerToast("Erro ao processar imagem", "error");
      }
    }
  };

  const handleLoginLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        // Larger constraint for login logo (500px on smaller side)
        const resizedUrl = await resizeImage(file, 1000, 500);
        onUpdateTheme({...theme, loginLogoUrl: resizedUrl});
        triggerToast(`Logo de login carregado!`, 'success');
      } catch (err) {
        triggerToast("Erro ao processar imagem", "error");
      }
    }
  };

  const handleLoginBackgroundUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const resizedUrl = await resizeImage(file, 1920, 1080);
        onUpdateTheme({...theme, loginBackgroundUrl: resizedUrl});
        triggerToast(`Fundo de login carregado!`, 'success');
      } catch (err) {
        triggerToast("Erro ao processar imagem", "error");
      }
    }
  };

  const updateLesson = (courseId: string, moduleId: string, lessonId: string, updates: Partial<Lesson>) => {
    const updatedCourses = courses.map(c => {
      if (c.id !== courseId) return c;
      return {
        ...c,
        modules: c.modules.map(m => {
          if (m.id !== moduleId) return m;
          return {
            ...m,
            lessons: m.lessons.map(l => l.id === lessonId ? { ...l, ...updates } : l)
          };
        })
      };
    });
    onUpdateCourses(updatedCourses);
  };

  const handleSaveContent = () => {
    triggerToast("Conteúdo e alterações salvas com sucesso!", 'success');
  };

  // --- HANDLERS ---

  const handleAddUser = () => {
    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role as 'ADMIN' | 'USER',
      avatar: `https://ui-avatars.com/api/?name=${newUser.name}&background=random`,
      xp: 0,
      level: 1
    };
    onUpdateUsers([...users, user]);
    setIsUserModalOpen(false);
    setNewUser({ name: '', email: '', role: 'USER' });
    triggerToast("Usuário adicionado com sucesso!");
  };

  const handleCreateCourse = () => {
    const courseId = Date.now().toString();
    const course: Course = {
      id: courseId,
      title: newCourse.title || 'Novo Curso',
      description: newCourse.description || '',
      thumbnail: 'https://picsum.photos/400/225',
      coverImage: newCourse.coverImage || '',
      author: 'Admin',
      progress: 0,
      modules: [],
      category: newCourse.category || 'Geral',
      tags: ['Novo']
    };
    onUpdateCourses([...courses, course]);

    // Handle Link to Path
    if (selectedPathForCourse) {
      const updatedPaths = paths.map(p => {
        if (p.id === selectedPathForCourse) {
          return { ...p, courses: [...p.courses, courseId] };
        }
        return p;
      });
      onUpdatePaths(updatedPaths);
    }

    setIsCourseModalOpen(false);
    setEditingCourseId(course.id); // Go straight to edit mode
    setSelectedPathForCourse(''); // Reset
  };

  const handleCreatePath = () => {
    const path: LearningPath = {
      id: Date.now().toString(),
      title: newPath.title || 'Nova Trilha',
      description: newPath.description || '',
      courses: newPath.courses || [],
      coverImage: 'https://picsum.photos/400/225'
    };
    onUpdatePaths([...paths, path]);
    setIsPathModalOpen(false);
    setNewPath({ title: '', description: '', courses: [] });
    triggerToast("Trilha criada com sucesso!");
  };

  const handleAddModule = (courseId: string) => {
    const updatedCourses = courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          modules: [...c.modules, { 
            id: Date.now().toString(), 
            title: 'Novo Módulo', 
            lessons: [] 
          }]
        };
      }
      return c;
    });
    onUpdateCourses(updatedCourses);
  };

  const handleAddLesson = (courseId: string, moduleId: string) => {
    const updatedCourses = courses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          modules: c.modules.map(m => {
            if (m.id === moduleId) {
              return {
                ...m,
                lessons: [...m.lessons, {
                  id: Date.now().toString(),
                  title: 'Nova Lição',
                  type: ContentType.VIDEO,
                  duration: '5 min',
                  completed: false
                }]
              };
            }
            return m;
          })
        };
      }
      return c;
    });
    onUpdateCourses(updatedCourses);
  };

  // --- RENDER HELPERS ---

  const renderSidebar = () => (
    <div className="w-64 bg-black border-r border-gray-800 fixed h-full pt-20 flex flex-col z-40">
      <div className="px-4 mb-6">
        <h2 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Gestão</h2>
      </div>
      <nav className="flex-1 space-y-1">
        {[
          { id: 'DASHBOARD', icon: LayoutDashboard, label: 'Dashboard' },
          { id: 'COURSES', icon: BookOpen, label: 'Cursos e Conteúdo' },
          { id: 'PATHS', icon: Map, label: 'Trilhas' },
          { id: 'USERS', icon: Users, label: 'Usuários' },
          { id: 'SETTINGS', icon: Settings, label: 'Aparência & Config' },
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id as AdminTab)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition ${activeTab === item.id ? 'bg-white/10 text-white border-r-2' : 'text-gray-400 hover:bg-gray-900 hover:text-white'}`}
            style={{ borderColor: activeTab === item.id ? theme.primaryColor : 'transparent', color: activeTab === item.id ? theme.primaryColor : undefined }}
          >
            <item.icon className="w-5 h-5" /> {item.label}
          </button>
        ))}
      </nav>
    </div>
  );

  const renderDashboardOverview = () => {
    const activityData = [
      { name: 'Seg', users: 400, completions: 240 },
      { name: 'Ter', users: 300, completions: 139 },
      { name: 'Qua', users: 200, completions: 980 },
      { name: 'Qui', users: 278, completions: 390 },
      { name: 'Sex', users: 189, completions: 480 },
      { name: 'Sáb', users: 239, completions: 380 },
      { name: 'Dom', users: 349, completions: 430 },
    ];

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400">Total de Usuários</p>
                <h3 className="text-2xl font-bold text-white mt-1">{users.length}</h3>
              </div>
              <div className="p-2 bg-blue-500/20 rounded text-blue-500"><Users className="w-5 h-5" /></div>
            </div>
          </div>
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400">Cursos Ativos</p>
                <h3 className="text-2xl font-bold text-white mt-1">{courses.length}</h3>
              </div>
              <div className="p-2 bg-purple-500/20 rounded text-purple-500"><BookOpen className="w-5 h-5" /></div>
            </div>
          </div>
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400">Conclusões</p>
                <h3 className="text-2xl font-bold text-white mt-1">1,240</h3>
              </div>
              <div className="p-2 bg-yellow-500/20 rounded text-yellow-500"><Award className="w-5 h-5" /></div>
            </div>
          </div>
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400">Engajamento</p>
                <h3 className="text-2xl font-bold text-white mt-1">78%</h3>
              </div>
              <div className="p-2 bg-green-500/20 rounded text-green-500"><TrendingUp className="w-5 h-5" /></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-6">Atividade Semanal</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none' }} itemStyle={{ color: '#fff' }} />
                  <Bar dataKey="users" fill={theme.primaryColor} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completions" fill="#4b5563" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCoursesTab = () => {
    if (editingCourseId) {
      const course = courses.find(c => c.id === editingCourseId);
      if (!course) return null;

      return (
        <div className="space-y-6 animate-fade-in pb-20">
          <div className="flex items-center justify-between sticky top-20 z-30 bg-[#141414] py-4 border-b border-gray-800">
             <div className="flex items-center gap-4">
               <button onClick={() => setEditingCourseId(null)} className="text-gray-400 hover:text-white">
                 <ChevronRight className="w-6 h-6 rotate-180" />
               </button>
               <div>
                 <h2 className="text-2xl font-bold">{course.title}</h2>
                 <p className="text-gray-400 text-sm">Construtor de Curso</p>
               </div>
             </div>
             <button 
                onClick={handleSaveContent}
                className="text-white px-4 py-2 rounded flex items-center gap-2 hover:scale-105 transition shadow-lg shadow-blue-500/30" 
                style={{ backgroundColor: theme.primaryColor }}
             >
               <Save className="w-4 h-4" /> Salvar Conteúdo
             </button>
          </div>

          <div className="bg-[#1f1f1f] rounded-lg border border-gray-800 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Módulos e Lições</h3>
              <button 
                onClick={() => handleAddModule(course.id)}
                className="text-sm bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded border border-gray-700 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Novo Módulo
              </button>
            </div>

            <div className="space-y-4">
              {course.modules.length === 0 && <p className="text-gray-500 italic text-center py-8">Nenhum módulo criado ainda. Comece adicionando um.</p>}
              {course.modules.map(module => (
                <div key={module.id} className="bg-black/40 border border-gray-800 rounded-lg overflow-hidden">
                  <div className="p-4 bg-gray-800/50 flex justify-between items-center">
                    <input 
                      defaultValue={module.title}
                      className="bg-transparent text-white font-semibold focus:outline-none focus:border-b border-blue-500 w-1/2"
                    />
                    <div className="flex gap-2">
                       <button 
                         onClick={() => handleAddLesson(course.id, module.id)}
                         className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded hover:bg-blue-600/40"
                       >
                         + Adicionar Lição
                       </button>
                       <button className="text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="p-4 space-y-4">
                    {module.lessons.map(lesson => (
                       <div key={lesson.id} className="border border-gray-700 rounded p-3 bg-gray-900/50">
                          <div className="flex items-center gap-3 mb-2">
                            {lesson.type === ContentType.VIDEO ? <Video className="w-4 h-4 text-blue-500" /> : 
                             lesson.type === ContentType.QUIZ ? <Award className="w-4 h-4 text-yellow-500" /> :
                             lesson.type === ContentType.SCORM ? <Box className="w-4 h-4 text-orange-500" /> :
                             <FileText className="w-4 h-4 text-gray-500" />}
                            <input 
                              defaultValue={lesson.title}
                              className="bg-transparent text-sm text-white w-full focus:outline-none font-medium"
                              placeholder="Título da Lição"
                            />
                            <button className="text-gray-600 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                          </div>
                          
                          <LessonEditor 
                            lesson={lesson} 
                            onUpdate={(updates) => updateLesson(course.id, module.id, lesson.id, updates)} 
                          />
                       </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Gerenciar Cursos</h2>
          <button 
            onClick={() => setIsCourseModalOpen(true)}
            className="text-white px-4 py-2 rounded flex items-center gap-2 hover:brightness-110 transition"
            style={{ backgroundColor: theme.primaryColor }}
          >
            <Plus className="w-4 h-4" /> Novo Curso
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div key={course.id} className="bg-[#1f1f1f] border border-gray-800 rounded-lg overflow-hidden flex flex-col group">
               <div className="relative h-40">
                 <img src={course.thumbnail} className="w-full h-full object-cover" alt="" />
                 <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                    <button 
                      onClick={() => setEditingCourseId(course.id)}
                      className="bg-white text-black px-4 py-2 rounded-full font-bold flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition"
                    >
                      <Edit className="w-4 h-4" /> Editar Conteúdo
                    </button>
                 </div>
               </div>
               <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg">{course.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{course.category} • {course.modules.length} Módulos</p>
                  <p className="text-sm text-gray-300 mt-2 line-clamp-2">{course.description}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPathsTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Trilhas de Aprendizagem</h2>
          <p className="text-gray-400 text-sm">Crie sequências de cursos para guiar os alunos.</p>
        </div>
        <button 
           onClick={() => setIsPathModalOpen(true)}
           className="text-white px-4 py-2 rounded flex items-center gap-2 hover:brightness-110 transition"
           style={{ backgroundColor: theme.primaryColor }}
        >
          <Plus className="w-4 h-4" /> Nova Trilha
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paths.length === 0 && <p className="text-gray-500 col-span-2 text-center py-8">Nenhuma trilha criada.</p>}
        {paths.map(path => (
          <div key={path.id} className="bg-[#1f1f1f] border border-gray-800 p-4 rounded-lg flex items-center gap-4">
             <div className="w-16 h-16 bg-gray-700 rounded-md overflow-hidden">
                <img src={path.coverImage} className="w-full h-full object-cover" alt="" />
             </div>
             <div>
                <h3 className="font-bold">{path.title}</h3>
                <p className="text-xs text-gray-400">{path.courses.length} Cursos vinculados</p>
             </div>
             <button className="ml-auto text-gray-500 hover:text-white"><Edit className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsersTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gestão de Usuários</h2>
        <button 
           onClick={() => setIsUserModalOpen(true)}
           className="bg-white text-black px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-200"
        >
          <Plus className="w-4 h-4" /> Novo Usuário
        </button>
      </div>
      
      <div className="bg-[#1f1f1f] rounded-lg border border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 text-gray-400 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">Nome</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Nível</th>
              <th className="px-6 py-3">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-800/50">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img src={u.avatar} className="w-8 h-8 rounded-full" alt="" />
                  <span className="font-medium">{u.name} {u.role === 'ADMIN' && <span className="ml-2 text-xs bg-red-500/20 text-red-500 px-1.5 py-0.5 rounded">ADM</span>}</span>
                </td>
                <td className="px-6 py-4 text-gray-300">{u.email}</td>
                <td className="px-6 py-4">Lvl {u.level}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="text-gray-400 hover:text-white"><Edit className="w-4 h-4" /></button>
                  {u.id !== 'u1' && ( // Prevent spying on self (assuming u1 is current admin mock)
                    <button 
                      onClick={() => onSpyUser(u)}
                      className="text-gray-400 hover:text-blue-400"
                      title="Espiar Usuário"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSettingsTab = () => {
    const templates = [
      { name: 'Streaming Dark', primary: '#E50914', bg: '#141414', header: 'rgba(0,0,0,0.9)', text: '#ffffff' },
      { name: 'Corporate Light', primary: '#2563EB', bg: '#f8fafc', header: '#1e293b', text: '#1e293b' },
      { name: 'Tech Terminal', primary: '#22c55e', bg: '#0c0c0c', header: '#000000', text: '#22c55e' },
      { name: 'Purple Dreams', primary: '#8b5cf6', bg: '#2e1065', header: '#170536', text: '#ffffff' }
    ];

    return (
      <div className="space-y-8 animate-fade-in max-w-4xl">
        <div>
          <h2 className="text-2xl font-bold mb-4">Identidade Visual</h2>
          <div className="bg-[#1f1f1f] p-6 rounded-lg border border-gray-800 space-y-6">
            
            {/* Logo Upload (Navbar) */}
            <div className="flex items-center gap-6">
              <div className="w-32 h-24 bg-gray-900 border border-gray-700 rounded-lg flex items-center justify-center overflow-hidden relative group">
                {theme.logoUrl ? (
                  <img src={theme.logoUrl} className="w-full h-full object-contain" alt="Logo Principal" />
                ) : (
                  <ImageIcon className="w-8 h-8 text-gray-600" />
                )}
                <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition">
                  <span className="text-xs text-white">Alterar</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                </label>
              </div>
              <div className="flex-1">
                 <h3 className="font-bold">Logo da Aplicação</h3>
                 <p className="text-gray-400 text-sm mb-2">Exibido na barra de navegação (Tamanho: ~250px).</p>
                 <div className="space-y-2">
                   <label className="text-xs text-gray-500">Nome da Aplicação (Texto alternativo)</label>
                   <input 
                      value={theme.appName} 
                      onChange={(e) => onUpdateTheme({...theme, appName: e.target.value})}
                      className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white" 
                   />
                 </div>
              </div>
            </div>

            {/* Login Screen Settings */}
            <div className="pt-6 border-t border-gray-800">
               <h3 className="font-bold mb-4 flex items-center gap-2">
                 <Monitor className="w-4 h-4 text-blue-500" /> Personalização da Tela de Login
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Login Logo Upload */}
                 <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Logo de Login (Grande)</span>
                    </div>
                    <div className="w-full h-32 bg-gray-900 border border-gray-700 border-dashed rounded flex items-center justify-center overflow-hidden relative group">
                       {theme.loginLogoUrl ? (
                          <img src={theme.loginLogoUrl} className="w-full h-full object-contain" alt="Logo Login" />
                       ) : (
                          <div className="text-center text-gray-500">
                             <ImageIcon className="w-6 h-6 mx-auto mb-1" />
                             <span className="text-xs">Padrão</span>
                          </div>
                       )}
                       <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition">
                          <span className="text-xs text-white">Carregar (500px)</span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleLoginLogoUpload} />
                       </label>
                    </div>
                 </div>

                 {/* Login Background Upload */}
                 <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Imagem de Fundo</span>
                    </div>
                    <div className="w-full h-32 bg-gray-900 border border-gray-700 border-dashed rounded flex items-center justify-center overflow-hidden relative group">
                       {theme.loginBackgroundUrl ? (
                          <img src={theme.loginBackgroundUrl} className="w-full h-full object-cover" alt="Background" />
                       ) : (
                          <div className="text-center text-gray-500">
                             <ImageIcon className="w-6 h-6 mx-auto mb-1" />
                             <span className="text-xs">Padrão</span>
                          </div>
                       )}
                       <label className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition">
                          <span className="text-xs text-white">Carregar (HD)</span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleLoginBackgroundUpload} />
                       </label>
                    </div>
                 </div>
               </div>
            </div>

            {/* Templates */}
            <div>
               <h3 className="font-bold mb-3 flex items-center gap-2"><Palette className="w-4 h-4" /> Templates de Cores</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {templates.map(t => (
                   <button 
                     key={t.name}
                     onClick={() => onUpdateTheme({
                       ...theme, 
                       primaryColor: t.primary,
                       backgroundColor: t.bg,
                       headerColor: t.header,
                       textColor: t.text
                     })}
                     className="group relative border border-gray-700 rounded-lg overflow-hidden hover:scale-105 transition hover:border-blue-500 text-left"
                   >
                     {/* Preview Card */}
                     <div className="h-24 relative" style={{ backgroundColor: t.bg }}>
                        <div className="h-8 w-full flex items-center px-2" style={{ backgroundColor: t.header }}>
                           {/* Render Current Logo/Name in Template Style */}
                           {theme.logoUrl ? (
                             <img src={theme.logoUrl} className="h-4 object-contain" alt="Logo" />
                           ) : (
                             <span className="text-[10px] font-bold" style={{ color: t.primary }}>
                               {theme.appName.toUpperCase()}
                             </span>
                           )}
                        </div>
                        <div className="p-2">
                           <div className="w-16 h-4 rounded mb-1 opacity-50" style={{ backgroundColor: t.primary }}></div>
                           <div className="w-full h-2 bg-gray-500/20 rounded"></div>
                        </div>
                     </div>
                     <div className="p-2 bg-gray-900">
                        <span className="text-xs font-bold text-gray-300 group-hover:text-white">{t.name}</span>
                     </div>
                     {theme.primaryColor === t.primary && theme.backgroundColor === t.bg && (
                       <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5"><CheckCircle className="w-3 h-3 text-white" /></div>
                     )}
                   </button>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white flex">
      {/* Toast */}
      {showToast && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded shadow-xl animate-fade-in-down ${showToast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {showToast.message}
        </div>
      )}

      {/* Sidebar */}
      {renderSidebar()}

      {/* Main Content */}
      <div className="pl-64 w-full">
        <div className="p-8">
          <header className="mb-8 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold">{theme.appName} Admin</h1>
              <p className="text-gray-400">Gerenciamento da plataforma</p>
            </div>
          </header>

          {activeTab === 'DASHBOARD' && renderDashboardOverview()}
          {activeTab === 'COURSES' && renderCoursesTab()}
          {activeTab === 'PATHS' && renderPathsTab()}
          {activeTab === 'USERS' && renderUsersTab()}
          {activeTab === 'SETTINGS' && renderSettingsTab()}
        </div>
      </div>

      {/* MODALS */}
      {isUserModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg w-96">
            <h3 className="text-xl font-bold mb-4">Adicionar Usuário</h3>
            <div className="space-y-3">
              <input 
                placeholder="Nome" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newUser.name}
                onChange={e => setNewUser({...newUser, name: e.target.value})}
              />
              <input 
                placeholder="Email" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newUser.email}
                onChange={e => setNewUser({...newUser, email: e.target.value})}
              />
              <select 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newUser.role}
                onChange={e => setNewUser({...newUser, role: e.target.value})}
              >
                <option value="USER">Aluno</option>
                <option value="ADMIN">Administrador</option>
              </select>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsUserModalOpen(false)} className="flex-1 py-2 rounded border border-gray-600">Cancelar</button>
                <button onClick={handleAddUser} className="flex-1 py-2 rounded bg-blue-600 hover:bg-blue-500">Salvar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCourseModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg w-96">
            <h3 className="text-xl font-bold mb-4">Novo Curso</h3>
            <div className="space-y-3">
              <input 
                placeholder="Título do Curso" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newCourse.title}
                onChange={e => setNewCourse({...newCourse, title: e.target.value})}
              />
              <input 
                placeholder="Categoria (ex: Gestão, Vendas)" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newCourse.category}
                onChange={e => setNewCourse({...newCourse, category: e.target.value})}
              />
              <textarea 
                placeholder="Descrição curta" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2 h-24"
                value={newCourse.description}
                onChange={e => setNewCourse({...newCourse, description: e.target.value})}
              />
              
              <div className="pt-2">
                <label className="text-sm text-gray-400 block mb-1">Vincular a Trilha (Opcional)</label>
                <select 
                  className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-sm text-white"
                  value={selectedPathForCourse}
                  onChange={(e) => setSelectedPathForCourse(e.target.value)}
                >
                  <option value="">Nenhuma Trilha</option>
                  {paths.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsCourseModalOpen(false)} className="flex-1 py-2 rounded border border-gray-600">Cancelar</button>
                <button onClick={handleCreateCourse} className="flex-1 py-2 rounded bg-blue-600 hover:bg-blue-500">Criar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isPathModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg w-[500px]">
            <h3 className="text-xl font-bold mb-4">Nova Trilha</h3>
            <div className="space-y-3">
              <input 
                placeholder="Título da Trilha" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2"
                value={newPath.title}
                onChange={e => setNewPath({...newPath, title: e.target.value})}
              />
              <textarea 
                placeholder="Descrição" 
                className="w-full bg-gray-900 border border-gray-700 rounded p-2 h-20"
                value={newPath.description}
                onChange={e => setNewPath({...newPath, description: e.target.value})}
              />
              <div className="space-y-1 max-h-40 overflow-y-auto border border-gray-700 rounded p-2">
                <p className="text-xs text-gray-400 mb-1">Selecionar Cursos:</p>
                {courses.map(c => (
                  <label key={c.id} className="flex items-center gap-2 text-sm p-1 hover:bg-gray-700 rounded cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={newPath.courses?.includes(c.id)}
                      onChange={(e) => {
                        const current = newPath.courses || [];
                        if (e.target.checked) setNewPath({...newPath, courses: [...current, c.id]});
                        else setNewPath({...newPath, courses: current.filter(id => id !== c.id)});
                      }}
                    />
                    {c.title}
                  </label>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsPathModalOpen(false)} className="flex-1 py-2 rounded border border-gray-600">Cancelar</button>
                <button onClick={handleCreatePath} className="flex-1 py-2 rounded bg-blue-600 hover:bg-blue-500">Salvar Trilha</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
