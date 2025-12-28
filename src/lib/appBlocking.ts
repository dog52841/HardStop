// Native App Blocking Service
// This module provides the interface for native Android app blocking
// REQUIRES: Development build with custom native module

import { NativeModules, Platform, NativeEventEmitter, EmitterSubscription } from 'react-native';

// Types for the native module
export interface InstalledApp {
    packageName: string;
    appName: string;
    icon?: string; // Base64 encoded icon
}

export interface AppUsageStats {
    packageName: string;
    appName: string;
    totalTimeInForeground: number; // milliseconds
    lastTimeUsed: number; // timestamp
    launchCount: number;
}

export interface BlockedAppAttempt {
    packageName: string;
    appName: string;
    timestamp: number;
    wasBlocked: boolean;
}

// Native module interface
interface NativeAppBlockerInterface {
    // Permission checks
    hasUsageStatsPermission(): Promise<boolean>;
    requestUsageStatsPermission(): Promise<void>;
    hasAccessibilityPermission(): Promise<boolean>;
    requestAccessibilityPermission(): Promise<void>;
    hasOverlayPermission(): Promise<boolean>;
    requestOverlayPermission(): Promise<void>;

    // App listing
    getInstalledApps(): Promise<InstalledApp[]>;
    getAppUsageStats(startTime: number, endTime: number): Promise<AppUsageStats[]>;

    // Blocking
    setBlockedApps(packageNames: string[]): Promise<void>;
    getBlockedApps(): Promise<string[]>;

    // Service control
    startBlockingService(): Promise<void>;
    stopBlockingService(): Promise<void>;
    isBlockingServiceRunning(): Promise<boolean>;
}

// Check if native module is available
const NativeAppBlocker = NativeModules.AppBlocker as NativeAppBlockerInterface | undefined;

// Event emitter for native events
let eventEmitter: NativeEventEmitter | null = null;
if (NativeAppBlocker && Platform.OS === 'android') {
    eventEmitter = new NativeEventEmitter(NativeModules.AppBlocker);
}

// Mock data for testing without native module
const MOCK_INSTALLED_APPS: InstalledApp[] = [
    { packageName: 'com.instagram.android', appName: 'Instagram' },
    { packageName: 'com.zhiliaoapp.musically', appName: 'TikTok' },
    { packageName: 'com.twitter.android', appName: 'X (Twitter)' },
    { packageName: 'com.facebook.katana', appName: 'Facebook' },
    { packageName: 'com.snapchat.android', appName: 'Snapchat' },
    { packageName: 'com.google.android.youtube', appName: 'YouTube' },
    { packageName: 'com.reddit.frontpage', appName: 'Reddit' },
    { packageName: 'com.pinterest', appName: 'Pinterest' },
    { packageName: 'com.linkedin.android', appName: 'LinkedIn' },
    { packageName: 'com.whatsapp', appName: 'WhatsApp' },
];

const MOCK_USAGE_STATS: AppUsageStats[] = [
    { packageName: 'com.instagram.android', appName: 'Instagram', totalTimeInForeground: 2700000, lastTimeUsed: Date.now() - 3600000, launchCount: 12 },
    { packageName: 'com.zhiliaoapp.musically', appName: 'TikTok', totalTimeInForeground: 5400000, lastTimeUsed: Date.now() - 7200000, launchCount: 8 },
    { packageName: 'com.twitter.android', appName: 'X (Twitter)', totalTimeInForeground: 1800000, lastTimeUsed: Date.now() - 1800000, launchCount: 15 },
    { packageName: 'com.google.android.youtube', appName: 'YouTube', totalTimeInForeground: 3600000, lastTimeUsed: Date.now() - 900000, launchCount: 6 },
    { packageName: 'com.reddit.frontpage', appName: 'Reddit', totalTimeInForeground: 2100000, lastTimeUsed: Date.now() - 5400000, launchCount: 10 },
];

// Exported service class
class AppBlockingService {
    private isNativeAvailable: boolean;
    private listeners: EmitterSubscription[] = [];

    constructor() {
        this.isNativeAvailable = !!NativeAppBlocker && Platform.OS === 'android';
    }

