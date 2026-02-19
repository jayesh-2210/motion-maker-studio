'use client';

import { LipSyncProject } from '@/types/project';
import { storageService } from './storageService';
import { STORAGE_KEYS } from '@/utils/constants';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export const lipSyncService = {
    getAll(): LipSyncProject[] {
        return storageService.get<LipSyncProject[]>(STORAGE_KEYS.LIPSYNC) || [];
    },

    getById(id: string): LipSyncProject | undefined {
        return this.getAll().find(p => p.id === id);
    },

    create(data: Omit<LipSyncProject, 'id' | 'createdAt' | 'updatedAt'>): LipSyncProject {
        const projects = this.getAll();
        const now = new Date().toISOString();
        const project: LipSyncProject = {
            ...data,
            id: generateId(),
            createdAt: now,
            updatedAt: now,
        };
        projects.unshift(project);
        storageService.set(STORAGE_KEYS.LIPSYNC, projects);
        return project;
    },

    update(id: string, data: Partial<LipSyncProject>): LipSyncProject | undefined {
        const projects = this.getAll();
        const index = projects.findIndex(p => p.id === id);
        if (index === -1) return undefined;
        projects[index] = { ...projects[index], ...data, updatedAt: new Date().toISOString() };
        storageService.set(STORAGE_KEYS.LIPSYNC, projects);
        return projects[index];
    },

    delete(id: string): void {
        const projects = this.getAll().filter(p => p.id !== id);
        storageService.set(STORAGE_KEYS.LIPSYNC, projects);
    },

    duplicate(id: string): LipSyncProject | undefined {
        const project = this.getById(id);
        if (!project) return undefined;
        const now = new Date().toISOString();
        const newProject: LipSyncProject = {
            ...JSON.parse(JSON.stringify(project)),
            id: generateId(),
            name: `${project.name} (Copy)`,
            createdAt: now,
            updatedAt: now,
        };
        const projects = this.getAll();
        projects.unshift(newProject);
        storageService.set(STORAGE_KEYS.LIPSYNC, projects);
        return newProject;
    },
};
