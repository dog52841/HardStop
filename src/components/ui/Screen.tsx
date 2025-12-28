import React from 'react';
import { View, StyleSheet, ViewStyle, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../lib/theme';

interface ScreenProps {
    children: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
    safe?: boolean;
}

export function Screen({ children, style, safe = true }: ScreenProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[
            styles.base,
            safe && {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
            },
            style as any
        ]}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
});
