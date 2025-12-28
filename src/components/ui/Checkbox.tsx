import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../lib/theme';
import { Text } from './Text';

interface CheckboxProps {
    label: string;
    checked: boolean;
    onPress: () => void;
    description?: string;
    icon?: string;
}

export function Checkbox({ label, checked, onPress, description, icon }: CheckboxProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.container,
                checked && styles.containerChecked
            ]}
            activeOpacity={0.7}
        >
            <View style={styles.iconContent}>
                {icon ? (
                    <View style={styles.appIcon}>
                        <Text variant="title3">{icon}</Text>
                    </View>
                ) : null}
                <View style={styles.textContainer}>
                    <Text variant="callout" color={checked ? 'text' : 'text'}>{label}</Text>
                    {description ? (
                        <Text variant="caption" color="textSecondary">{description}</Text>
                    ) : null}
                </View>
            </View>

            <View style={[
                styles.box,
                checked && styles.boxChecked
            ]}>
                {checked && <Ionicons name="checkmark" size={16} color="white" />}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: theme.colors.card,
        padding: theme.spacing.md,
        borderRadius: theme.radius.md,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    containerChecked: {
        borderColor: theme.colors.primary,
        backgroundColor: `${theme.colors.primary}10`,
    },
    iconContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    appIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: theme.colors.elevated,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    box: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: theme.colors.elevated,
        justifyContent: 'center',
        alignItems: 'center',
    },
    boxChecked: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
});
