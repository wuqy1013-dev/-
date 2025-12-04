export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface TraceStep {
  id: number;
  title: string;
  desc: string;
  icon: string;
  data: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  stats?: string[];
}
