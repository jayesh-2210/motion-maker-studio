'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Copy, Trash2, Edit3, Palette } from 'lucide-react';
import { StylePreset } from '@/types/project';
import styles from './StyleCard.module.css';

interface StyleCardProps {
    style: StylePreset;
    onEdit: (style: StylePreset) => void;
    onDuplicate: (id: string) => void;
    onDelete: (id: string) => void;
}

export default function StyleCard({ style: preset, onEdit, onDuplicate, onDelete }: StyleCardProps) {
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

    const handleMenuClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit(preset);
        setShowMenu(false);
    };

    const handleDuplicate = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDuplicate(preset.id);
        setShowMenu(false);
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm(`Delete "${preset.name}"?`)) {
            onDelete(preset.id);
        }
        setShowMenu(false);
    };

    const formattedDate = new Date(preset.createdAt).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    });

    return (
        <div className={styles.card} onClick={() => onEdit(preset)}>
            {/* Colour swatch banner */}
            {preset.colorPalette.length > 0 ? (
                <div className={styles.swatchBanner}>
                    {preset.colorPalette.map((color, i) => (
                        <div
                            key={i}
                            className={styles.swatchSegment}
                            style={{ background: color }}
                        />
                    ))}
                </div>
            ) : (
                <div className={styles.emptyBanner}>
                    <Palette size={28} className={styles.emptyBannerIcon} />
                </div>
            )}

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
                <h3 className={styles.name}>{preset.name}</h3>
                <p className={styles.description}>
                    {preset.description || 'No description'}
                </p>
                <div className={styles.footer}>
                    <span className={styles.date}>Created {formattedDate}</span>
                    <span className={styles.badge} data-category={preset.category}>
                        {preset.category}
                    </span>
                </div>
            </div>
        </div>
    );
}
