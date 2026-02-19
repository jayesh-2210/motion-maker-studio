export const STYLE_PRESETS = [
    { id: 'preset', label: 'Style Preset' },
    { id: 'realistic', label: 'Style Realistic' },
    { id: 'anime', label: 'Anime' },
    { id: 'comic', label: 'Comic Book' },
    { id: 'watercolor', label: 'Watercolor' },
] as const;

export const WIZARD_STEPS = [
    { id: 'project', label: 'Project' },
    { id: 'path', label: 'Path' },
    { id: 'content', label: 'Content' },
    { id: 'style', label: 'Style' },
    { id: 'review', label: 'Review' },
    { id: 'create', label: 'Create' },
] as const;

export const CAMERA_TYPES = [
    'WIDE SHOT',
    'MEDIUM SHOT',
    'CLOSE-UP',
    'EXTREME CLOSE-UP',
    'OVER THE SHOULDER',
    'ESTABLISHING SHOT',
    'TRACKING SHOT',
    'PAN',
    'DOLLY',
    'AERIAL SHOT',
] as const;

export const SORT_OPTIONS = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'alpha', label: 'Alphabetical' },
] as const;

export const DEFAULT_CREDITS = 5000;

export const STORAGE_KEYS = {
    PROJECTS: 'mms_projects',
    CREDITS: 'mms_credits',
    USER: 'mms_user',
} as const;
