'use client';

import React, { useState, useMemo } from 'react';
import { Plus, Search, Clapperboard } from 'lucide-react';
import { useProjects } from '@/contexts/ProjectContext';
import { SORT_OPTIONS } from '@/utils/constants';
import ProjectCard from '@/components/dashboard/ProjectCard';
import CreateProjectWizard from '@/components/wizard/CreateProjectWizard';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function ProjectsPage() {
    const { state } = useProjects();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('recent');
    const [showWizard, setShowWizard] = useState(false);

    const filteredProjects = useMemo(() => {
        let projects = [...state.projects];

        // Filter by search
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            projects = projects.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }

        // Sort
        switch (sortBy) {
            case 'oldest':
                projects.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
                break;
            case 'alpha':
                projects.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'recent':
            default:
                projects.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        }

        return projects;
    }, [state.projects, searchQuery, sortBy]);

    if (state.isLoading) {
        return (
            <div className={styles.page}>
                <div className={styles.topBar}>
                    <h1 className={styles.title}>Projects</h1>
                </div>
                <div className={styles.skeletonGrid}>
                    {[1, 2, 3].map(i => (
                        <div key={i} className={styles.skeletonCard}>
                            <div className={`${styles.skeletonThumb} skeleton`} />
                            <div className={styles.skeletonBody}>
                                <div className={`${styles.skeletonLine} ${styles.w70} skeleton`} />
                                <div className={`${styles.skeletonLine} ${styles.w90} skeleton`} />
                                <div className={`${styles.skeletonLine} ${styles.w50} skeleton`} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.topBar}>
                <h1 className={styles.title}>Projects</h1>
                <div className={styles.controls}>
                    <div className={styles.searchWrapper}>
                        <Search size={16} className={styles.searchIcon} />
                        <input
                            className={styles.searchInput}
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className={styles.sortSelect}
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                    >
                        {SORT_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                    <Button variant="primary" onClick={() => setShowWizard(true)}>
                        <Plus size={16} /> New Project
                    </Button>
                </div>
            </div>

            {filteredProjects.length > 0 ? (
                <div className={styles.grid}>
                    {filteredProjects.map((project, i) => (
                        <div key={project.id} style={{ animationDelay: `${i * 50}ms` }} className="animate-fadeInUp">
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.empty}>
                    <Clapperboard size={64} className={styles.emptyIcon} />
                    <h2 className={styles.emptyTitle}>
                        {searchQuery ? 'No projects found' : 'No projects yet'}
                    </h2>
                    <p className={styles.emptyDesc}>
                        {searchQuery
                            ? `No projects match "${searchQuery}". Try a different search.`
                            : 'Create your first project to start bringing your stories to life.'
                        }
                    </p>
                    {!searchQuery && (
                        <Button variant="primary" size="lg" onClick={() => setShowWizard(true)}>
                            <Plus size={18} /> Create Your First Project
                        </Button>
                    )}
                </div>
            )}

            <CreateProjectWizard isOpen={showWizard} onClose={() => setShowWizard(false)} />
        </div>
    );
}
