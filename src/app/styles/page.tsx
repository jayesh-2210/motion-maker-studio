'use client';

import React from 'react';
import { Palette, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function StylesPage() {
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
                <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>Styles</h1>
                <Button variant="primary">
                    <Plus size={16} /> New Style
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
                <Palette size={64} style={{ opacity: 0.15, color: 'var(--text-secondary)' }} />
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Style Library
                </h2>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-muted)', maxWidth: 400 }}>
                    Create and manage visual styles that can be applied across all your projects.
                    Define presets for anime, realistic, comic, and custom art styles.
                </p>
                <Button variant="primary" size="lg">
                    <Plus size={18} /> Create Your First Style
                </Button>
            </div>
        </div>
    );
}
