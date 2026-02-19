'use client';

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Upload, X, FileText, Layout, FileQuestion, Sparkles } from 'lucide-react';
import { WizardFormData, WizardStep, VisualStyle } from '@/types/project';
import { WIZARD_STEPS, STYLE_PRESETS } from '@/utils/constants';
import { projectService } from '@/services/projectService';
import { useProjects } from '@/contexts/ProjectContext';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import styles from './CreateProjectWizard.module.css';

interface WizardProps {
    isOpen: boolean;
    onClose: () => void;
}

const INITIAL_DATA: WizardFormData = {
    title: '',
    description: '',
    path: 'script',
    content: '',
    style: {
        preset: 'preset',
        details: '',
        referenceImageUrl: undefined,
    },
};

export default function CreateProjectWizard({ isOpen, onClose }: WizardProps) {
    const router = useRouter();
    const { refreshProjects } = useProjects();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<WizardFormData>(INITIAL_DATA);
    const [isCreating, setIsCreating] = useState(false);

    const stepId = WIZARD_STEPS[currentStep].id as WizardStep;

    const updateField = useCallback(<K extends keyof WizardFormData>(key: K, value: WizardFormData[K]) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    }, []);

    const updateStyle = useCallback(<K extends keyof VisualStyle>(key: K, value: VisualStyle[K]) => {
        setFormData(prev => ({ ...prev, style: { ...prev.style, [key]: value } }));
    }, []);

    const handleNext = () => {
        if (currentStep < WIZARD_STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleCreate = async () => {
        setCurrentStep(WIZARD_STEPS.length - 1);
        setIsCreating(true);
        // Simulate creation time
        await new Promise(resolve => setTimeout(resolve, 2000));
        const project = projectService.create(formData);
        refreshProjects();
        setIsCreating(false);
        onClose();
        setCurrentStep(0);
        setFormData(INITIAL_DATA);
        router.push(`/project?id=${project.id}`);
    };

    const handleSkipAndCreate = () => {
        handleCreate();
    };

    const handleRefImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                updateStyle('referenceImageUrl', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const renderStep = () => {
        switch (stepId) {
            case 'project':
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.stepTitle}>Create New Project</h3>
                        <p className={styles.stepDescription}>Give your project a name and description.</p>
                        <div className={styles.field}>
                            <label className={styles.label}>Project Title</label>
                            <input
                                className={styles.input}
                                type="text"
                                placeholder="Enter project title..."
                                value={formData.title}
                                onChange={e => updateField('title', e.target.value)}
                                autoFocus
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Description (optional)</label>
                            <textarea
                                className={styles.textarea}
                                placeholder="Describe your project..."
                                value={formData.description}
                                onChange={e => updateField('description', e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>
                );

            case 'path':
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.stepTitle}>Choose Your Path</h3>
                        <p className={styles.stepDescription}>How would you like to start your project?</p>
                        <div className={styles.pathOptions}>
                            <div
                                className={`${styles.pathOption} ${formData.path === 'script' ? styles.pathOptionActive : ''}`}
                                onClick={() => updateField('path', 'script')}
                            >
                                <div className={styles.pathIcon}><FileText size={32} /></div>
                                <div className={styles.pathLabel}>From Script</div>
                                <div className={styles.pathDesc}>Write or paste a screenplay</div>
                            </div>
                            <div
                                className={`${styles.pathOption} ${formData.path === 'storyboard' ? styles.pathOptionActive : ''}`}
                                onClick={() => updateField('path', 'storyboard')}
                            >
                                <div className={styles.pathIcon}><Layout size={32} /></div>
                                <div className={styles.pathLabel}>Storyboard</div>
                                <div className={styles.pathDesc}>Start with visual shots</div>
                            </div>
                            <div
                                className={`${styles.pathOption} ${formData.path === 'blank' ? styles.pathOptionActive : ''}`}
                                onClick={() => updateField('path', 'blank')}
                            >
                                <div className={styles.pathIcon}><FileQuestion size={32} /></div>
                                <div className={styles.pathLabel}>Blank Project</div>
                                <div className={styles.pathDesc}>Start from scratch</div>
                            </div>
                        </div>
                    </div>
                );

            case 'content':
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.stepTitle}>Add Content</h3>
                        <p className={styles.stepDescription}>Write or paste your script content.</p>
                        <div className={styles.field}>
                            <label className={styles.label}>Script Content (optional)</label>
                            <textarea
                                className={styles.textarea}
                                placeholder="Write or paste your script here..."
                                value={formData.content}
                                onChange={e => updateField('content', e.target.value)}
                                rows={10}
                                style={{ minHeight: '200px' }}
                            />
                        </div>
                    </div>
                );

            case 'style':
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.stepTitle}>Choose Visual Style</h3>
                        <p className={styles.stepDescription}>Select a visual style for all generated images in this project.</p>
                        <div className={styles.styleTabs}>
                            {STYLE_PRESETS.map(preset => (
                                <button
                                    key={preset.id}
                                    className={`${styles.styleTab} ${formData.style.preset === preset.id ? styles.styleTabActive : ''}`}
                                    onClick={() => updateStyle('preset', preset.id as VisualStyle['preset'])}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Additional Style Details (optional)</label>
                            <textarea
                                className={styles.textarea}
                                placeholder="e.g., Hunter x Hunter manga, cyberpunk aesthetic..."
                                value={formData.style.details}
                                onChange={e => updateStyle('details', e.target.value)}
                                rows={3}
                            />
                        </div>
                        <div className={styles.refImage}>
                            <label className={styles.label}>Reference Image (optional)</label>
                            {formData.style.referenceImageUrl ? (
                                <div className={styles.refImagePreview}>
                                    <img src={formData.style.referenceImageUrl} alt="Reference" />
                                    <button
                                        className={styles.refImageRemove}
                                        onClick={() => updateStyle('referenceImageUrl', undefined)}
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ) : (
                                <label className={styles.refImageUpload}>
                                    <Upload size={16} />
                                    <span>Upload image</span>
                                    <input type="file" accept="image/*" onChange={handleRefImageUpload} />
                                </label>
                            )}
                        </div>
                    </div>
                );

            case 'review':
                return (
                    <div className={styles.stepContent}>
                        <h3 className={styles.stepTitle}>Review Project</h3>
                        <p className={styles.stepDescription}>Verify your project settings before creating.</p>
                        <div className={styles.reviewSection}>
                            <div className={styles.reviewLabel}>Title</div>
                            <div className={styles.reviewValue}>{formData.title || 'Untitled Project'}</div>
                        </div>
                        <div className={styles.reviewSection}>
                            <div className={styles.reviewLabel}>Path</div>
                            <div className={styles.reviewValue}>{formData.path}</div>
                        </div>
                        <div className={styles.reviewSection}>
                            <div className={styles.reviewLabel}>Style</div>
                            <div className={styles.reviewValue}>
                                {STYLE_PRESETS.find(p => p.id === formData.style.preset)?.label}
                                {formData.style.details && ` — ${formData.style.details}`}
                            </div>
                        </div>
                        {formData.content && (
                            <div className={styles.reviewSection}>
                                <div className={styles.reviewLabel}>Content</div>
                                <div className={styles.reviewValue} style={{ fontSize: 'var(--text-sm)', maxHeight: '100px', overflow: 'auto' }}>
                                    {formData.content.substring(0, 200)}
                                    {formData.content.length > 200 && '...'}
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 'create':
                return (
                    <div className={styles.stepContent}>
                        <div className={styles.creating}>
                            <div className={styles.creatingSpinner} />
                            <div className={styles.creatingText}>Creating your project...</div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Step ${currentStep + 1}: ${WIZARD_STEPS[currentStep].label}`}
            size="lg"
        >
            {/* Progress Bar */}
            <div className={styles.progress}>
                {WIZARD_STEPS.map((step, i) => (
                    <div key={step.id} className={styles.step}>
                        {i < WIZARD_STEPS.length - 1 && (
                            <div className={`${styles.stepLine} ${i < currentStep ? styles.stepLineFilled : ''}`} />
                        )}
                        <div className={`${styles.stepDot} ${i === currentStep ? styles.stepDotActive : ''} ${i < currentStep ? styles.stepDotCompleted : ''}`} />
                        <span className={`${styles.stepLabel} ${i === currentStep ? styles.stepLabelActive : ''}`}>
                            {step.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* Step Content */}
            {renderStep()}

            {/* Navigation */}
            {stepId !== 'create' && (
                <div className={styles.navigation}>
                    <div className={styles.navLeft}>
                        {currentStep > 0 && (
                            <Button variant="ghost" onClick={handleBack}>
                                <ChevronLeft size={16} /> Back
                            </Button>
                        )}
                    </div>
                    <div className={styles.navRight}>
                        <Button variant="secondary" onClick={handleSkipAndCreate}>
                            Skip & Create Project <ChevronRight size={16} />
                        </Button>
                        {stepId === 'review' ? (
                            <Button variant="primary" onClick={handleCreate}>
                                <Sparkles size={16} /> Create Project
                            </Button>
                        ) : (
                            <Button variant="primary" onClick={handleNext} disabled={stepId === 'project' && !formData.title.trim()}>
                                Next <ChevronRight size={16} />
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </Modal>
    );
}
