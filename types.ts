export enum AppID {
  FINDER = 'finder',
  HARD_DRIVE = 'hard_drive',
  NOTEPAD = 'notepad',
  PAINT = 'paint',
  CALCULATOR = 'calculator',
  AI_ASSISTANT = 'ai_assistant',
  ALARM_CLOCK = 'alarm_clock',
  PUZZLE = 'puzzle',
  CONTROL_PANEL = 'control_panel',
}

export interface WindowState {
  id: AppID;
  title: string;
  isOpen: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size?: { width: number; height: number };
  isMinimized: boolean;
  content?: string;
  openedFileId?: string;
  openedFileName?: string;
}

export interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  initialWindowX: number;
  initialWindowY: number;
}

export interface SystemSettings {
  volume: number; // 0-7
  brightness: number; // 0-15
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: string;
  language: 'en' | 'zh' | 'ja';
}

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'document' | 'app';
  parentId: string; // 'root' for top level
  content?: string; // For documents
  appId?: AppID; // For apps
  icon?: string;
}