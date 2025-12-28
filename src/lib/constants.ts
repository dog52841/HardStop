// App Constants and Configuration

// Addiction Categories with App Package Names
export interface AddictionCategory {
    id: string;
    name: string;
    emoji: string;
    description: string;
    apps: {
        packageName: string;
        name: string;
        emoji: string;
    }[];
}

export const ADDICTION_CATEGORIES: AddictionCategory[] = [
    {
        id: 'social',
        name: 'Social Media',
        emoji: '📱',
        description: 'Instagram, TikTok, X, Facebook',
        apps: [
            { packageName: 'com.instagram.android', name: 'Instagram', emoji: '📸' },
            { packageName: 'com.zhiliaoapp.musically', name: 'TikTok', emoji: '🎵' },
            { packageName: 'com.twitter.android', name: 'X (Twitter)', emoji: '𝕏' },
            { packageName: 'com.facebook.katana', name: 'Facebook', emoji: '👤' },
            { packageName: 'com.snapchat.android', name: 'Snapchat', emoji: '👻' },
            { packageName: 'threads.instagram.android', name: 'Threads', emoji: '🧵' },
        ],
    },
    {
        id: 'video',
        name: 'Video & Streaming',
        emoji: '📺',
        description: 'YouTube, Netflix, Twitch',
        apps: [
            { packageName: 'com.google.android.youtube', name: 'YouTube', emoji: '▶️' },
            { packageName: 'com.netflix.mediaclient', name: 'Netflix', emoji: '🎬' },
            { packageName: 'tv.twitch.android.app', name: 'Twitch', emoji: '🎮' },
            { packageName: 'com.amazon.avod.thirdpartyclient', name: 'Prime Video', emoji: '📽️' },
            { packageName: 'com.disney.disneyplus', name: 'Disney+', emoji: '✨' },
        ],
    },
    {
        id: 'content',
        name: 'Endless Content',
        emoji: '📰',
        description: 'Reddit, Pinterest, News apps',
        apps: [
            { packageName: 'com.reddit.frontpage', name: 'Reddit', emoji: '🔗' },
            { packageName: 'com.pinterest', name: 'Pinterest', emoji: '📌' },
            { packageName: 'com.buzzfeed.android', name: 'BuzzFeed', emoji: '🔥' },
            { packageName: 'flipboard.app', name: 'Flipboard', emoji: '📖' },
            { packageName: 'com.tumblr', name: 'Tumblr', emoji: '💬' },
        ],
    },
    {
        id: 'gaming',
        name: 'Mobile Gaming',
        emoji: '🎮',
        description: 'Games that eat your time',
        apps: [
            { packageName: 'com.supercell.clashofclans', name: 'Clash of Clans', emoji: '⚔️' },
            { packageName: 'com.mojang.minecraftpe', name: 'Minecraft', emoji: '🧱' },
            { packageName: 'com.roblox.client', name: 'Roblox', emoji: '🎲' },
            { packageName: 'com.king.candycrushsaga', name: 'Candy Crush', emoji: '🍬' },
            { packageName: 'com.supercell.brawlstars', name: 'Brawl Stars', emoji: '⭐' },
        ],
    },
    {
        id: 'dating',
        name: 'Dating Apps',
        emoji: '💘',
        description: 'Tinder, Bumble, Hinge',
        apps: [
            { packageName: 'com.tinder', name: 'Tinder', emoji: '🔥' },
            { packageName: 'com.bumble.app', name: 'Bumble', emoji: '🐝' },
            { packageName: 'co.hinge.app', name: 'Hinge', emoji: '💜' },
            { packageName: 'com.badoo.mobile', name: 'Badoo', emoji: '💬' },
        ],
    },
    {
        id: 'shopping',
        name: 'Shopping',
        emoji: '🛒',
        description: 'Amazon, eBay, AliExpress',
        apps: [
            { packageName: 'com.amazon.mShop.android.shopping', name: 'Amazon', emoji: '📦' },
            { packageName: 'com.ebay.mobile', name: 'eBay', emoji: '🏷️' },
            { packageName: 'com.alibaba.aliexpresshd', name: 'AliExpress', emoji: '🛍️' },
            { packageName: 'com.shopify.arrive', name: 'Shop', emoji: '🛒' },
        ],
    },
];

// Enforcement Modes
export interface EnforcementMode {
    id: string;
    name: string;
    description: string;
    isPro: boolean;
    frictionLevel: 1 | 2 | 3;
    delaySeconds?: number;
    requiresBreathing?: boolean;
    requiresJustification?: boolean;
}

export const ENFORCEMENT_MODES: EnforcementMode[] = [
    {
        id: 'soft',
        name: 'Soft',
        description: 'A gentle 10-second pause before you can proceed. Good for building awareness.',
        isPro: false,
        frictionLevel: 1,
        delaySeconds: 10,
    },
    {
        id: 'hard',
        name: 'Hard',
        description: 'Complete a 15-second breathing exercise to unlock. Creates meaningful friction.',
        isPro: false,
        frictionLevel: 2,
        requiresBreathing: true,
    },
    {
        id: 'nuclear',
        name: 'Nuclear',
        description: 'Write a 50+ character justification. Maximum friction for breaking deep habits.',
        isPro: true,
        frictionLevel: 3,
        requiresJustification: true,
    },
];

// Friction types
export type FrictionType = 'delay' | 'breathing' | 'justification';

// App limits
export const APP_LIMITS = {
    free: {
        blockedCategories: 1,
        blockedApps: 3,
    },
    pro: {
        blockedCategories: Infinity,
        blockedApps: Infinity,
    },
};

// Time estimates (average time wasted per session)
export const TIME_ESTIMATES: Record<string, number> = {
    'com.instagram.android': 45,
    'com.zhiliaoapp.musically': 90,
    'com.twitter.android': 30,
    'com.google.android.youtube': 60,
    'com.reddit.frontpage': 35,
    'com.netflix.mediaclient': 120,
    default: 45,
};

// Get estimated time for an app
export const getEstimatedTime = (packageName: string): number => {
    return TIME_ESTIMATES[packageName] || TIME_ESTIMATES.default;
};

export default {
    ADDICTION_CATEGORIES,
    ENFORCEMENT_MODES,
    APP_LIMITS,
    TIME_ESTIMATES,
};
