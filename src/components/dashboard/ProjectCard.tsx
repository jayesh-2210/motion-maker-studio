'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FileVideo, MoreHorizontal, Copy, Trash2, Edit3 } from 'lucide-react';
import { Project } from '@/types/project';
import { projectService } from '@/services/projectService';
import { useProjects } from '@/contexts/ProjectContext';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const router = useRouter();
    const { refreshProjects } = useProjects();
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setShowMenu(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleClick = () => {
        router.push(`/project?id=${project.id}`);
    };

    const handleMenuClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    const handleDuplicate = (e: React.MouseEvent) => {
        e.stopPropagation();
        projectService.duplicate(project.id);
        refreshProjects();
        setShowMenu(false);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        projectService.delete(project.id);
        refreshProjects();
        setShowMenu(false);
    };

    const formattedDate = new Date(project.createdAt).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    });

    return (
        <div className={styles.card} onClick={handleClick}>
            <div className={styles.thumbnail}>
                {project.thumbnailUrl ? (
                    <img src={project.thumbnailUrl} alt={project.title} className={styles.thumbnailImage} />
                ) : (
                    <FileVideo size={40} className={styles.thumbnailIcon} />
                )}
                <div className={styles.menu} ref={menuRef}>
                    <button className={styles.menuBtn} onClick={handleMenuClick}>
                        <MoreHorizontal size={16} />
                    </button>
                    {showMenu && (
                        <div className={styles.dropdown}>
                            <button className={styles.dropdownItem}>
                                <Edit3 size={14} /> Rename
                            </button>
                            <button className={styles.dropdownItem} onClick={handleDuplicate}>
                                <Copy size={14} /> Duplicate
                            </button>
                            <button className={`${styles.dropdownItem} ${styles.dropdownItemDanger}`} onClick={handleDelete}>
                                <Trash2 size={14} /> Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>
                    {project.description || `Project created from script`}
                </p>
                <div className={styles.footer}>
                    <span className={styles.date}>Created {formattedDate}</span>
                    <span className={styles.badge}>Scenarios: {project.scenarios}</span>
                </div>
            </div>
        </div>
    );
}
