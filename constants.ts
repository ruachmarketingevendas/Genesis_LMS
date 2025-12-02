
import { Course, ContentType, User, Client, LearningPath } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Silva',
  email: 'alex@genesis.com',
  role: 'ADMIN',
  avatar: 'https://picsum.photos/id/64/200/200',
  xp: 750,
  level: 12,
  jobTitle: 'Gerente de Vendas',
  department: 'Comercial',
  manager: 'Carlos Diretor',
  myList: []
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Liderança e Gestão Ágil 3.0',
    description: 'Aprenda as técnicas mais modernas de gestão de equipes em ambientes de alta performance. Domine Scrum, Kanban e liderança situacional.',
    thumbnail: 'https://picsum.photos/id/1/400/225',
    coverImage: 'https://picsum.photos/id/1/1920/1080',
    author: 'Roberto Santos',
    category: 'Gestão',
    tags: ['Liderança', 'Agile', 'Soft Skills'],
    progress: 45,
    modules: [
      {
        id: 'm1',
        title: 'Fundamentos da Agilidade',
        lessons: [
          { id: 'l1', title: 'O Manifesto Ágil', duration: '12 min', type: ContentType.VIDEO, completed: true, description: 'Introdução aos 4 valores e 12 princípios do manifesto ágil.' },
          { id: 'l2', title: 'Scrum vs Kanban', duration: '15 min', type: ContentType.VIDEO, completed: true, description: 'Comparativo detalhado entre os frameworks.' },
          { id: 'l3', title: 'Quiz: Agilidade', duration: '5 min', type: ContentType.QUIZ, completed: false }
        ]
      },
      {
        id: 'm2',
        title: 'Liderança Situacional',
        lessons: [
          { id: 'l4', title: 'Estilos de Liderança', duration: '20 min', type: ContentType.VIDEO, completed: false, description: 'Como adaptar seu estilo ao nível de maturidade do liderado.' },
          { id: 'l5', title: 'Material de Apoio', duration: '5 min', type: ContentType.PDF, completed: false, description: 'E-book completo sobre Liderança Situacional.' }
        ]
      }
    ]
  },
  {
    id: 'c2',
    title: 'Inteligência Artificial para Negócios',
    description: 'Como utilizar IA Generativa para aumentar a produtividade da sua empresa.',
    thumbnail: 'https://picsum.photos/id/60/400/225',
    coverImage: 'https://picsum.photos/id/60/1920/1080',
    author: 'Carla Dias',
    category: 'Tecnologia',
    tags: ['IA', 'Inovação', 'Produtividade'],
    progress: 10,
    modules: [
       {
        id: 'm2_1',
        title: 'Introdução à IA',
        lessons: [
          { id: 'l2_1', title: 'O que é LLM?', duration: '10 min', type: ContentType.VIDEO, completed: true, description: 'Conceitos básicos de Large Language Models.' }
        ]
       }
    ]
  },
  {
    id: 'c4',
    title: 'Vendas B2B Avançadas',
    description: 'Estratégias de Spin Selling e negociação complexa.',
    thumbnail: 'https://picsum.photos/id/20/400/225',
    coverImage: 'https://picsum.photos/id/20/1920/1080',
    author: 'Marcos Vendas',
    category: 'Vendas',
    tags: ['Comercial', 'Negociação'],
    progress: 80,
    modules: []
  },
    {
    id: 'c5',
    title: 'Segurança da Informação',
    description: 'Protegendo dados sensíveis na era digital.',
    thumbnail: 'https://picsum.photos/id/96/400/225',
    coverImage: 'https://picsum.photos/id/96/1920/1080',
    author: 'Tiago Security',
    category: 'Tecnologia',
    tags: ['Security', 'Dados'],
    progress: 100,
    modules: []
  }
];

export const MOCK_USERS: User[] = [
   MOCK_USER,
   { id: 'u2', name: 'Maria Souza', email: 'maria@genesis.com', role: 'USER', avatar: 'https://picsum.photos/id/65/200/200', xp: 200, level: 3, jobTitle: 'Analista Jr', department: 'TI', manager: 'Paulo Silva' },
   { id: 'u3', name: 'João Pereira', email: 'joao@genesis.com', role: 'USER', avatar: 'https://picsum.photos/id/68/200/200', xp: 450, level: 5, jobTitle: 'Vendedor', department: 'Comercial', manager: 'Alex Silva' },
   { id: 'u4', name: 'Ana Costa', email: 'ana@genesis.com', role: 'USER', avatar: 'https://picsum.photos/id/76/200/200', xp: 890, level: 14, jobTitle: 'Coordenadora', department: 'RH', manager: 'Sofia Diretora' },
];

const mockPath: LearningPath = {
  id: 'path_1',
  title: 'Trilha de Liderança Exponencial',
  description: 'Formação completa para novos gestores, focada em liderança ágil e data-driven.',
  courses: ['c1', 'c2'], // Linking mock courses
  coverImage: 'https://picsum.photos/id/10/800/400'
};

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'client_1',
    name: 'Gênesis Demo (Netflix Style)',
    subdomain: 'demo',
    theme: {
      appName: 'Gênesis LMS',
      primaryColor: '#E50914',
      backgroundColor: '#141414',
      headerColor: 'rgba(0,0,0,0.9)',
      textColor: '#ffffff',
      logoUrl: '',
      fontFamily: 'Inter'
    },
    users: MOCK_USERS,
    courses: MOCK_COURSES,
    paths: [mockPath]
  },
  {
    id: 'client_2',
    name: 'Corp Academy (White Label)',
    subdomain: 'corp',
    theme: {
      appName: 'Corp Academy',
      primaryColor: '#2563EB', // Blue
      backgroundColor: '#f8fafc', // Light
      headerColor: '#1e293b', // Slate 800
      textColor: '#1e293b', // Slate 800
      logoUrl: '',
      fontFamily: 'Inter'
    },
    users: [MOCK_USER], // Just admin for start
    courses: [MOCK_COURSES[0], MOCK_COURSES[2]], // Subset of courses
    paths: []
  }
];
