// Pick Addiction - RNEUI Clean Design
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, CheckBox } from '@rneui/themed';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors } from '../../src/lib/theme';
import { ADDICTION_CATEGORIES } from '../../src/lib/constants';
import { useStore } from '../../src/lib/store';

export default function PickAddictionScreen() {
    const insets = useSafeAreaInsets();
    const [selected, setSelected] = useState<string[]>([]);
    const { addBlockedItem, subscriptionStatus } = useStore();

    const isFree = subscriptionStatus === 'free';

    const toggle = (id: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setSelected(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) :
                (isFree && prev.length >= 1) ? prev : [...prev, id]
        );
    };

    const handleContinue = () => {
        selected.forEach(categoryId => {
            const cat = ADDICTION_CATEGORIES.find(c => c.id === categoryId);
            if (cat) {
                cat.apps.forEach(app => {
                    addBlockedItem({
                        type: 'app',
                        identifier: app.packageName,
                        name: app.name,
                        emoji: app.emoji,
                        packageName: app.packageName,
                    });
                });
            }
        });
        router.push('/onboarding/choose-mode');
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.step}>STEP 1 OF 2</Text>
                <Text h2 style={styles.title}>What's stealing{'\n'}your time?</Text>
                <Text style={styles.subtitle}>Select categories to block</Text>
            </View>

            {/* List */}
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {ADDICTION_CATEGORIES.map(cat => (
                    <CheckBox
                        key={cat.id}
                        checked={selected.includes(cat.id)}
                        onPress={() => toggle(cat.id)}
                        containerStyle={[styles.checkItem, selected.includes(cat.id) && styles.checkItemSelected]}
                        textStyle={styles.checkText}
                        title={
                            <View style={styles.checkContent}>
                                <Text style={styles.emoji}>{cat.emoji}</Text>
                                <View style={styles.checkInfo}>
                                    <Text style={styles.checkTitle}>{cat.name}</Text>
                                    <Text style={styles.checkDesc}>{cat.description}</Text>
                                </View>
                            </View>
                        }
                        checkedIcon="checkbox-marked-circle"
                        uncheckedIcon="checkbox-blank-circle-outline"
                        iconType="material-community"
                        checkedColor={colors.accent}
                        uncheckedColor={colors.text.tertiary}
                    />
                ))}
            </ScrollView>

            {/* Footer */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
                <Button
                    title="Continue"
                    disabled={selected.length === 0}
                    onPress={handleContinue}
                    buttonStyle={styles.continueBtn}
                />
            </View>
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
        paddingHorizontal: 24,
        paddingTop: 24,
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
        paddingHorizontal: 16,
        paddingBottom: 20,
    },

    // CheckBox
    checkItem: {
        backgroundColor: colors.background.secondary,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        marginLeft: 0,
        marginRight: 0,
        marginVertical: 5,
        padding: 12,
    },
    checkItemSelected: {
        borderColor: colors.accent,
        backgroundColor: `${colors.accent}10`,
    },
    checkText: {
        flex: 1,
    },
    checkContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginLeft: 8,
    },
    emoji: {
        fontSize: 28,
    },
    checkInfo: {
        flex: 1,
    },
    checkTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    checkDesc: {
        fontSize: 13,
        color: colors.text.tertiary,
        marginTop: 2,
    },

    // Footer
    footer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    continueBtn: {
        paddingVertical: 16,
    },
});
