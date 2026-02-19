'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Upload, Music, Sparkles } from 'lucide-react';
import { LipSyncProject } from '@/types/project';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import styles from './CreateLipSyncModal.module.css';

interface CreateLipSyncModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Omit<LipSyncProject, 'id' | 'createdAt' | 'updatedAt'>) => void;
    editingProject?: LipSyncProject | null;
}

export default function CreateLipSyncModal({ isOpen, onClose, onSave, editingProject }: CreateLipSyncModalProps) {
    const [name, setName] = useState('');
    const [characterName, setCharacterName] = useState('');
    const [characterImageUrl, setCharacterImageUrl] = useState<string | undefined>();
    const [audioFileName, setAudioFileName] = useState<string | undefined>();
    const [audioDataUrl, setAudioDataUrl] = useState<string | undefined>();
    const [dialogueText, setDialogueText] = useState('');
    const [status, setStatus] = useState<LipSyncProject['status']>('draft');

    const imageInputRef = useRef<HTMLInputElement>(null);
    const audioInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingProject) {
            setName(editingProject.name);
            setCharacterName(editingProject.characterName);
            setCharacterImageUrl(editingProject.characterImageUrl);
            setAudioFileName(editingProject.audioFileName);
            setAudioDataUrl(editingProject.audioDataUrl);
            setDialogueText(editingProject.dialogueText);
            setStatus(editingProject.status);
        } else {
            setName('');
            setCharacterName('');
            setCharacterImageUrl(undefined);
            setAudioFileName(undefined);
            setAudioDataUrl(undefined);
            setDialogueText('');
            setStatus('draft');
        }
    }, [editingProject, isOpen]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setCharacterImageUrl(reader.result as string);
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAudioFileName(file.name);
        const reader = new FileReader();
        reader.onload = () => setAudioDataUrl(reader.result as string);
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    const handleMockGenerate = () => {
        setStatus('processing');
        // Simulate processing
        setTimeout(() => {
            setStatus('complete');
        }, 2000);
    };

    const handleSubmit = () => {
        if (!name.trim()) return;
        onSave({
            name: name.trim(),
            characterName: characterName.trim(),
            characterImageUrl,
            audioFileName,
            audioDataUrl,
            dialogueText: dialogueText.trim(),
            status,
        });
        onClose();
    };

    const isValid = name.trim().length > 0;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingProject ? 'Edit LipSync Project' : 'New LipSync Project'}
            size="lg"
            footer={
                <>
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button variant="primary" onClick={handleSubmit} disabled={!isValid}>
                        {editingProject ? 'Save Changes' : 'Create Project'}
                    </Button>
                </>
            }
        >
            <div className={styles.form}>
                {/* Project Name */}
                <div className={styles.field}>
                    <label className={styles.label}>Project Name *</label>
                    <input
                        className={styles.input}
                        type="text"
                        placeholder="e.g. Hero Dialogue Scene 1"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoFocus
                    />
                </div>

                {/* Character Name + Image */}
                <div className={styles.row}>
                    <div className={styles.field}>
                        <label className={styles.label}>Character Name</label>
                        <input
                            className={styles.input}
                            type="text"
                            placeholder="e.g. Detective Kai"
                            value={characterName}
                            onChange={e => setCharacterName(e.target.value)}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>Character Image</label>
                        <div className={styles.uploadArea}>
                            <button
                                className={styles.uploadBtn}
                                onClick={() => imageInputRef.current?.click()}
                                type="button"
                            >
                                <Upload size={14} /> Upload
                            </button>
                            <input
                                ref={imageInputRef}
                                type="file"
                                accept="image/*"
                                className={styles.hiddenInput}
                                onChange={handleImageUpload}
                            />
                            {characterImageUrl && (
                                <>
                                    <img src={characterImageUrl} alt="Character" className={styles.previewThumb} />
                                    <button className={styles.removeBtn} onClick={() => setCharacterImageUrl(undefined)} type="button">
                                        Remove
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Dialogue Text */}
                <div className={styles.field}>
                    <label className={styles.label}>Dialogue Text</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="Enter the character's dialogue here..."
                        value={dialogueText}
                        onChange={e => setDialogueText(e.target.value)}
                        rows={4}
                    />
                </div>

                {/* Audio Upload */}
                <div className={styles.field}>
                    <label className={styles.label}>Audio Track</label>
                    {audioFileName ? (
                        <div className={styles.audioInfo}>
                            <Music size={16} className={styles.audioIcon} />
                            <span className={styles.audioFileName}>{audioFileName}</span>
                            <button
                                className={styles.removeBtn}
                                onClick={() => { setAudioFileName(undefined); setAudioDataUrl(undefined); }}
                                type="button"
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <div className={styles.uploadArea}>
                            <button
                                className={styles.uploadBtn}
                                onClick={() => audioInputRef.current?.click()}
                                type="button"
                            >
                                <Upload size={14} /> Upload Audio
                            </button>
                            <input
                                ref={audioInputRef}
                                type="file"
                                accept="audio/*"
                                className={styles.hiddenInput}
                                onChange={handleAudioUpload}
                            />
                        </div>
                    )}
                </div>

                {/* Generate LipSync (mock) */}
                <div className={styles.generateSection}>
                    <div className={styles.generateInfo}>
                        <p className={styles.generateTitle}>Generate Lip Sync</p>
                        <p className={styles.generateDesc}>
                            {status === 'processing' ? 'Processing lip sync animation...' :
                                status === 'complete' ? 'Lip sync generated successfully!' :
                                    'Add dialogue and audio, then generate lip animation.'}
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={handleMockGenerate}
                        disabled={!dialogueText.trim() || status === 'processing'}
                        loading={status === 'processing'}
                    >
                        <Sparkles size={14} /> Generate
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
