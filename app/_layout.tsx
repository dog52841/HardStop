// Root Layout - Standard & Stable
import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { SafeAreaProvider } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
    });

    const onReady = useCallback(async () => {
        if (fontsLoaded) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded]);

    if (!fontsLoaded) return null;

    return (
        <SafeAreaProvider>
            <View style={styles.container} onLayout={onReady}>
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: '#000000' },
                        animation: 'simple_push',
                    }}
                >
                    <Stack.Screen name="index" />
                    <Stack.Screen name="onboarding/pick-addiction" options={{ animation: 'slide_from_right' }} />
                    <Stack.Screen name="onboarding/choose-mode" options={{ animation: 'slide_from_right' }} />
                    <Stack.Screen name="home" options={{ animation: 'fade' }} />
                    <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
                    <Stack.Screen name="paywall" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
                </Stack>
            </View>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
});
