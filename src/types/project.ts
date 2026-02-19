export interface Project {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  style: VisualStyle;
  episodes: Episode[];
  scenarios: number;
  thumbnailUrl?: string;
  script?: Script;
  shots: Shot[];
}

export interface VisualStyle {
  preset: 'preset' | 'realistic' | 'anime' | 'comic' | 'watercolor';
  details: string;
  referenceImageUrl?: string;
}

export interface Episode {
  id: string;
  title: string;
  number: number;
  scenes: Scene[];
}

export interface Scene {
  id: string;
  number: number;
  heading: string;
  content: string;
}

export interface Script {
  id: string;
  projectId: string;
  ideaPrompt: string;
  content: string;
  scenes: Scene[];
}

export interface Shot {
  id: string;
  sceneId?: string;
  number: number;
  cameraType: string;
  location: string;
  duration: number;
  description: string;
  imageUrl?: string;
  imageStatus: 'pending' | 'generating' | 'done' | 'error';
  direction: string;
}

export interface WizardFormData {
  title: string;
  description: string;
  path: 'script' | 'storyboard' | 'blank';
  content: string;
  style: VisualStyle;
}

export type WizardStep = 'project' | 'path' | 'content' | 'style' | 'review' | 'create';

export interface StylePreset {
  id: string;
  name: string;
  category: 'realistic' | 'anime' | 'comic' | 'watercolor' | 'custom';
  description: string;
  promptPrefix: string;
  colorPalette: string[];
  referenceImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LipSyncProject {
  id: string;
  name: string;
  characterName: string;
  characterImageUrl?: string;
  audioFileName?: string;
  audioDataUrl?: string;
  dialogueText: string;
  status: 'draft' | 'processing' | 'complete' | 'error';
  duration?: number;
  createdAt: string;
  updatedAt: string;
}
