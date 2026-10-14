export interface ProjectItemProps {
  title: string;
  techs: string;
  linksite?: string;
  linkgithub: string;
  description?: string;
  index?: number;
  id: 'frontend' | 'mobile' | 'quantica' | 'machine';
}
