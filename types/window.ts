export type AppId =
  | 'about'
  | 'projects'
  | 'project-detail'
  | 'services'
  | 'skills'
  | 'resume'
  | 'contact';

export type ViewMode = 'os' | 'reader';

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  meta?: Record<string, unknown>;
}
