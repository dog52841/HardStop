// Settings Screen - RNEUI Clean Design
import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Text, Button, Icon, ListItem, Switch } from '@rneui/themed';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors } from '../src/lib/theme';
import { useStore } from '../src/lib/store';
import { ENFORCEMENT_MODES } from '../src/lib/constants';

export default function SettingsScreen() {
    const insets = useSafeAreaInsets();
    const {
        subscriptionStatus,
        enforcementMode,
        blockedItems,
        longestStreak,
        totalTimeSavedMinutes,
        totalBlocksAllTime,
        isBlockingActive,
        setBlockingActive,
    } = useStore();

    const isPro = subscriptionStatus !== 'free';
    const currentMode = ENFORCEMENT_MODES.find(m => m.id === enforcementMode);

    const formatTime = (mins: number): string => {
        if (mins < 60) return `${mins}m`;
        const h = Math.floor(mins / 60);
        return `${h}h`;
    };

    const toggleBlocking = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setBlockingActive(!isBlockingActive);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Icon name="chevron-back" type="ionicon" size={24} color={colors.text.primary} />
                </TouchableOpacity>
                <Text h3 style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Pro Card */}
                <TouchableOpacity
                    style={[styles.proCard, isPro && styles.proCardActive]}
                    onPress={() => !isPro && router.push('/paywall')}
                    activeOpacity={isPro ? 1 : 0.8}
                >
                    <View style={[styles.proIcon, isPro && styles.proIconActive]}>
                        <Icon name={isPro ? 'star' : 'star-outline'} type="ionicon" size={22} color={isPro ? colors.gold : colors.text.tertiary} />
                    </View>
                    <View style={styles.proContent}>
                        <Text style={[styles.proTitle, isPro && { color: colors.gold }]}>
                            {isPro ? 'Pro' : 'Free'}
                        </Text>
                        <Text style={styles.proSubtitle}>{isPro ? 'All features' : 'Tap to upgrade'}</Text>
                    </View>
                    {!isPro && <Icon name="chevron-forward" type="ionicon" size={18} color={colors.text.tertiary} />}
                </TouchableOpacity>

                {/* Protection */}
                <Text style={styles.sectionTitle}>PROTECTION</Text>
                <ListItem containerStyle={styles.listItem}>
                    <Icon
                        name="shield"
                        type="ionicon"
                        size={18}
                        color={isBlockingActive ? colors.success : colors.text.tertiary}
                        containerStyle={[styles.listIcon, { backgroundColor: isBlockingActive ? `${colors.success}20` : colors.background.tertiary }]}
                    />
                    <ListItem.Content>
                        <ListItem.Title style={styles.listTitle}>App Blocking</ListItem.Title>
                        <ListItem.Subtitle style={styles.listSubtitle}>{isBlockingActive ? 'Active' : 'Paused'}</ListItem.Subtitle>
                    </ListItem.Content>
                    <Switch value={isBlockingActive} onValueChange={toggleBlocking} />
                </ListItem>

                {/* Mode */}
                <Text style={styles.sectionTitle}>ENFORCEMENT</Text>
                <ListItem containerStyle={styles.listItem} onPress={() => router.push('/onboarding/choose-mode')}>
                    <Icon
                        name={enforcementMode === 'soft' ? 'leaf' : enforcementMode === 'hard' ? 'flash' : 'nuclear'}
                        type="ionicon"
                        size={18}
                        color={enforcementMode === 'soft' ? colors.success : enforcementMode === 'hard' ? colors.warning : colors.error}
                        containerStyle={[styles.listIcon, {
                            backgroundColor: enforcementMode === 'soft' ? `${colors.success}20` :
                                enforcementMode === 'hard' ? `${colors.warning}20` :
                                    `${colors.error}20`
                        }]}
                    />
                    <ListItem.Content>
                        <ListItem.Title style={styles.listTitle}>{currentMode?.name || 'Mode'}</ListItem.Title>
                        <ListItem.Subtitle style={styles.listSubtitle}>{currentMode?.description.split('.')[0]}</ListItem.Subtitle>
                    </ListItem.Content>
                    <Icon name="chevron-forward" type="ionicon" size={16} color={colors.text.tertiary} />
                </ListItem>

                <ListItem containerStyle={styles.listItem} onPress={() => router.push('/onboarding/pick-addiction')}>
                    <Icon name="apps" type="ionicon" size={18} color={colors.accent} containerStyle={[styles.listIcon, { backgroundColor: `${colors.accent}20` }]} />
                    <ListItem.Content>
                        <ListItem.Title style={styles.listTitle}>Blocked Apps</ListItem.Title>
                        <ListItem.Subtitle style={styles.listSubtitle}>{blockedItems.length} apps</ListItem.Subtitle>
                    </ListItem.Content>
                    <Icon name="chevron-forward" type="ionicon" size={16} color={colors.text.tertiary} />
                </ListItem>

                {/* Stats */}
                <Text style={styles.sectionTitle}>PROGRESS</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Text style={[styles.statValue, { color: colors.success }]}>{formatTime(totalTimeSavedMinutes)}</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.statValue, { color: colors.warning }]}>{longestStreak}</Text>
                        <Text style={styles.statLabel}>Best streak</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.statValue, { color: colors.accent }]}>{totalBlocksAllTime}</Text>
                        <Text style={styles.statLabel}>Blocks</Text>
                    </View>
                </View>

                {/* Other */}
                <Text style={styles.sectionTitle}>OTHER</Text>
                <ListItem containerStyle={styles.listItem} onPress={() => Linking.openSettings()}>
                    <Icon name="cog" type="ionicon" size={18} color={colors.text.secondary} containerStyle={[styles.listIcon, { backgroundColor: colors.background.tertiary }]} />
                    <ListItem.Content>
                        <ListItem.Title style={styles.listTitle}>App Settings</ListItem.Title>
                    </ListItem.Content>
                    <Icon name="open-outline" type="ionicon" size={16} color={colors.text.tertiary} />
                </ListItem>

                <Text style={styles.version}>HardStop v1.0.0</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        color: colors.text.primary,
    },

    scrollContent: {
        paddingHorizontal: 20,
    },

    // Pro Card
    proCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 16,
        gap: 14,
        marginBottom: 24,
    },
    proCardActive: {
        backgroundColor: `${colors.gold}10`,
        borderWidth: 1,
        borderColor: colors.gold,
    },
    proIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    proIconActive: {
        backgroundColor: `${colors.gold}20`,
    },
    proContent: {
        flex: 1,
    },
    proTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text.primary,
    },
    proSubtitle: {
        fontSize: 13,
        color: colors.text.secondary,
        marginTop: 2,
    },

    // Section
    sectionTitle: {
        fontSize: 11,
        letterSpacing: 1,
        color: colors.text.tertiary,
        marginBottom: 10,
        marginTop: 8,
    },

    // List
    listItem: {
        backgroundColor: colors.background.secondary,
        borderRadius: 14,
        marginVertical: 4,
        paddingVertical: 12,
    },
    listIcon: {
        width: 34,
        height: 34,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listTitle: {
        color: colors.text.primary,
        fontWeight: '500',
    },
    listSubtitle: {
        color: colors.text.tertiary,
        fontSize: 13,
        marginTop: 2,
    },

    // Stats
    statsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    statBox: {
        flex: 1,
        backgroundColor: colors.background.secondary,
        borderRadius: 14,
        padding: 14,
        alignItems: 'center',
        gap: 4,
    },
    statValue: {
        fontSize: 22,
        fontWeight: '700',
    },
    statLabel: {
        fontSize: 12,
        color: colors.text.tertiary,
    },

    version: {
        fontSize: 12,
        color: colors.text.tertiary,
        textAlign: 'center',
        marginTop: 32,
        opacity: 0.5,
    },
});
