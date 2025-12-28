import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { theme } from '../src/lib/theme';
import { useStore } from '../src/lib/store';
import { Text, Button, Card, Screen } from '../src/components/ui';
import { FrictionOverlay } from '../src/components/FrictionOverlay';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const {
        todayStats,
        blockedItems,
        enforcementMode,
        isBlockingActive,
        setBlockingActive,
        currentStreak
    } = useStore();

    const [overlayVisible, setOverlayVisible] = useState(false);
    const [targetApp, setTargetApp] = useState<{ name: string; packageName?: string } | null>(null);

    const stats = [
        { label: 'Blocks', value: todayStats.blocksTriggered, icon: 'shield-outline', color: theme.colors.primary },
        { label: 'Overrides', value: todayStats.overridesUsed, icon: 'arrow-redo-outline', color: theme.colors.warning },
        { label: 'Success', value: `${todayStats.blocksTriggered > 0 ? Math.round((todayStats.blocksTriggered / (todayStats.blocksTriggered + todayStats.overridesUsed)) * 100) : 100}%`, icon: 'trending-up-outline', color: theme.colors.success },
    ];

    const handleToggleActive = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setBlockingActive(!isBlockingActive);
    };

    const handleSimulateBlock = (app: any) => {
        setTargetApp({ name: app.name, packageName: app.packageName });
        setOverlayVisible(true);
    };

    return (
        <Screen style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text variant="title1">HardStop</Text>
                        <View style={styles.statusRow}>
                            <View style={[styles.statusDot, { backgroundColor: isBlockingActive ? theme.colors.success : theme.colors.textTertiary }]} />
                            <Text variant="caption" color="textSecondary">{isBlockingActive ? 'ACTIVE PROTECTION' : 'PROTECTION PAUSED'}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.settingsBtn}
                        onPress={() => router.push('/settings')}
                    >
                        <Ionicons name="settings-outline" size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>

                {/* Hero Section */}
                <View style={styles.hero}>
                    <Text variant="label" color="textSecondary" align="center" style={styles.heroLabel}>TIME SAVED TODAY</Text>
                    <View style={styles.timeContainer}>
                        <Text variant="hero" align="center">{todayStats.timeSavedMinutes}</Text>
                        <Text variant="title3" color="textSecondary" style={styles.minLabel}>min</Text>
                    </View>

                    <TouchableOpacity style={styles.streakBadge}>
                        <Text variant="caption" color="warning">🔥 {currentStreak} DAY STREAK</Text>
                    </TouchableOpacity>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <Card key={`stat-${index}`} style={styles.statCard} variant="glass">
                            <Ionicons name={stat.icon as any} size={20} color={stat.color} style={styles.statIcon} />
                            <Text variant="title2">{stat.value}</Text>
                            <Text variant="caption" color="textSecondary">{stat.label}</Text>
                        </Card>
                    ))}
                </View>

                {/* Blocked Apps */}
                <View style={styles.sectionHeader}>
                    <Text variant="title3">Blocked Apps</Text>
                    <TouchableOpacity onPress={() => router.push('/onboarding/pick-addiction')}>
                        <Text variant="callout" color="primary">Manage</Text>
                    </TouchableOpacity>
                </View>

                <Card style={styles.appListCard}>
                    {blockedItems.length > 0 ? (
                        blockedItems.map((item, index) => (
                            <View key={item.id}>
                                <TouchableOpacity
                                    style={styles.appRow}
                                    onPress={() => handleSimulateBlock(item)}
                                >
                                    <View style={styles.appIconContainer}>
                                        <Text variant="title3">{item.emoji}</Text>
                                    </View>
                                    <View style={styles.appInfo}>
                                        <Text variant="callout">{item.name}</Text>
                                        <Text variant="caption" color="textSecondary">Blocked since {new Date(item.blockedAt).toLocaleDateString()}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={theme.colors.textTertiary} />
                                </TouchableOpacity>
                                {index < blockedItems.length - 1 && <View style={styles.separator} />}
                            </View>
                        ))
                    ) : (
                        <View style={styles.emptyState}>
                            <Text variant="subheadline" color="textSecondary">No apps blocked yet</Text>
                            <Button
                                title="Add Apps"
                                variant="ghost"
                                size="sm"
                                onPress={() => router.push('/onboarding/pick-addiction')}
                            />
                        </View>
                    )}
                </Card>

                {/* Mode Info */}
                <Card style={styles.modeCard} variant="outline">
                    <View style={styles.modeHeader}>
                        <View style={styles.modeIconContainer}>
                            <Ionicons name="shield-checkmark" size={24} color={theme.colors.primary} />
                        </View>
                        <View style={styles.modeTextContainer}>
                            <Text variant="callout">Mode: {enforcementMode.toUpperCase()}</Text>
                            <Text variant="footnote" color="textSecondary">Higher friction = Better discipline</Text>
                        </View>
                        <Button
                            title="Change"
                            variant="outline"
                            size="sm"
                            onPress={() => router.push('/onboarding/choose-mode')}
                        />
                    </View>
                </Card>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Floating Action Button */}
            <View style={styles.fabContainer}>
                <Button
                    title={isBlockingActive ? "Pause Protection" : "Resume Protection"}
                    variant={isBlockingActive ? "danger" : "primary"}
                    onPress={handleToggleActive}
                    style={styles.fab}
                />
            </View>

            {targetApp && (
                <FrictionOverlay
                    visible={overlayVisible}
                    appName={targetApp.name}
                    onClose={() => setOverlayVisible(false)}
                    onBypass={() => {
                        setOverlayVisible(false);
                        // Handle actual bypass logic if needed
                    }}
                />
            )}
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: theme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: theme.spacing.xl,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    settingsBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: theme.colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    hero: {
        alignItems: 'center',
        marginVertical: theme.spacing.xl,
    },
    heroLabel: {
        letterSpacing: 1.5,
        marginBottom: theme.spacing.sm,
    },
    timeContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    minLabel: {
        marginLeft: 4,
    },
    streakBadge: {
        marginTop: theme.spacing.md,
        backgroundColor: 'rgba(255, 159, 10, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 159, 10, 0.15)',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.xl,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: theme.spacing.md,
    },
    statIcon: {
        marginBottom: theme.spacing.xs,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    appListCard: {
        padding: 0,
        marginBottom: theme.spacing.lg,
    },
    appRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
    },
    appIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: theme.colors.elevated,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    appInfo: {
        flex: 1,
    },
    separator: {
        height: 1,
        backgroundColor: theme.colors.borderSubtle,
        marginLeft: 48 + theme.spacing.md + theme.spacing.md,
    },
    emptyState: {
        padding: theme.spacing.xl,
        alignItems: 'center',
    },
    modeCard: {
        padding: theme.spacing.md,
    },
    modeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    modeIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(91, 95, 237, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    modeTextContainer: {
        flex: 1,
    },
    fabContainer: {
        position: 'absolute',
        bottom: 30,
        left: theme.spacing.lg,
        right: theme.spacing.lg,
    },
    fab: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
});
