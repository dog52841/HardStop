// Modern Design System - Ultra Premium minimalist style
export const theme = {
    colors: {
        // Backgrounds
        background: '#000000',
        secondary: '#121212',
        card: '#1C1C1E',
        elevated: '#2C2C2E',

        // Brand
        primary: '#5B5FED',
        accent: '#5B5FED',

        // Text
        text: '#FFFFFF',
        textSecondary: '#8E8E93',
        textTertiary: '#48484A',

        // Semantic
        success: '#34C759',
        warning: '#FF9F0A',
        error: '#FF453A',
        gold: '#FFD60A',

        // Borders
        border: '#2C2C2E',
        borderSubtle: 'rgba(255, 255, 255, 0.05)',
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },

    radius: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 20,
        xl: 28,
        full: 9999,
    },

    fonts: {
        regular: 'Inter_400Regular',
        medium: 'Inter_500Medium',
        semibold: 'Inter_600SemiBold',
        bold: 'Inter_700Bold',
    },

    typography: {
        hero: { fontSize: 48, lineHeight: 56, fontFamily: 'Inter_700Bold', letterSpacing: -2 },
        largeTitle: { fontSize: 34, lineHeight: 41, fontFamily: 'Inter_700Bold', letterSpacing: -1 },
        title1: { fontSize: 28, lineHeight: 34, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
        title2: { fontSize: 22, lineHeight: 28, fontFamily: 'Inter_600SemiBold', letterSpacing: -0.3 },
        title3: { fontSize: 20, lineHeight: 25, fontFamily: 'Inter_600SemiBold', letterSpacing: -0.2 },
        body: { fontSize: 17, lineHeight: 22, fontFamily: 'Inter_400Regular', letterSpacing: -0.1 },
        callout: { fontSize: 16, lineHeight: 21, fontFamily: 'Inter_500Medium', letterSpacing: 0 },
        subheadline: { fontSize: 15, lineHeight: 20, fontFamily: 'Inter_400Regular', letterSpacing: 0 },
        footnote: { fontSize: 13, lineHeight: 18, fontFamily: 'Inter_400Regular', letterSpacing: 0.1 },
        caption: { fontSize: 12, lineHeight: 16, fontFamily: 'Inter_500Medium', letterSpacing: 0.2 },
        label: { fontSize: 11, lineHeight: 13, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, textTransform: 'uppercase' },
    },
};

export type Theme = typeof theme;
export default theme;
