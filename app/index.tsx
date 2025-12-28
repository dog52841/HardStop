import React from 'react';
import { View, StyleSheet, Image, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../src/lib/theme';
import { Text, Button, Screen } from '../src/components/ui';
import { useStore } from '../src/lib/store';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
    const { hasCompletedOnboarding } = useStore();

    const handleStart = () => {
        if (hasCompletedOnboarding) {
            router.replace('/home');
        } else {
            router.push('/onboarding/pick-addiction');
        }
    };

    return (
        <Screen style={styles.container}>
            <View style={styles.content}>
                {/* Top Spacer */}
                <View style={{ flex: 1 }} />

                {/* Logo/Icon */}
                <View style={styles.logoContainer}>
                    <View style={styles.logoCircle}>
                        <Ionicons name="hand-left" size={60} color={theme.colors.primary} />
                    </View>
                </View>

                {/* Text content */}
                <View style={styles.textContainer}>
                    <Text variant="hero" align="center">HardStop.</Text>
                    <Text variant="title3" align="center" color="textSecondary" style={styles.subtitle}>
                        Break the loop.{'\n'}Take back your time.
                    </Text>
                </View>

                <View style={styles.features}>
                    <FeatureItem
                        icon="shield-checkmark-outline"
                        title="Native Blocking"
                        desc="Apps stay closed. No excuses."
                    />
                    <FeatureItem
                        icon="flash-outline"
                        title="Nuclear Mode"
                        desc="Unstoppable discipline triggers."
                    />
                    <FeatureItem
                        icon="analytics-outline"
                        title="Privacy First"
                        desc="On-device data only."
                    />
                </View>

                <View style={{ flex: 1 }} />

                {/* CTA */}
                <View style={styles.footer}>
                    <Button
                        title="Get Started"
                        onPress={handleStart}
                        style={styles.button}
                    />
                    <Text variant="footnote" color="textTertiary" align="center" style={styles.terms}>
                        By continuing, you choose growth over scrolling.
                    </Text>
                </View>
            </View>
        </Screen>
    );
}

function FeatureItem({ icon, title, desc }: { icon: any; title: string; desc: string }) {
    return (
        <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
                <Ionicons name={icon} size={22} color={theme.colors.primary} />
            </View>
            <View>
                <Text variant="callout">{title}</Text>
                <Text variant="caption" color="textSecondary">{desc}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        paddingHorizontal: theme.spacing.lg,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: `${theme.colors.primary}10`,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: `${theme.colors.primary}20`,
    },
    textContainer: {
        marginBottom: theme.spacing.xxl,
    },
    subtitle: {
        marginTop: theme.spacing.md,
    },
    features: {
        gap: theme.spacing.lg,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
    },
    featureIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: theme.colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        marginBottom: 40,
    },
    button: {
        width: '100%',
        marginBottom: theme.spacing.md,
    },
    terms: {
        paddingHorizontal: 20,
    },
});
