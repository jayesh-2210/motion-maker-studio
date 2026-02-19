'use client';

import React, { useState, useCallback, useEffect } from 'react';
import {
    Bold, Italic, AlignLeft, AlignCenter,
    Sparkles, Save, ArrowUp, ArrowDown, Square,
    Clapperboard, ImagePlus, Clock
} from 'lucide-react';
import { Project, Shot } from '@/types/project';
import { projectService } from '@/services/projectService';
import { aiService } from '@/services/aiService';
import Button from '@/components/ui/Button';
import styles from './Editor.module.css';

const NAV_TABS = ['Episodes', 'Assets', 'Styles', 'Schedule', 'Budget', 'Settings', 'Library'];
const SUB_TABS = ['Storyboard', 'Timeline', 'Script', 'Directing'];

interface EditorProps {
    project: Project;
    onProjectUpdate: (project: Project) => void;
}

export default function EditorView({ project, onProjectUpdate }: EditorProps) {
    const [activeTab, setActiveTab] = useState('Script');
    const [activeSubTab, setActiveSubTab] = useState('Script');
    const [scriptContent, setScriptContent] = useState(project.script?.content || '');
    const [ideaPrompt, setIdeaPrompt] = useState(project.script?.ideaPrompt || '');
    const [shots, setShots] = useState<Shot[]>(project.shots || []);
    const [isSaving, setIsSaving] = useState(false);
    const [isGeneratingScript, setIsGeneratingScript] = useState(false);
    const [generatingImages, setGeneratingImages] = useState<Set<string>>(new Set());
    const [sceneCount, setSceneCount] = useState(0);

    useEffect(() => {
        // Count scenes from script
        const headings = scriptContent.match(/^(INT\.|EXT\.|INT\/EXT\.)/gm);
        setSceneCount(headings?.length || 0);
    }, [scriptContent]);

    const handleSave = useCallback(async () => {
        setIsSaving(true);
        const updatedProject = projectService.update(project.id, {
            script: {
                id: project.script?.id || '',
                projectId: project.id,
                ideaPrompt,
                content: scriptContent,
                scenes: [],
            },
            shots,
        });
        if (updatedProject) onProjectUpdate(updatedProject);
        await new Promise(r => setTimeout(r, 500));
        setIsSaving(false);
    }, [project, scriptContent, ideaPrompt, shots, onProjectUpdate]);

    const handleGenerateScript = useCallback(async () => {
        if (!ideaPrompt.trim()) return;
        setIsGeneratingScript(true);
        try {
            const script = await aiService.generateScript(ideaPrompt, project.style.details);
            setScriptContent(script);
        } catch (e) {
            console.error('Script generation failed:', e);
        }
        setIsGeneratingScript(false);
    }, [ideaPrompt, project.style]);

    const handleLaunchSpark = useCallback(() => {
        if (!scriptContent.trim()) return;
        const parsedShots = aiService.parseScriptToShots(scriptContent);
        setShots(parsedShots);
        // Save to project
        projectService.update(project.id, { shots: parsedShots });
    }, [scriptContent, project.id]);

    const handleGenerateShotImage = useCallback(async (shotId: string) => {
        const shot = shots.find(s => s.id === shotId);
        if (!shot) return;

        setGeneratingImages(prev => new Set(prev).add(shotId));
        setShots(prev => prev.map(s => s.id === shotId ? { ...s, imageStatus: 'generating' as const } : s));

        try {
            const imageUrl = await aiService.generateShotImage(shot, project.style);
            setShots(prev => prev.map(s =>
                s.id === shotId ? { ...s, imageUrl, imageStatus: 'done' as const } : s
            ));
        } catch {
            setShots(prev => prev.map(s =>
                s.id === shotId ? { ...s, imageStatus: 'error' as const } : s
            ));
        }

        setGeneratingImages(prev => {
            const next = new Set(prev);
            next.delete(shotId);
            return next;
        });
    }, [shots, project.style]);

    const handleGenerateAllImages = useCallback(async () => {
        for (const shot of shots) {
            if (shot.imageStatus !== 'done') {
                await handleGenerateShotImage(shot.id);
            }
        }
    }, [shots, handleGenerateShotImage]);

    const moveShot = useCallback((index: number, direction: 'up' | 'down') => {
        const newShots = [...shots];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newShots.length) return;
        [newShots[index], newShots[targetIndex]] = [newShots[targetIndex], newShots[index]];
        // Renumber
        newShots.forEach((s, i) => { s.number = i + 1; });
        setShots(newShots);
    }, [shots]);

    const deleteShot = useCallback((index: number) => {
        const newShots = shots.filter((_, i) => i !== index);
        newShots.forEach((s, i) => { s.number = i + 1; });
        setShots(newShots);
    }, [shots]);

    const generatingCount = generatingImages.size;
    const totalShots = shots.length;
    const completedImages = shots.filter(s => s.imageStatus === 'done').length;

    return (
        <div>
            {/* Project Navigation */}
            <div className={styles.projectNav}>
                <div className={styles.projectNavLeft}>
                    <Clapperboard size={18} color="var(--accent-primary)" />
                    <span className={styles.projectName}>{project.title}</span>
                    <nav className={styles.navTabs}>
                        {NAV_TABS.map(tab => (
                            <button
                                key={tab}
                                className={`${styles.navTab} ${activeTab === tab ? styles.navTabActive : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>
                <div className={styles.subNav}>
                    {SUB_TABS.map(tab => (
                        <button
                            key={tab}
                            className={`${styles.subNavTab} ${activeSubTab === tab ? styles.subNavTabActive : ''}`}
                            onClick={() => setActiveSubTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Editor Layout */}
            <div className={styles.editorLayout}>
                {/* Script Panel (Left) */}
                <div className={styles.scriptPanel}>
                    <div className={styles.scriptHeader}>
                        <h2 className={styles.scriptTitle}>Script</h2>
                        <div className={styles.scriptToolbar}>
                            <button className={styles.toolbarBtn}><Bold size={16} /></button>
                            <button className={styles.toolbarBtn}><Italic size={16} /></button>
                            <button className={styles.toolbarBtn}><AlignLeft size={16} /></button>
                            <button className={styles.toolbarBtn}><AlignCenter size={16} /></button>
                        </div>
                    </div>
                    <div className={styles.scriptBody}>
                        {/* AI Prompt */}
                        <div className={styles.aiPrompt}>
                            <div className={styles.aiPromptLabel}>AI Script Generator</div>
                            <input
                                className={styles.aiPromptInput}
                                type="text"
                                placeholder="Describe your video idea here..."
                                value={ideaPrompt}
                                onChange={e => setIdeaPrompt(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleGenerateScript()}
                            />
                        </div>

                        {/* Script Textarea */}
                        <div className={styles.scriptArea}>
                            <textarea
                                className={styles.scriptTextarea}
                                placeholder="Write or paste your script here..."
                                value={scriptContent}
                                onChange={e => setScriptContent(e.target.value)}
                            />
                        </div>

                        {/* Actions */}
                        <div className={styles.scriptActions}>
                            <Button variant="primary" size="sm" onClick={handleSave} loading={isSaving}>
                                <Save size={14} /> Save
                            </Button>
                            <span className={styles.sceneBadge}>{sceneCount} scenes</span>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={isGeneratingScript ? undefined : handleGenerateScript}
                                loading={isGeneratingScript}
                                disabled={!ideaPrompt.trim()}
                            >
                                <Sparkles size={14} /> Generate Script
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={handleLaunchSpark}
                                disabled={!scriptContent.trim()}
                            >
                                <Sparkles size={14} /> Launch Spark
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Shot Panel (Right) */}
                <div className={styles.shotPanel}>
                    <div className={styles.shotHeader}>
                        <h2 className={styles.shotTitle}>Shots</h2>
                        {shots.length > 0 && (
                            <Button variant="secondary" size="sm" onClick={handleGenerateAllImages}>
                                <ImagePlus size={14} /> Generate All Images
                            </Button>
                        )}
                    </div>

                    {shots.length === 0 ? (
                        <div className={styles.emptyShots}>
                            <Clapperboard size={48} className={styles.emptyIcon} />
                            <div className={styles.emptyText}>No shots yet</div>
                            <div className={styles.emptyHint}>
                                Write a script and click &quot;Launch Spark&quot; to generate shots
                            </div>
                        </div>
                    ) : (
                        <div className={styles.shotList}>
                            {shots.map((shot, index) => (
                                <div key={shot.id} className={styles.shotCard}>
                                    <div className={styles.shotCardHeader}>
                                        <span className={styles.shotCardTitle}>Shot {shot.number}</span>
                                        <div className={styles.shotCardTags}>
                                            <span className={`${styles.shotTag} ${styles.shotTagCamera}`}>
                                                {shot.location}
                                            </span>
                                            <span className={`${styles.shotTag} ${styles.shotTagDuration}`}>
                                                <Clock size={10} /> {shot.duration.toFixed(1)}s
                                            </span>
                                        </div>
                                        <div className={styles.shotCardControls}>
                                            <button className={styles.controlBtn} onClick={() => deleteShot(index)}>
                                                <Square size={14} />
                                            </button>
                                            <button className={styles.controlBtn} onClick={() => moveShot(index, 'up')} disabled={index === 0}>
                                                <ArrowUp size={14} />
                                            </button>
                                            <button className={styles.controlBtn} onClick={() => moveShot(index, 'down')} disabled={index === shots.length - 1}>
                                                <ArrowDown size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    <div
                                        className={styles.shotCardImage}
                                        onClick={() => shot.imageStatus === 'pending' && handleGenerateShotImage(shot.id)}
                                        style={{ cursor: shot.imageStatus === 'pending' ? 'pointer' : 'default' }}
                                    >
                                        {shot.imageStatus === 'done' && shot.imageUrl ? (
                                            <img src={shot.imageUrl} alt={`Shot ${shot.number}`} />
                                        ) : shot.imageStatus === 'generating' ? (
                                            <div className={styles.shotImageGenerating}>
                                                <div className={styles.miniSpinner} />
                                                <span className={styles.shotImagePlaceholder}>Generating...</span>
                                            </div>
                                        ) : (
                                            <span className={styles.shotImagePlaceholder}>
                                                {shot.imageStatus === 'error' ? 'Error — click to retry' : 'scenariosThumbnail'}
                                            </span>
                                        )}
                                    </div>

                                    <div className={styles.shotCardDescription}>
                                        {shot.description}
                                    </div>
                                    <div className={styles.shotCardDescription} style={{ paddingTop: 0, fontStyle: 'italic', opacity: 0.7 }}>
                                        {shot.direction}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Status Bar */}
            <div className={styles.statusBar}>
                <div className={styles.statusLeft}>
                    {generatingCount > 0 ? (
                        <div className={styles.generatingStatus}>
                            <span className={styles.generatingDot} />
                            Generating image ({completedImages}/{totalShots})
                        </div>
                    ) : (
                        <div className={styles.statusConnected}>
                            <span className={styles.statusDot} />
                            Connected
                        </div>
                    )}
                </div>
                <div className={styles.statusRight}>
                    <span>◆ {sceneCount}</span>
                    <span>◇ {totalShots}</span>
                    <span>🎬 {completedImages}</span>
                    <span>📄 1</span>
                    <span>▶ {shots.length}</span>
                </div>
            </div>
        </div>
    );
}
