import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle, StyleSheet } from 'react-native';
import { theme } from '../../lib/theme';

export type TextVariant = keyof typeof theme.typography;

export interface TextProps extends RNTextProps {
    variant?: TextVariant;
    color?: keyof typeof theme.colors | string;
    align?: TextStyle['textAlign'];
    weight?: TextStyle['fontWeight'];
    style?: TextStyle | TextStyle[];
}

export function Text({
    variant = 'body',
    color = 'text',
    align = 'left',
    weight,
    style,
    children,
    ...props
}: TextProps) {
    const textColor = (theme.colors as any)[color] || color;

    return (
        <RNText
            style={[
                styles.base,
                theme.typography[variant] as any,
                { color: textColor, textAlign: align },
                weight ? { fontWeight: weight } : null,
                style,
            ]}
            {...props}
        >
            {children}
        </RNText>
    );
}

const styles = StyleSheet.create({
    base: {
        padding: 0,
        margin: 0,
    },
});
