'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MoreHorizontal, Copy, Trash2, Edit3, User } from 'lucide-react';
import { LipSyncProject } from '@/types/project';
import styles from './LipSyncCard.module.css';

interface LipSyncCardProps {
    project: LipSyncProject;
    onEdit: (project: LipSyncProject) => void;
    onDuplicate: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function LipSyncCard({ project, onEdit, onDuplicate, onDelete }: LipSyncCardProps) {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Generate pseudo-random waveform bars from project id
    const waveformBars = useMemo(() => {
        const bars: number[] = [];
        let seed = 0;
        for (let i = 0; i < project.id.length; i++) seed += project.id.charCodeAt(i);
        for (let i = 0; i < 20; i++) {
            seed = (seed * 9301 + 49297) % 233280;
            bars.push(4 + (seed / 233280) * 16);
        }
        return bars;
    }, [project.id]);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setShowMenu(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleMenuClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit(project);
        setShowMenu(false);
    };

    const handleDuplicate = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDuplicate(project.id);
        setShowMenu(false);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm(`Delete "${project.name}"?`)) {
            onDelete(project.id);
        }
        setShowMenu(false);
    };

    const formattedDate = new Date(project.createdAt).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    });

    return (
        <div className={styles.card} onClick={() => onEdit(project)}>
            {/* Thumbnail */}
            <div className={styles.thumbnail}>
                {project.characterImageUrl ? (
                    <img src={project.characterImageUrl} alt={project.characterName} className={styles.thumbnailImage} />
                ) : (
                    <User size={40} className={styles.thumbnailIcon} />
                )}

                {/* Audio waveform overlay */}
                {project.audioFileName && (
                    <div className={styles.waveform}>
                        {waveformBars.map((h, i) => (
                            <div key={i} className={styles.waveformBar} style={{ height: `${h}px` }} />
                        ))}
                    </div>
                )}
            </div>

            {/* Context menu */}
            <div className={styles.menu} ref={menuRef}>
                <button className={styles.menuBtn} onClick={handleMenuClick}>
                    <MoreHorizontal size={16} />
                </button>
                {showMenu && (
                    <div className={styles.dropdown}>
                        <button className={styles.dropdownItem} onClick={handleEdit}>
                            <Edit3 size={14} /> Edit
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

            {/* Body */}
            <div className={styles.body}>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={styles.characterName}>{project.characterName || 'No character'}</p>
                <p className={styles.dialogue}>
                    {project.dialogueText ? `"${project.dialogueText}"` : 'No dialogue text'}
                </p>
                <div className={styles.footer}>
                    <span className={styles.date}>Created {formattedDate}</span>
                    <span className={styles.badge} data-status={project.status}>
                        {project.status}
                    </span>
                </div>
            </div>
        </div>
    );
}
