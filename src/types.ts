export interface StudentStats {
  name: string;
  grade: string;
  subjects: {
    name: string;
    progress: number;
    lastStudied: string;
  }[];
  recentAchievements: string[];
}

export interface CurriculumNode {
  id: string;
  label: string;
  type: 'subject' | 'topic' | 'subtopic';
  connections: string[];
}

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export const MOCK_STUDENT: StudentStats = {
  name: "Ahmed",
  grade: "Primary 6",
  subjects: [
    { name: "Mathematics", progress: 75, lastStudied: "2024-03-20" },
    { name: "Arabic", progress: 60, lastStudied: "2024-03-19" },
    { name: "Science", progress: 45, lastStudied: "2024-03-18" },
  ],
  recentAchievements: ["Algebra Master", "Science Fair Star"],
};

export const EGYPTIAN_CURRICULUM_GRAPH: CurriculumNode[] = [
  { id: 'math', label: 'Mathematics', type: 'subject', connections: ['algebra', 'geometry'] },
  { id: 'algebra', label: 'Algebra', type: 'topic', connections: ['equations', 'functions'] },
  { id: 'geometry', label: 'Geometry', type: 'topic', connections: ['shapes', 'measurement'] },
  { id: 'equations', label: 'Equations', type: 'subtopic', connections: [] },
  { id: 'functions', label: 'Functions', type: 'subtopic', connections: [] },
  { id: 'shapes', label: 'Shapes', type: 'subtopic', connections: [] },
  { id: 'measurement', label: 'Measurement', type: 'subtopic', connections: [] },
  { id: 'arabic', label: 'Arabic', type: 'subject', connections: ['grammar', 'literature'] },
  { id: 'grammar', label: 'Grammar', type: 'topic', connections: [] },
  { id: 'literature', label: 'Literature', type: 'topic', connections: [] },
];
