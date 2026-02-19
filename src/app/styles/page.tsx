'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { Plus, Search, Palette } from 'lucide-react';
import { StylePreset } from '@/types/project';
import { styleService } from '@/services/styleService';
import { STYLE_CATEGORIES } from '@/utils/constants';
import StyleCard from '@/components/styles/StyleCard';
import CreateStyleModal from '@/components/styles/CreateStyleModal';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function StylesPage() {
    const [allStyles, setAllStyles] = useState<StylePreset[]>(() => styleService.getAll());
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [editingStyle, setEditingStyle] = useState<StylePreset | null>(null);

    const refresh = useCallback(() => {
        setAllStyles(styleService.getAll());
    }, []);

    const filteredStyles = useMemo(() => {
        let result = [...allStyles];

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(s =>
                s.name.toLowerCase().includes(q) ||
                s.description.toLowerCase().includes(q) ||
                s.promptPrefix.toLowerCase().includes(q)
            );
        }

        if (categoryFilter !== 'all') {
            result = result.filter(s => s.category === categoryFilter);
        }

        return result;
    }, [allStyles, searchQuery, categoryFilter]);

    const handleCreate = () => {
        setEditingStyle(null);
        setShowModal(true);
    };

    const handleEdit = (style: StylePreset) => {
        setEditingStyle(style);
        setShowModal(true);
    };

    const handleSave = (data: Omit<StylePreset, 'id' | 'createdAt' | 'updatedAt'>) => {
        if (editingStyle) {
            styleService.update(editingStyle.id, data);
        } else {
            styleService.create(data);
        }
        refresh();
    };

    const handleDuplicate = (id: string) => {
        styleService.duplicate(id);
        refresh();
    };

    const handleDelete = (id: string) => {
        styleService.delete(id);
        refresh();
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingStyle(null);
    };

    return (
        <div className={styles.page}>
            <div className={styles.topBar}>
                <h1 className={styles.title}>
                    Styles
                    {allStyles.length > 0 && (
                        <span className={styles.count}>({allStyles.length})</span>
                    )}
                </h1>
                <div className={styles.controls}>
                    <div className={styles.searchWrapper}>
                        <Search size={16} className={styles.searchIcon} />
                        <input
                            className={styles.searchInput}
                            type="text"
                            placeholder="Search styles..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className={styles.filterSelect}
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                    >
                        {STYLE_CATEGORIES.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                    <Button variant="primary" onClick={handleCreate}>
                        <Plus size={16} /> New Style
                    </Button>
                </div>
            </div>

            {filteredStyles.length > 0 ? (
                <div className={styles.grid}>
                    {filteredStyles.map((preset, i) => (
                        <div key={preset.id} style={{ animationDelay: `${i * 50}ms` }} className="animate-fadeInUp">
                            <StyleCard
                                style={preset}
                                onEdit={handleEdit}
                                onDuplicate={handleDuplicate}
                                onDelete={handleDelete}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.empty}>
                    <Palette size={64} className={styles.emptyIcon} />
                    <h2 className={styles.emptyTitle}>
                        {searchQuery || categoryFilter !== 'all' ? 'No styles found' : 'Style Library'}
                    </h2>
                    <p className={styles.emptyDesc}>
                        {searchQuery || categoryFilter !== 'all'
                            ? 'No styles match your current filters. Try adjusting your search or category.'
                            : 'Create and manage visual styles that can be applied across all your projects. Define presets for anime, realistic, comic, and custom art styles.'
                        }
                    </p>
                    {!searchQuery && categoryFilter === 'all' && (
                        <Button variant="primary" size="lg" onClick={handleCreate}>
                            <Plus size={18} /> Create Your First Style
                        </Button>
                    )}
                </div>
            )}

            <CreateStyleModal
                isOpen={showModal}
                onClose={handleCloseModal}
                onSave={handleSave}
                editingStyle={editingStyle}
            />
        </div>
    );
}
