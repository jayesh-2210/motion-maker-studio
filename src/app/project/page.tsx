'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Project } from '@/types/project';
import { projectService } from '@/services/projectService';
import EditorView from '@/components/editor/EditorView';

function ProjectEditorContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) {
            router.push('/projects');
            return;
        }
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

export default function ProjectEditorPage() {
    return (
        <Suspense fallback={
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 'calc(100vh - var(--header-height))',
                color: 'var(--text-muted)',
            }}>
                Loading project...
            </div>
        }>
            <ProjectEditorContent />
        </Suspense>
    );
}
