export interface ServiceCard {
  id: number;
  title: string;
  description: string;
  iconName: string;
  color: "cyan" | "purple";
}

export interface ProjectCard {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  imageAlt: string;
  imageUrl?: string;
  externalUrl?: string;
  buttonText?: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: string;
  color: "cyan" | "purple";
}

export interface WorkflowStep {
  id: string;
  type: string;
  label: string;
  description: string;
}

export interface GeneratedWorkflow {
  title: string;
  trigger: string;
  steps: WorkflowStep[];
  tags: string[];
  pipelineStages: string[];
  pythonScriptTitle: string;
  pythonScriptDesc: string;
  pythonScriptCode: string;
}
