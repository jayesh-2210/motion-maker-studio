'use client';

import { StylePreset } from '@/types/project';
import { storageService } from './storageService';
import { STORAGE_KEYS } from '@/utils/constants';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export const styleService = {
    getAll(): StylePreset[] {
        return storageService.get<StylePreset[]>(STORAGE_KEYS.STYLES) || [];
    },

    getById(id: string): StylePreset | undefined {
        return this.getAll().find(s => s.id === id);
    },

    create(data: Omit<StylePreset, 'id' | 'createdAt' | 'updatedAt'>): StylePreset {
        const styles = this.getAll();
        const now = new Date().toISOString();
        const style: StylePreset = {
            ...data,
            id: generateId(),
            createdAt: now,
            updatedAt: now,
        };
        styles.unshift(style);
        storageService.set(STORAGE_KEYS.STYLES, styles);
        return style;
    },

    update(id: string, data: Partial<StylePreset>): StylePreset | undefined {
        const styles = this.getAll();
        const index = styles.findIndex(s => s.id === id);
        if (index === -1) return undefined;
        styles[index] = { ...styles[index], ...data, updatedAt: new Date().toISOString() };
        storageService.set(STORAGE_KEYS.STYLES, styles);
        return styles[index];
    },

    delete(id: string): void {
        const styles = this.getAll().filter(s => s.id !== id);
        storageService.set(STORAGE_KEYS.STYLES, styles);
    },

    duplicate(id: string): StylePreset | undefined {
        const style = this.getById(id);
        if (!style) return undefined;
        const now = new Date().toISOString();
        const newStyle: StylePreset = {
            ...JSON.parse(JSON.stringify(style)),
            id: generateId(),
            name: `${style.name} (Copy)`,
            createdAt: now,
            updatedAt: now,
        };
        const styles = this.getAll();
        styles.unshift(newStyle);
        storageService.set(STORAGE_KEYS.STYLES, styles);
        return newStyle;
    },
};
