'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types/project';
import { projectService } from '@/services/projectService';
import EditorView from '@/components/editor/EditorView';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function ProjectEditorPage({ params }: PageProps) {
    const { id } = use(params);
    const router = useRouter();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const p = projectService.getById(id);
        if (p) {
            setProject(p);
        } else {
            router.push('/projects');
        }
        setLoading(false);
    }, [id, router]);

    const handleProjectUpdate = (updatedProject: Project) => {
        setProject(updatedProject);
    };

    if (loading || !project) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 'calc(100vh - var(--header-height))',
                color: 'var(--text-muted)',
            }}>
                Loading project...
            </div>
        );
    }

    return <EditorView project={project} onProjectUpdate={handleProjectUpdate} />;
}
