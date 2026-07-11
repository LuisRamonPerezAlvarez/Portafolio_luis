export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  imageUrl?: string;
  demoUrl?: string;
  codeUrl?: string;
  steamUrl?: string;
  featured: boolean;
  category?: 'web' | 'terraria';
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  level: number; // 1 to 5
  iconName: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  location: string;
}
