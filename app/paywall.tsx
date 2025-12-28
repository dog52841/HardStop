// Paywall - RNEUI Clean Design
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Button, Icon, CheckBox } from '@rneui/themed';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors } from '../src/lib/theme';
import { useStore } from '../src/lib/store';

type Plan = 'monthly' | 'yearly';

export default function PaywallScreen() {
    const insets = useSafeAreaInsets();
    const [plan, setPlan] = useState<Plan>('yearly');
    const [loading, setLoading] = useState(false);
    const { setSubscription } = useStore();

    const handlePurchase = () => {
        setLoading(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        setTimeout(() => {
            setSubscription(
                plan === 'yearly' ? 'pro_yearly' : 'pro_monthly',
                new Date(Date.now() + (plan === 'yearly' ? 365 : 30) * 86400000).toISOString()
            );
            setLoading(false);
            router.back();
        }, 1500);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + 24 }]}>
            {/* Close */}
            <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
                <Icon name="close" type="ionicon" size={24} color={colors.text.secondary} />
            </TouchableOpacity>

            {/* Hero */}
            <View style={styles.hero}>
                <View style={styles.proBadge}>
                    <Icon name="star" type="ionicon" size={18} color={colors.gold} />
                    <Text style={styles.proText}>Pro</Text>
                </View>
                <Text h2 style={styles.heroTitle}>Unlock full{'\n'}protection</Text>
            </View>

            {/* Features */}
            <View style={styles.features}>
                <FeatureItem icon="nuclear" text="Nuclear Mode enforcement" />
                <FeatureItem icon="infinite" text="Unlimited app blocking" />
                <FeatureItem icon="calendar" text="Custom schedules" />
                <FeatureItem icon="shield-checkmark" text="Streak protection" />
            </View>

            {/* Plans */}
            <View style={styles.plans}>
                <TouchableOpacity
                    style={[styles.planCard, plan === 'yearly' && styles.planSelected]}
                    onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setPlan('yearly'); }}
                    activeOpacity={0.8}
                >
                    {plan === 'yearly' && <View style={styles.bestBadge}><Text style={styles.bestText}>BEST</Text></View>}
                    <View style={styles.planInfo}>
                        <Text style={styles.planName}>Yearly</Text>
                        <Text style={styles.planMeta}>$2.50/month</Text>
                    </View>
                    <Text style={[styles.planPrice, plan === 'yearly' && { color: colors.gold }]}>$29.99</Text>
                    <View style={[styles.radio, plan === 'yearly' && styles.radioSelected]}>
                        {plan === 'yearly' && <Icon name="checkmark" type="ionicon" size={12} color="#000" />}
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.planCard, plan === 'monthly' && styles.planSelected]}
                    onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setPlan('monthly'); }}
                    activeOpacity={0.8}
                >
                    <View style={styles.planInfo}>
                        <Text style={styles.planName}>Monthly</Text>
                        <Text style={styles.planMeta}>Cancel anytime</Text>
                    </View>
                    <Text style={styles.planPrice}>$4.99</Text>
                    <View style={[styles.radio, plan === 'monthly' && styles.radioSelected]}>
                        {plan === 'monthly' && <Icon name="checkmark" type="ionicon" size={12} color="#000" />}
                    </View>
                </TouchableOpacity>
            </View>

            {/* CTA */}
            <View style={styles.cta}>
                <Button
                    title={loading ? 'Processing...' : 'Continue'}
                    buttonStyle={styles.continueBtn}
                    loading={loading}
                    onPress={handlePurchase}
                />
                <Button type="clear" title="Restore" titleStyle={styles.restoreBtn} />
            </View>
        </View>
    );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
    return (
        <View style={styles.feature}>
            <Icon name={icon} type="ionicon" size={18} color={colors.accent} />
            <Text style={styles.featureText}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
        paddingHorizontal: 24,
        justifyContent: 'space-between',
    },
    closeBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-end',
        marginTop: 8,
    },

    // Hero
    hero: {
        alignItems: 'center',
    },
    proBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: `${colors.gold}15`,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 20,
    },
    proText: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.gold,
    },
    heroTitle: {
        color: colors.text.primary,
        textAlign: 'center',
    },

    // Features
    features: {
        gap: 10,
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: colors.background.secondary,
        padding: 14,
        borderRadius: 12,
    },
    featureText: {
        fontSize: 15,
        color: colors.text.secondary,
    },

    // Plans
    plans: {
        gap: 10,
    },
    planCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.secondary,
        borderRadius: 14,
        padding: 16,
        gap: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    planSelected: {
        backgroundColor: `${colors.gold}10`,
        borderColor: colors.gold,
    },
    bestBadge: {
        position: 'absolute',
        top: -8,
        left: 16,
        backgroundColor: colors.gold,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    bestText: {
        color: '#000',
        fontSize: 9,
        fontWeight: '700',
    },
    planInfo: {
        flex: 1,
    },
    planName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    planMeta: {
        fontSize: 13,
        color: colors.text.secondary,
        marginTop: 2,
    },
    planPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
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
    radioSelected: {
        backgroundColor: colors.gold,
        borderColor: colors.gold,
    },

    // CTA
    cta: {
        gap: 12,
        alignItems: 'center',
    },
    continueBtn: {
        width: '100%',
        backgroundColor: colors.gold,
        paddingVertical: 16,
    },
    restoreBtn: {
        color: colors.text.secondary,
        fontSize: 14,
    },
});
