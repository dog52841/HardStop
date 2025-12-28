// Global State Store - Zustand with Safe Persistence
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
export type EnforcementModeId = 'soft' | 'hard' | 'nuclear';
export type SubscriptionStatus = 'free' | 'pro_monthly' | 'pro_yearly';

export interface BlockedItem {
    id: string;
    type: 'app' | 'category';
    identifier: string;
    name: string;
    emoji: string;
    packageName?: string;
    blockedAt: number;
}

export interface DailyStats {
    date: string;
    blocksTriggered: number;
    overridesUsed: number;
    timeSavedMinutes: number;
    appAttempts: {
        packageName: string;
        appName: string;
        count: number;
        wasBlocked: boolean;
    }[];
}

interface AppState {
    // Onboarding
    hasCompletedOnboarding: boolean;
    completeOnboarding: () => void;

    // Subscription
    subscriptionStatus: SubscriptionStatus;
    subscriptionExpiry: string | null;
    setSubscription: (status: SubscriptionStatus, expiry: string | null) => void;

    // Settings
    enforcementMode: EnforcementModeId;
    setEnforcementMode: (mode: EnforcementModeId) => void;

    // Blocked Items
    blockedItems: BlockedItem[];
    addBlockedItem: (item: Omit<BlockedItem, 'id' | 'blockedAt'>) => void;
    removeBlockedItem: (id: string) => void;
    clearBlockedItems: () => void;

    // Stats
    todayStats: DailyStats;
    incrementBlocks: () => void;
    incrementOverrides: () => void;
    addTimeSaved: (minutes: number) => void;
    recordAppAttempt: (packageName: string, appName: string, wasBlocked: boolean) => void;

    // Historical
    currentStreak: number;
    longestStreak: number;
    totalTimeSavedMinutes: number;
    totalBlocksAllTime: number;

    // Permissions
    permissions: {
        usageStats: boolean;
        accessibility: boolean;
        overlay: boolean;
    };
    setPermission: (key: 'usageStats' | 'accessibility' | 'overlay', value: boolean) => void;

    // Service
    isBlockingActive: boolean;
    setBlockingActive: (active: boolean) => void;

    // Reset
    resetAll: () => void;
}

const getTodayDate = () => new Date().toISOString().split('T')[0];

const createEmptyStats = (date: string): DailyStats => ({
    date,
    blocksTriggered: 0,
    overridesUsed: 0,
    timeSavedMinutes: 0,
    appAttempts: [],
});

const INITIAL_BLOCKED: BlockedItem[] = [
    { id: '1', type: 'app', identifier: 'com.instagram.android', packageName: 'com.instagram.android', name: 'Instagram', emoji: '📸', blockedAt: Date.now() },
    { id: '2', type: 'app', identifier: 'com.zhiliaoapp.musically', packageName: 'com.zhiliaoapp.musically', name: 'TikTok', emoji: '🎵', blockedAt: Date.now() },
];

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Onboarding
            hasCompletedOnboarding: true,
            completeOnboarding: () => set({ hasCompletedOnboarding: true }),

            // Subscription
            subscriptionStatus: 'free',
            subscriptionExpiry: null,
            setSubscription: (status, expiry) => set({ subscriptionStatus: status, subscriptionExpiry: expiry }),

            // Settings
            enforcementMode: 'hard',
            setEnforcementMode: (mode) => set({ enforcementMode: mode }),

            // Blocked Items
            blockedItems: INITIAL_BLOCKED,
            addBlockedItem: (item) => {
                const newItem: BlockedItem = { ...item, id: Date.now().toString(), blockedAt: Date.now() };
                set((state) => ({ blockedItems: [...state.blockedItems, newItem] }));
            },
            removeBlockedItem: (id) => set((state) => ({ blockedItems: state.blockedItems.filter(item => item.id !== id) })),
            clearBlockedItems: () => set({ blockedItems: [] }),

            // Stats
            todayStats: { date: getTodayDate(), blocksTriggered: 5, overridesUsed: 1, timeSavedMinutes: 45, appAttempts: [] },
            incrementBlocks: () => {
                const today = getTodayDate();
                set((state) => {
                    const stats = state.todayStats?.date === today
                        ? { ...state.todayStats, blocksTriggered: (state.todayStats.blocksTriggered || 0) + 1 }
                        : { ...createEmptyStats(today), blocksTriggered: 1 };
                    return { todayStats: stats, totalBlocksAllTime: (state.totalBlocksAllTime || 0) + 1 };
                });
            },
            incrementOverrides: () => {
                const today = getTodayDate();
                set((state) => {
                    const stats = state.todayStats?.date === today
                        ? { ...state.todayStats, overridesUsed: (state.todayStats.overridesUsed || 0) + 1 }
                        : { ...createEmptyStats(today), overridesUsed: 1 };
                    return { todayStats: stats };
                });
            },
            addTimeSaved: (minutes) => {
                const today = getTodayDate();
                set((state) => {
                    const stats = state.todayStats?.date === today
                        ? { ...state.todayStats, timeSavedMinutes: (state.todayStats.timeSavedMinutes || 0) + minutes }
                        : { ...createEmptyStats(today), timeSavedMinutes: minutes };
                    return { todayStats: stats, totalTimeSavedMinutes: (state.totalTimeSavedMinutes || 0) + minutes };
                });
            },
            recordAppAttempt: (packageName, appName, wasBlocked) => {
                set((state) => {
                    const attempts = [...(state.todayStats?.appAttempts || [])];
                    const existing = attempts.find(a => a.packageName === packageName);
                    if (existing) {
                        existing.count++;
                        existing.wasBlocked = wasBlocked;
                    } else {
                        attempts.push({ packageName, appName, count: 1, wasBlocked });
                    }
                    return { todayStats: { ...(state.todayStats || createEmptyStats(getTodayDate())), appAttempts: attempts } };
                });
            },

            // Historical
            currentStreak: 5,
            longestStreak: 12,
            totalTimeSavedMinutes: 855,
            totalBlocksAllTime: 131,

            // Permissions
            permissions: { usageStats: false, accessibility: false, overlay: false },
            setPermission: (key, value) => set((state) => ({ permissions: { ...state.permissions, [key]: value } })),

            // Service
            isBlockingActive: true,
            setBlockingActive: (active) => set({ isBlockingActive: active }),

            // Reset
            resetAll: () => set({
                hasCompletedOnboarding: false,
                subscriptionStatus: 'free',
                subscriptionExpiry: null,
                enforcementMode: 'soft',
                blockedItems: [],
                todayStats: createEmptyStats(getTodayDate()),
                currentStreak: 0,
                longestStreak: 0,
                totalTimeSavedMinutes: 0,
                totalBlocksAllTime: 0,
                permissions: { usageStats: false, accessibility: false, overlay: false },
                isBlockingActive: false,
            }),
        }),
        {
            name: 'hardstop-storage-v2', // Changed name to avoid old cached data
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                hasCompletedOnboarding: state.hasCompletedOnboarding,
                subscriptionStatus: state.subscriptionStatus,
                subscriptionExpiry: state.subscriptionExpiry,
                enforcementMode: state.enforcementMode,
                blockedItems: state.blockedItems,
                todayStats: state.todayStats,
                currentStreak: state.currentStreak,
                longestStreak: state.longestStreak,
                totalTimeSavedMinutes: state.totalTimeSavedMinutes,
                totalBlocksAllTime: state.totalBlocksAllTime,
                permissions: state.permissions,
                isBlockingActive: state.isBlockingActive,
            }),
        }
    )
);

export default useStore;
