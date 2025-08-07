export interface WindowData {
  id: string;
  title: string;
  content: React.ReactNode;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}