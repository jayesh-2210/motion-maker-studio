'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Plus, X, Upload } from 'lucide-react';
import { StylePreset } from '@/types/project';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import styles from './CreateStyleModal.module.css';

interface CreateStyleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: Omit<StylePreset, 'id' | 'createdAt' | 'updatedAt'>) => void;
    editingStyle?: StylePreset | null;
}

type CategoryValue = StylePreset['category'];

const CATEGORY_OPTIONS: { value: CategoryValue; label: string }[] = [
    { value: 'realistic', label: 'Realistic' },
    { value: 'anime', label: 'Anime' },
    { value: 'comic', label: 'Comic' },
    { value: 'watercolor', label: 'Watercolor' },
    { value: 'custom', label: 'Custom' },
];

const DEFAULT_PALETTE = ['#7c3aed', '#a855f7', '#06b6d4', '#22c55e', '#f59e0b'];

export default function CreateStyleModal({ isOpen, onClose, onSave, editingStyle }: CreateStyleModalProps) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState<CategoryValue>('custom');
    const [description, setDescription] = useState('');
    const [promptPrefix, setPromptPrefix] = useState('');
    const [colorPalette, setColorPalette] = useState<string[]>([]);
    const [referenceImageUrl, setReferenceImageUrl] = useState<string | undefined>();
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingStyle) {
            setName(editingStyle.name);
            setCategory(editingStyle.category);
            setDescription(editingStyle.description);
            setPromptPrefix(editingStyle.promptPrefix);
            setColorPalette([...editingStyle.colorPalette]);
            setReferenceImageUrl(editingStyle.referenceImageUrl);
        } else {
            setName('');
            setCategory('custom');
            setDescription('');
            setPromptPrefix('');
            setColorPalette([]);
            setReferenceImageUrl(undefined);
        }
    }, [editingStyle, isOpen]);

    const handleAddColor = () => {
        if (colorPalette.length >= 5) return;
        const nextColor = DEFAULT_PALETTE[colorPalette.length] || '#ffffff';
        setColorPalette([...colorPalette, nextColor]);
    };

    const handleRemoveColor = (index: number) => {
        setColorPalette(colorPalette.filter((_, i) => i !== index));
    };

    const handleColorChange = (index: number, value: string) => {
        const updated = [...colorPalette];
        updated[index] = value;
        setColorPalette(updated);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            setReferenceImageUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    const handleSubmit = () => {
        if (!name.trim()) return;
        onSave({
            name: name.trim(),
            category,
            description: description.trim(),
            promptPrefix: promptPrefix.trim(),
            colorPalette,
            referenceImageUrl,
        });
        onClose();
    };

    const isValid = name.trim().length > 0;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingStyle ? 'Edit Style' : 'Create New Style'}
            size="lg"
            footer={
                <>
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button variant="primary" onClick={handleSubmit} disabled={!isValid}>
                        {editingStyle ? 'Save Changes' : 'Create Style'}
                    </Button>
                </>
            }
        >
            <div className={styles.form}>
                {/* Name */}
                <div className={styles.field}>
                    <label className={styles.label}>Style Name *</label>
                    <input
                        className={styles.input}
                        type="text"
                        placeholder="e.g. Cyberpunk Noir"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoFocus
                    />
                </div>

                {/* Category */}
                <div className={styles.field}>
                    <label className={styles.label}>Category</label>
                    <select
                        className={styles.select}
                        value={category}
                        onChange={e => setCategory(e.target.value as CategoryValue)}
                    >
                        {CATEGORY_OPTIONS.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                </div>

                {/* Description */}
                <div className={styles.field}>
                    <label className={styles.label}>Description</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="Describe the visual characteristics of this style..."
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        rows={3}
                    />
                </div>

                {/* Prompt Prefix */}
                <div className={styles.field}>
                    <label className={styles.label}>AI Prompt Prefix</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="This text is prepended to all AI image prompts when this style is active, e.g. 'in a dark cyberpunk style with neon lighting...'"
                        value={promptPrefix}
                        onChange={e => setPromptPrefix(e.target.value)}
                        rows={2}
                    />
                </div>

                {/* Colour Palette */}
                <div className={styles.paletteSection}>
                    <label className={styles.label}>Colour Palette (up to 5)</label>
                    <div className={styles.paletteRow}>
                        {colorPalette.map((color, index) => (
                            <div key={index} className={styles.colorEntry}>
                                <input
                                    type="color"
                                    className={styles.colorInput}
                                    value={color}
                                    onChange={e => handleColorChange(index, e.target.value)}
                                />
                                <button
                                    className={styles.removeColorBtn}
                                    onClick={() => handleRemoveColor(index)}
                                    type="button"
                                    aria-label="Remove colour"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ))}
                        {colorPalette.length < 5 && (
                            <button
                                className={styles.addColorBtn}
                                onClick={handleAddColor}
                                type="button"
                                aria-label="Add colour"
                            >
                                <Plus size={16} />
                            </button>
                        )}
                    </div>
                    {colorPalette.length > 0 && (
                        <div className={styles.swatchPreview}>
                            {colorPalette.map((color, i) => (
                                <div
                                    key={i}
                                    className={styles.swatchPreviewSegment}
                                    style={{ background: color }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Reference Image */}
                <div className={styles.field}>
                    <label className={styles.label}>Reference Image</label>
                    <div className={styles.uploadArea}>
                        <button
                            className={styles.uploadBtn}
                            onClick={() => fileInputRef.current?.click()}
                            type="button"
                        >
                            <Upload size={14} /> Upload Image
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className={styles.hiddenInput}
                            onChange={handleImageUpload}
                        />
                        {referenceImageUrl && (
                            <>
                                <img
                                    src={referenceImageUrl}
                                    alt="Reference"
                                    className={styles.previewThumb}
                                />
                                <button
                                    className={styles.removeImageBtn}
                                    onClick={() => setReferenceImageUrl(undefined)}
                                    type="button"
                                >
                                    Remove
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </Modal>
    );
}
