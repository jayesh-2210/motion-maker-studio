'use client';

import React from 'react';
import { Mic, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function LipSyncPage() {
    return (
        <div style={{
            minHeight: 'calc(100vh - var(--header-height))',
            background: 'var(--gradient-bg)',
            padding: 'var(--space-6)',
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 'var(--space-6)',
            }}>
                <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>LipSync</h1>
                <Button variant="primary">
                    <Plus size={16} /> New LipSync
                </Button>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--space-16) 0',
                textAlign: 'center',
                gap: 'var(--space-4)',
            }}>
                <Mic size={64} style={{ opacity: 0.15, color: 'var(--text-secondary)' }} />
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    LipSync Studio
                </h2>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-muted)', maxWidth: 400 }}>
                    Synchronize character lip movements with audio dialogue.
                    Upload audio tracks and generate matching lip animations for your characters.
                </p>
                <Button variant="primary" size="lg">
                    <Plus size={18} /> Create LipSync Project
                </Button>
            </div>
        </div>
    );
}
