
export enum ContentType {
  VIDEO = 'VIDEO',
  SCORM = 'SCORM',
  PDF = 'PDF',
  QUIZ = 'QUIZ',
  HTML5 = 'HTML5'
}

export interface ThemeConfig {
  appName: string;
  primaryColor: string; // Brand color (Buttons, Highlights)
  backgroundColor: string; // Main background
  headerColor: string; // Navbar background
  textColor: string;
  logoUrl: string; // URL for the logo image
  loginLogoUrl?: string; // Specific logo for login screen
  loginBackgroundUrl?: string; // Background image for login screen
  fontFamily: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  avatar: string;
  xp: number;
  level: number;
  // Corporate Fields
  jobTitle?: string;
  department?: string;
  manager?: string;
  myList?: string[]; // Array of Course IDs
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g., "10 min"
  type: ContentType;
  url?: string; // Video URL, PDF URL, SCORM Entry point
  content?: string; // For HTML/Text content
  quizData?: QuizQuestion[]; // For Quiz type
  completed: boolean;
  description?: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  coverImage: string;
  author: string;
  progress: number; // 0-100
  modules: Module[];
  category: string;
  tags: string[];
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  courses: string[]; // Array of Course IDs
  coverImage: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Client {
  id: string;
  name: string;
  subdomain: string; // e.g. 'cocacola'
  theme: ThemeConfig;
  users: User[];
  courses: Course[];
  paths: LearningPath[];
}

export type ViewState = 
  | { type: 'LOGIN' }
  | { type: 'HOME' }
  | { type: 'PLAYER'; courseId: string; lessonId?: string }
  | { type: 'ADMIN' }
  | { type: 'PATHS' }
  | { type: 'PROFILE' }
  | { type: 'MY_LIST' };
