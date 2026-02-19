'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import styles from './Modal.module.css';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
    footer?: React.ReactNode;
    showClose?: boolean;
}

export default function Modal({
    isOpen,
    onClose,
    title,
    size = 'md',
    children,
    footer,
    showClose = true,
}: ModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={`${styles.modal} ${styles[size]}`}
                onClick={e => e.stopPropagation()}
            >
                {(title || showClose) && (
                    <div className={styles.header}>
                        <h2 className={styles.title}>{title}</h2>
                        {showClose && (
                            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
                                <X size={18} />
                            </button>
                        )}
                    </div>
                )}
                <div className={styles.body}>
                    {children}
                </div>
                {footer && (
                    <div className={styles.footer}>
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
