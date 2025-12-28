import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable, Animated } from 'react-native';
import { theme } from '../../lib/theme';

interface CardProps {
    children: React.ReactNode;
    variant?: 'default' | 'secondary' | 'outline' | 'glass';
    onPress?: () => void;
    style?: ViewStyle | ViewStyle[];
}

export function Card({ children, variant = 'default', onPress, style }: CardProps) {
    const getVariantStyle = () => {
        switch (variant) {
            case 'secondary':
                return { backgroundColor: theme.colors.secondary };
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    borderWidth: 1.5,
                    borderColor: theme.colors.border
                };
            case 'glass':
                return {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderWidth: 1,
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                };
            case 'default':
            default:
                return { backgroundColor: theme.colors.card };
        }
    };

    const Container = onPress ? Pressable : View;

    return (
        <Container
            onPress={onPress}
            style={[styles.base, getVariantStyle(), style as any]}
        >
            {children}
        </Container>
    );
}

const styles = StyleSheet.create({
    base: {
        borderRadius: theme.radius.lg,
        padding: theme.spacing.md,
        overflow: 'hidden',
    },
});
