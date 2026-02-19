'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clapperboard, Coins } from 'lucide-react';
import { useProjects } from '@/contexts/ProjectContext';
import { DEFAULT_CREDITS } from '@/utils/constants';
import styles from './Header.module.css';

const NAV_ITEMS = [
    { href: '/projects', label: 'Projects' },
    { href: '/styles', label: 'Styles' },
    { href: '/lipsync', label: 'LipSync' },
];

export default function Header() {
    const pathname = usePathname();
    const { state } = useProjects();

    const creditsPercent = (state.credits / DEFAULT_CREDITS) * 100;

    return (
        <header className={styles.header}>
            <Link href="/projects" className={styles.logo}>
                <span className={styles.logoIcon}>
                    <Clapperboard size={16} color="white" />
                </span>
                Motion Maker Studio
            </Link>

            <nav className={styles.nav}>
                {NAV_ITEMS.map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`${styles.navLink} ${pathname === item.href ? styles.navLinkActive : ''}`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className={styles.actions}>
                <div className={styles.credits}>
                    <Coins size={16} className={styles.creditsIcon} />
                    <span>Credits</span>
                    <span className={styles.creditsCount}>{state.credits.toLocaleString()}</span>
                    <span className={styles.shortcut}>Ctrl+K</span>
                </div>
                <div className={styles.creditsBar}>
                    <div
                        className={styles.creditsBarFill}
                        style={{ width: `${creditsPercent}%` }}
                    />
                </div>
                <div className={styles.avatar}>M</div>
            </div>
        </header>
    );
}
