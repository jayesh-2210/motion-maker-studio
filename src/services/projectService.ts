'use client';

import { Project, WizardFormData, Shot } from '@/types/project';
import { storageService } from './storageService';
import { STORAGE_KEYS } from '@/utils/constants';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export const projectService = {
    getAll(): Project[] {
        return storageService.get<Project[]>(STORAGE_KEYS.PROJECTS) || [];
    },

    getById(id: string): Project | undefined {
        const projects = this.getAll();
        return projects.find(p => p.id === id);
    },

    create(formData: WizardFormData): Project {
        const projects = this.getAll();
        const now = new Date().toISOString();
        const project: Project = {
            id: generateId(),
            title: formData.title,
            description: formData.description,
            createdAt: now,
            updatedAt: now,
            style: formData.style,
            episodes: [],
            scenarios: 1,
            shots: [],
            script: {
                id: generateId(),
                projectId: '',
                ideaPrompt: '',
                content: formData.content || '',
                scenes: [],
            },
        };
        project.script!.projectId = project.id;
        projects.unshift(project);
        storageService.set(STORAGE_KEYS.PROJECTS, projects);
        return project;
    },

    update(id: string, data: Partial<Project>): Project | undefined {
        const projects = this.getAll();
        const index = projects.findIndex(p => p.id === id);
        if (index === -1) return undefined;
        projects[index] = { ...projects[index], ...data, updatedAt: new Date().toISOString() };
        storageService.set(STORAGE_KEYS.PROJECTS, projects);
        return projects[index];
    },

    updateShots(id: string, shots: Shot[]): Project | undefined {
        return this.update(id, { shots });
    },

    updateScript(id: string, content: string): Project | undefined {
        const project = this.getById(id);
        if (!project) return undefined;
        const script = project.script || { id: generateId(), projectId: id, ideaPrompt: '', content: '', scenes: [] };
        script.content = content;
        return this.update(id, { script });
    },

    delete(id: string): void {
        const projects = this.getAll().filter(p => p.id !== id);
        storageService.set(STORAGE_KEYS.PROJECTS, projects);
    },

    duplicate(id: string): Project | undefined {
        const project = this.getById(id);
        if (!project) return undefined;
        const now = new Date().toISOString();
        const newProject: Project = {
            ...JSON.parse(JSON.stringify(project)),
            id: generateId(),
            title: `${project.title} (Copy)`,
            createdAt: now,
            updatedAt: now,
        };
        const projects = this.getAll();
        projects.unshift(newProject);
        storageService.set(STORAGE_KEYS.PROJECTS, projects);
        return newProject;
    },
};
