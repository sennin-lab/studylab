export type ClassId = 'math' | 'eng' | 'jp' | 'sci' | 'soc';

export interface ClassInfo {
  id: ClassId;
  name: string;
  section: string;
  teacher: string;
  room: string;
  color: string;
}

export interface Attachment {
  id: string;
  name: string;
  kind: 'pdf' | 'image';
}

export interface Post {
  id: number;
  classId: ClassId;
  author: string;
  date: string;
  title: string;
  body: string;
  attachments: Attachment[];
}

export interface Assignment {
  id: number;
  classId: ClassId;
  title: string;
  date: string;
  time: string;
  status: 'pending' | 'submitted';
}

export interface Task {
  id: number;
  title: string;
  date: string;
  time: string;
  done: boolean;
  classId: ClassId | 'none';
}

export interface Material {
  id: number;
  classId: ClassId;
  title: string;
  progress: number;
  question: string;
  options: string[];
}

export interface TimetableRow {
  period: string;
  time: string;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
}

export type Tool = 'pen' | 'highlighter' | 'eraser';

export interface Stroke {
  tool: Tool;
  color: string;
  width: number;
  points: [number, number][];
}
