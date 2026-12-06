import { House, UserRound, FolderCode, Layers3, ChartNoAxesColumn, FlaskConical, FileText, Mail, SquareTerminal, type LucideIcon } from 'lucide-react';

type Application = { id: string; title: string; icon: LucideIcon; description: string };

export const apps = [
  { id: 'home', title: 'Home', icon: House, description: 'Return to the desktop' },
  { id: 'about', title: 'About Me', icon: UserRound, description: 'Education and engineering interests' },
  { id: 'projects', title: 'Projects', icon: FolderCode, description: 'Explore engineering projects' },
  { id: 'tech-stack', title: 'Tech Stack', icon: Layers3, description: 'Languages and tools' },
  { id: 'coding-profile', title: 'Coding Profile', icon: ChartNoAxesColumn, description: 'Coding activity and practice' },
  { id: 'lab-notes', title: 'Lab Notes', icon: FlaskConical, description: 'Research interests and experiments' },
  { id: 'resume', title: 'Resume', icon: FileText, description: 'Professional resume' },
  { id: 'contact', title: 'Contact', icon: Mail, description: 'Professional links and email' },
  { id: 'terminal', title: 'Terminal', icon: SquareTerminal, description: 'Portfolio command interface' },
] as const satisfies readonly Application[];

export type AppId = typeof apps[number]['id'];
export type LaunchApp = (id: AppId) => void;
