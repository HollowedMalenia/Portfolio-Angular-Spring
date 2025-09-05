export interface ProjectRequest {
  id?: number;
  title: string;
  description: string;
  technologies: string;
  deadline: string;
  status?: string;
  files?: File[];
}
