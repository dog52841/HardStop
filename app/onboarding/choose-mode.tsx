// Choose Mode - RNEUI Clean Design
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, Icon } from '@rneui/themed';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors } from '../../src/lib/theme';
import { ENFORCEMENT_MODES } from '../../src/lib/constants';
import { useStore, EnforcementModeId } from '../../src/lib/store';

export default function ChooseModeScreen() {
    const insets = useSafeAreaInsets();
    const { subscriptionStatus, setEnforcementMode, completeOnboarding } = useStore();
    const [selected, setSelected] = useState<EnforcementModeId>('soft');

    const isPro = subscriptionStatus !== 'free';

    const handleSelect = (id: string, isPremium: boolean) => {
        if (isPremium && !isPro) {
            router.push('/paywall');
            return;
        }
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setSelected(id as EnforcementModeId);
    };

    const handleComplete = () => {
        setEnforcementMode(selected);
        completeOnboarding();
        router.replace('/home');
    };

    const getModeColor = (id: string) => {
        switch (id) {
            case 'soft': return colors.success;
            case 'hard': return colors.warning;
            case 'nuclear': return colors.error;
            default: return colors.text.primary;
        }
    };

    const getModeIcon = (id: string) => {
        switch (id) {
            case 'soft': return 'leaf';
            case 'hard': return 'flash';
            case 'nuclear': return 'nuclear';
            default: return 'shield';
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Back */}
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                <Icon name="chevron-back" type="ionicon" size={24} color={colors.text.primary} />
            </TouchableOpacity>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.step}>STEP 2 OF 2</Text>
                <Text h2 style={styles.title}>How much{'\n'}friction?</Text>
                <Text style={styles.subtitle}>Higher friction = stronger results</Text>
            </View>

            {/* Modes */}
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {ENFORCEMENT_MODES.map(mode => {
                    const isLocked = mode.isPro && !isPro;
                    const color = isLocked ? colors.text.tertiary : getModeColor(mode.id);
                    const isSelected = selected === mode.id;

                    return (
                        <TouchableOpacity
                            key={mode.id}
                            style={[styles.card, isSelected && { borderColor: color, backgroundColor: `${color}15` }]}
                            onPress={() => handleSelect(mode.id, mode.isPro)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.cardTop}>
                                <View style={[styles.modeIcon, { backgroundColor: `${color}20` }]}>
                                    <Icon name={getModeIcon(mode.id)} type="ionicon" size={20} color={color} />
                                </View>

                                <View style={styles.cardContent}>
                                    <View style={styles.nameRow}>
                                        <Text style={[styles.modeName, { color }]}>{mode.name}</Text>
                                        {mode.isPro && !isPro && (
                                            <View style={styles.proBadge}>
                                                <Icon name="lock-closed" type="ionicon" size={10} color={colors.text.tertiary} />
                                                <Text style={styles.proText}>PRO</Text>
                                            </View>
                                        )}
                                    </View>
                                    <Text style={styles.modeDesc} numberOfLines={2}>{mode.description}</Text>
                                </View>

                                <View style={[styles.radio, isSelected && { borderColor: color, backgroundColor: color }]}>
                                    {isSelected && <Icon name="checkmark" type="ionicon" size={14} color="#FFF" />}
                                </View>
                            </View>

                            {/* Intensity bars */}
                            <View style={styles.bars}>
                                {[1, 2, 3].map(level => (
                                    <View
                                        key={level}
                                        style={[styles.bar, { backgroundColor: level <= mode.frictionLevel ? color : colors.background.tertiary }]}
                                    />
                                ))}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Footer */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <Button title="Start Blocking" onPress={handleComplete} buttonStyle={styles.startBtn} />
                <Text style={styles.hint}>You can change this anytime</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },

    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 20,
        marginTop: 8,
    },

    // Header
    header: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 16,
    },
    step: {
        fontSize: 11,
        letterSpacing: 1,
        color: colors.accent,
        marginBottom: 12,
    },
    title: {
        color: colors.text.primary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: colors.text.secondary,
    },

    // Scroll
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
        gap: 12,
    },

    // Card
    card: {
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
    },
    cardTop: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    modeIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardContent: {
        flex: 1,
        gap: 4,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    modeName: {
        fontSize: 17,
        fontWeight: '600',
    },
    modeDesc: {
        fontSize: 13,
        color: colors.text.secondary,
    },
    proBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        backgroundColor: colors.background.tertiary,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    proText: {
        fontSize: 9,
        fontWeight: '600',
        color: colors.text.tertiary,
    },
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bars: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 14,
    },
    bar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },

    // Footer
    footer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        alignItems: 'center',
    },
    startBtn: {
        width: '100%',
        paddingVertical: 16,
    },
    hint: {
        fontSize: 13,
        color: colors.text.tertiary,
    },
});