    get hasNativeSupport(): boolean {
        return this.isNativeAvailable;
    }

    // Permission management
    async hasUsageStatsPermission(): Promise<boolean> {
        if (!this.isNativeAvailable) return true; // Mock: always granted
        return NativeAppBlocker!.hasUsageStatsPermission();
    }

    async requestUsageStatsPermission(): Promise<void> {
        if (!this.isNativeAvailable) return;
        return NativeAppBlocker!.requestUsageStatsPermission();
    }

    async hasAccessibilityPermission(): Promise<boolean> {
        if (!this.isNativeAvailable) return true;
        return NativeAppBlocker!.hasAccessibilityPermission();
    }

    async requestAccessibilityPermission(): Promise<void> {
        if (!this.isNativeAvailable) return;
        return NativeAppBlocker!.requestAccessibilityPermission();
    }

    async hasOverlayPermission(): Promise<boolean> {
        if (!this.isNativeAvailable) return true;
        return NativeAppBlocker!.hasOverlayPermission();
    }

    async requestOverlayPermission(): Promise<void> {
        if (!this.isNativeAvailable) return;
        return NativeAppBlocker!.requestOverlayPermission();
    }

    async checkAllPermissions(): Promise<{
        usageStats: boolean;
        accessibility: boolean;
        overlay: boolean;
    }> {
        const [usageStats, accessibility, overlay] = await Promise.all([
            this.hasUsageStatsPermission(),
            this.hasAccessibilityPermission(),
            this.hasOverlayPermission(),
        ]);
        return { usageStats, accessibility, overlay };
    }

    // App listing
    async getInstalledApps(): Promise<InstalledApp[]> {
        if (!this.isNativeAvailable) return MOCK_INSTALLED_APPS;
        return NativeAppBlocker!.getInstalledApps();
    }

    async getAppUsageStats(days: number = 7): Promise<AppUsageStats[]> {
        if (!this.isNativeAvailable) return MOCK_USAGE_STATS;
        const endTime = Date.now();
        const startTime = endTime - days * 24 * 60 * 60 * 1000;
        return NativeAppBlocker!.getAppUsageStats(startTime, endTime);
    }

    // Blocking
    async setBlockedApps(packageNames: string[]): Promise<void> {
        if (!this.isNativeAvailable) {
            console.log('[Mock] Setting blocked apps:', packageNames);
            return;
        }
        return NativeAppBlocker!.setBlockedApps(packageNames);
    }

    async getBlockedApps(): Promise<string[]> {
        if (!this.isNativeAvailable) return [];
        return NativeAppBlocker!.getBlockedApps();
    }

    // Service control
    async startBlockingService(): Promise<void> {
        if (!this.isNativeAvailable) {
            console.log('[Mock] Starting blocking service');
            return;
        }
        return NativeAppBlocker!.startBlockingService();
    }

    async stopBlockingService(): Promise<void> {
        if (!this.isNativeAvailable) {
            console.log('[Mock] Stopping blocking service');
            return;
        }
        return NativeAppBlocker!.stopBlockingService();
    }

    async isBlockingServiceRunning(): Promise<boolean> {
        if (!this.isNativeAvailable) return true; // Mock: always running
        return NativeAppBlocker!.isBlockingServiceRunning();
    }

    // Event listeners
    onAppBlocked(callback: (attempt: BlockedAppAttempt) => void): () => void {
        if (!eventEmitter) {
            // Mock: simulate random blocks
            const interval = setInterval(() => {
                const mockApp = MOCK_INSTALLED_APPS[Math.floor(Math.random() * 3)];
                callback({
                    packageName: mockApp.packageName,
                    appName: mockApp.appName,
                    timestamp: Date.now(),
                    wasBlocked: true,
                });
            }, 30000); // Every 30 seconds in dev

            return () => clearInterval(interval);
        }

        const subscription = eventEmitter.addListener('onAppBlocked', callback);
        this.listeners.push(subscription);
        return () => subscription.remove();
    }

    cleanup(): void {
        this.listeners.forEach(l => l.remove());
        this.listeners = [];
    }
}

// Export singleton instance
export const appBlockingService = new AppBlockingService();
export default appBlockingService;
