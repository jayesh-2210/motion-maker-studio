'use client';

import { Shot, VisualStyle } from '@/types/project';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Mock image URLs for development
const MOCK_IMAGES = [
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1500534314263-0869cef1cde1?w=600&h=400&fit=crop',
];

function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export const aiService = {
    async generateScript(prompt: string, styleDetails: string): Promise<string> {
        // Mock implementation
        await delay(1500);

        const mockScript = `FADE IN:

INT. ${styleDetails.toUpperCase() || 'DARK CHAMBER'} - NIGHT

WIDE SHOT establishing the scene. ${prompt || 'A mysterious figure stands in the shadows.'}

The camera slowly pans across the room, revealing intricate details.

Static establishing shot. Ambient sounds fill the space.

CUT TO:

EXT. MOUNTAIN PASS - DAY

MEDIUM SHOT. The protagonist surveys the landscape ahead. Wind whips through the narrow passage between towering peaks.

CLOSE-UP on the character's face, determination etched in every line.

The camera pulls back to reveal the vast expanse below.

CUT TO:

INT. ANCIENT LIBRARY - EVENING

WIDE SHOT. Rows of ancient tomes line the walls from floor to ceiling. Dust particles dance in shafts of golden light.

TRACKING SHOT following the character as they search through the shelves.

A weathered book catches their eye. They pull it carefully from the shelf.

CLOSE-UP on the book's cover, revealing mysterious symbols.

FADE OUT.`;

        return mockScript;
    },

    async generateShotImage(shot: Shot, style: VisualStyle): Promise<string> {
        // Mock implementation - returns random placeholder
        await delay(2000 + Math.random() * 2000);
        return MOCK_IMAGES[Math.floor(Math.random() * MOCK_IMAGES.length)];
    },

    parseScriptToShots(script: string): Shot[] {
        const shots: Shot[] = [];
        const lines = script.split('\n').filter(l => l.trim());

        let currentLocation = '';
        let currentDescription = '';
        let shotNumber = 1;

        for (const line of lines) {
            const trimmed = line.trim();

            // Detect scene headings
            if (/^(INT\.|EXT\.|INT\/EXT\.)/.test(trimmed)) {
                // If we have accumulated description, save previous shot
                if (currentDescription.trim() && currentLocation) {
                    shots.push(createShot(shotNumber++, currentLocation, currentDescription.trim(), 'ESTABLISHING SHOT'));
                    currentDescription = '';
                }
                currentLocation = trimmed;
                continue;
            }

            // Detect camera directions
            const cameraMatch = trimmed.match(/^(WIDE SHOT|MEDIUM SHOT|CLOSE-UP|EXTREME CLOSE-UP|TRACKING SHOT|PAN|DOLLY|AERIAL SHOT|OVER THE SHOULDER)/i);
            if (cameraMatch) {
                // Save previous description as a shot
                if (currentDescription.trim() && currentLocation) {
                    shots.push(createShot(shotNumber++, currentLocation, currentDescription.trim(), 'ESTABLISHING SHOT'));
                    currentDescription = '';
                }
                // Start new shot with camera type
                const cameraType = cameraMatch[1].toUpperCase();
                const desc = trimmed.substring(cameraMatch[1].length).replace(/^[.\s]+/, '');
                currentDescription = desc;

                // Read ahead for more description
                shots.push(createShot(shotNumber++, currentLocation, desc || trimmed, cameraType));
                currentDescription = '';
                continue;
            }

            // Skip transition markers
            if (/^(FADE IN|FADE OUT|CUT TO|DISSOLVE TO)/i.test(trimmed)) {
                if (currentDescription.trim() && currentLocation) {
                    shots.push(createShot(shotNumber++, currentLocation, currentDescription.trim(), 'STATIC'));
                    currentDescription = '';
                }
                continue;
            }

            // Accumulate description
            if (trimmed && currentLocation) {
                currentDescription += (currentDescription ? ' ' : '') + trimmed;
            }
        }

        // Don't forget the last accumulated description
        if (currentDescription.trim() && currentLocation) {
            shots.push(createShot(shotNumber++, currentLocation, currentDescription.trim(), 'STATIC'));
        }

        return shots.length > 0 ? shots : [createShot(1, 'Scene 1', 'Opening shot', 'WIDE SHOT')];
    },
};

function createShot(number: number, location: string, description: string, cameraType: string): Shot {
    // Clean up location
    const cleanLocation = location
        .replace(/^(INT\.|EXT\.|INT\/EXT\.)\s*/i, '')
        .replace(/\s*-\s*(NIGHT|DAY|EVENING|MORNING|DAWN|DUSK)\s*$/i, '')
        .trim();

    return {
        id: generateId(),
        number,
        cameraType,
        location: cleanLocation || 'Scene',
        duration: Math.max(3, Math.min(10, Math.ceil(description.split(' ').length / 5))),
        description,
        imageStatus: 'pending',
        direction: `${cameraType} - ${cleanLocation}`,
    };
}
