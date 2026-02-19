'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Project } from '@/types/project';
import { projectService } from '@/services/projectService';
import { storageService } from '@/services/storageService';
import { STORAGE_KEYS, DEFAULT_CREDITS } from '@/utils/constants';

interface ProjectState {
    projects: Project[];
    credits: number;
    isLoading: boolean;
}

type ProjectAction =
    | { type: 'SET_PROJECTS'; payload: Project[] }
    | { type: 'ADD_PROJECT'; payload: Project }
    | { type: 'UPDATE_PROJECT'; payload: Project }
    | { type: 'DELETE_PROJECT'; payload: string }
    | { type: 'SET_CREDITS'; payload: number }
    | { type: 'SET_LOADING'; payload: boolean };

function projectReducer(state: ProjectState, action: ProjectAction): ProjectState {
    switch (action.type) {
        case 'SET_PROJECTS':
            return { ...state, projects: action.payload, isLoading: false };
        case 'ADD_PROJECT':
            return { ...state, projects: [action.payload, ...state.projects] };
        case 'UPDATE_PROJECT':
            return {
                ...state,
                projects: state.projects.map(p =>
                    p.id === action.payload.id ? action.payload : p
                ),
            };
        case 'DELETE_PROJECT':
            return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };
        case 'SET_CREDITS':
            return { ...state, credits: action.payload };
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        default:
            return state;
    }
}

interface ProjectContextType {
    state: ProjectState;
    dispatch: React.Dispatch<ProjectAction>;
    refreshProjects: () => void;
    useCredits: (amount: number) => boolean;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(projectReducer, {
        projects: [],
        credits: DEFAULT_CREDITS,
        isLoading: true,
    });

    useEffect(() => {
        const projects = projectService.getAll();
        const credits = storageService.get<number>(STORAGE_KEYS.CREDITS) ?? DEFAULT_CREDITS;
        dispatch({ type: 'SET_PROJECTS', payload: projects });
        dispatch({ type: 'SET_CREDITS', payload: credits });
    }, []);

    const refreshProjects = () => {
        const projects = projectService.getAll();
        dispatch({ type: 'SET_PROJECTS', payload: projects });
    };

    const useCredits = (amount: number): boolean => {
        if (state.credits < amount) return false;
        const newCredits = state.credits - amount;
        dispatch({ type: 'SET_CREDITS', payload: newCredits });
        storageService.set(STORAGE_KEYS.CREDITS, newCredits);
        return true;
    };

    return (
        <ProjectContext.Provider value={{ state, dispatch, refreshProjects, useCredits }}>
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    const context = useContext(ProjectContext);
    if (!context) throw new Error('useProjects must be used within ProjectProvider');
    return context;
}
