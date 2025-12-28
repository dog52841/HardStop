import React, { useRef } from 'react';
import {
    Pressable,
    StyleSheet,
    Animated,
    ViewStyle,
    TextStyle,
    ActivityIndicator,
    View
} from 'react-native';
import { theme } from '../../lib/theme';
import { Text } from './Text';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    disabled?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
    titleStyle?: TextStyle;
}

export function Button({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    style,
    titleStyle,
}: ButtonProps) {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.96,
            useNativeDriver: true,
            speed: 20,
            bounciness: 0,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            speed: 20,
            bounciness: 12,
        }).start();
    };

    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    container: { backgroundColor: theme.colors.primary },
                    text: { color: theme.colors.text },
                };
            case 'secondary':
                return {
                    container: { backgroundColor: theme.colors.secondary },
                    text: { color: theme.colors.text },
                };
            case 'outline':
                return {
                    container: {
                        backgroundColor: 'transparent',
                        borderWidth: 1.5,
                        borderColor: theme.colors.border
                    },
                    text: { color: theme.colors.text },
                };
            case 'ghost':
                return {
                    container: { backgroundColor: 'transparent' },
                    text: { color: theme.colors.primary },
                };
            case 'danger':
                return {
                    container: { backgroundColor: 'rgba(255, 69, 58, 0.15)', borderWidth: 1, borderColor: theme.colors.error },
                    text: { color: theme.colors.error },
                };
            default:
                return { container: {}, text: {} };
        }
    };

    const sizeStyles = {
        sm: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10 },
        md: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: 14 },
        lg: { paddingVertical: 18, paddingHorizontal: 32, borderRadius: 18 },
    };

    const vStyles = getVariantStyles();

    return (
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled || loading}
                style={[
                    styles.base,
                    sizeStyles[size] as any,
                    vStyles.container,
                    (disabled || loading) && styles.disabled,
                    style as any,
                ]}
            >
                {loading ? (
                    <ActivityIndicator color={variant === 'primary' ? '#FFF' : theme.colors.primary} />
                ) : (
                    <View style={styles.content}>
                        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
                        <Text
                            variant={size === 'sm' ? 'label' : 'callout'}
                            style={[vStyles.text, titleStyle]}
                        >
                            {title}
                        </Text>
                        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
                    </View>
                )}
            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    disabled: {
        opacity: 0.5,
    },
    iconLeft: {
        marginRight: 8,
    },
    iconRight: {
        marginLeft: 8,
    },
});
