'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Mic, Plus } from 'lucide-react';
import { LipSyncProject } from '@/types/project';
import { LIPSYNC_STATUS_OPTIONS } from '@/utils/constants';
import { lipSyncService } from '@/services/lipSyncService';
import LipSyncCard from '@/components/lipsync/LipSyncCard';
import CreateLipSyncModal from '@/components/lipsync/CreateLipSyncModal';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function LipSyncPage() {
    const [projects, setProjects] = useState<LipSyncProject[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<LipSyncProject | null>(null);

    useEffect(() => {
        setProjects(lipSyncService.getAll());
    }, []);

    const filtered = useMemo(() => {
        return projects.filter(p => {
            const matchesSearch =
                !searchQuery ||
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.characterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.dialogueText.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [projects, searchQuery, statusFilter]);

    const handleCreate = useCallback((data: Omit<LipSyncProject, 'id' | 'createdAt' | 'updatedAt'>) => {
        if (editingProject) {
            lipSyncService.update(editingProject.id, data);
        } else {
            lipSyncService.create(data);
        }
        setProjects(lipSyncService.getAll());
        setEditingProject(null);
    }, [editingProject]);

    const handleEdit = useCallback((project: LipSyncProject) => {
        setEditingProject(project);
        setIsModalOpen(true);
    }, []);

    const handleDuplicate = useCallback((id: string) => {
        lipSyncService.duplicate(id);
        setProjects(lipSyncService.getAll());
    }, []);

    const handleDelete = useCallback((id: string) => {
        lipSyncService.delete(id);
        setProjects(lipSyncService.getAll());
    }, []);

    const openCreate = () => {
        setEditingProject(null);
        setIsModalOpen(true);
    };

    return (
        <div className={styles.page}>
            {/* Top bar */}
            <div className={styles.topBar}>
                <h1 className={styles.title}>
                    LipSync
                    {projects.length > 0 && <span className={styles.count}>({projects.length})</span>}
                </h1>
                <div className={styles.controls}>
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                    <select
                        className={styles.filterSelect}
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        {LIPSYNC_STATUS_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                    <Button variant="primary" onClick={openCreate}>
                        <Plus size={16} /> New LipSync
                    </Button>
                </div>
            </div>

            {/* Grid or empty state */}
            {filtered.length > 0 ? (
                <div className={styles.grid}>
                    {filtered.map((project, i) => (
                        <div
                            key={project.id}
                            className={styles.gridItem}
                            style={{ animationDelay: `${i * 60}ms` }}
                        >
                            <LipSyncCard
                                project={project}
                                onEdit={handleEdit}
                                onDuplicate={handleDuplicate}
                                onDelete={handleDelete}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <Mic size={64} className={styles.emptyIcon} />
                    <h2 className={styles.emptyTitle}>LipSync Studio</h2>
                    <p className={styles.emptyDescription}>
                        Synchronize character lip movements with audio dialogue.
                        Upload audio tracks and generate matching lip animations for your characters.
                    </p>
                    <Button variant="primary" size="lg" onClick={openCreate}>
                        <Plus size={18} /> Create LipSync Project
                    </Button>
                </div>
            )}

            {/* Modal */}
            <CreateLipSyncModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingProject(null); }}
                onSave={handleCreate}
                editingProject={editingProject}
            />
        </div>
    );
}
