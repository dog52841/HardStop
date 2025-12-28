// Friction Overlay - RNEUI Clean Design
import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Modal, TextInput, BackHandler, Animated } from 'react-native';
import { Text, Button, Icon } from '@rneui/themed';
import * as Haptics from 'expo-haptics';
import { colors } from '../lib/theme';
import { useStore } from '../lib/store';

interface FrictionOverlayProps {
    visible: boolean;
    appName: string;
    packageName?: string;
    onClose: () => void;
    onBypass: () => void;
}

type Stage = 'warning' | 'breathing' | 'reason';

export function FrictionOverlay({ visible, appName, onClose, onBypass }: FrictionOverlayProps) {
    const { enforcementMode, incrementBlocks, incrementOverrides, addTimeSaved } = useStore();

    const [stage, setStage] = useState<Stage>('warning');
    const [countdown, setCountdown] = useState(10);
    const [breathTime, setBreathTime] = useState(15);
    const [reason, setReason] = useState('');
    const [holding, setHolding] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const handler = BackHandler.addEventListener('hardwareBackPress', () => visible);
        return () => handler.remove();
    }, [visible]);

    useEffect(() => {
        if (visible) {
            setStage('warning');
            setCountdown(10);
            setReason('');
            setBreathTime(15);
            setHolding(false);
            incrementBlocks();
            Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }).start();
        } else if (!visible) {
            fadeAnim.setValue(0);
        }
    }, [visible]);

    useEffect(() => {
        if (visible && stage === 'warning' && enforcementMode === 'soft' && countdown > 0) {
            const t = setTimeout(() => setCountdown(c => c - 1), 1000);
            return () => clearTimeout(t);
        }
    }, [visible, stage, enforcementMode, countdown]);

    useEffect(() => {
        if (holding && breathTime > 0) {
            const t = setTimeout(() => setBreathTime(b => b - 1), 1000);
            return () => clearTimeout(t);
        } else if (holding && breathTime === 0) {
            setHolding(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
    }, [holding, breathTime]);

    useEffect(() => {
        if (holding) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scaleAnim, { toValue: 1.15, duration: 2000, useNativeDriver: true }),
                    Animated.timing(scaleAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
                ])
            ).start();
        } else {
            scaleAnim.setValue(1);
        }
    }, [holding]);

    const close = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        addTimeSaved(45);
        onClose();
    };

    const proceed = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        if (enforcementMode === 'soft' && countdown === 0) {
            incrementOverrides();
            onBypass();
        } else if (enforcementMode === 'hard') {
            setStage('breathing');
        } else if (enforcementMode === 'nuclear') {
            setStage('reason');
        }
    };

    const finishBreath = () => {
        incrementOverrides();
        onBypass();
    };

    const submitReason = () => {
        if (reason.length >= 50) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            incrementOverrides();
            onBypass();
        }
    };

    return (
        <Modal visible={visible} animationType="fade" transparent statusBarTranslucent>
            <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
                <View style={styles.container}>
                    {stage === 'warning' && (
                        <>
                            <View style={styles.iconWrap}>
                                <Icon name="pause" type="ionicon" size={36} color="#FFF" />
                            </View>
                            <Text h1 style={styles.title}>Wait.</Text>
                            <Text style={styles.subtext}>
                                Opening <Text style={{ color: colors.accent, fontWeight: '700' }}>{appName}</Text>
                            </Text>

                            <View style={styles.statsCard}>
                                <Text style={styles.statsLabel}>Average session</Text>
                                <Text h3 style={styles.statsValue}>45 minutes</Text>
                                <Text style={styles.statsQuestion}>Is it worth it?</Text>
                            </View>

                            <View style={styles.actions}>
                                <Button
                                    title="Stay focused"
                                    onPress={close}
                                    buttonStyle={styles.primaryBtn}
                                    containerStyle={{ width: '100%' }}
                                />

                                {enforcementMode === 'soft' && countdown > 0 ? (
                                    <View style={styles.countdown}>
                                        <View style={styles.track}>
                                            <View style={[styles.progress, { width: `${(10 - countdown) * 10}%` }]} />
                                        </View>
                                        <Text style={styles.countdownText}>Wait {countdown}s</Text>
                                    </View>
                                ) : (
                                    <Button
                                        title="Open anyway"
                                        onPress={proceed}
                                        type="outline"
                                        buttonStyle={styles.dangerBtn}
                                        titleStyle={{ color: colors.error }}
                                        containerStyle={{ width: '100%' }}
                                    />
                                )}
                            </View>
                        </>
                    )}

                    {stage === 'breathing' && (
                        <>
                            <Animated.View style={[styles.breathCircle, { transform: [{ scale: scaleAnim }] }]}>
                                <Text style={styles.breathText}>{breathTime}</Text>
                            </Animated.View>
                            <Text h2 style={styles.title}>Breathe</Text>
                            <Text style={styles.subtext}>
                                {holding ? 'Hold...' : breathTime === 0 ? 'Done.' : 'Deep breath in...'}
                            </Text>

                            <View style={styles.actions}>
                                {!holding && breathTime > 0 && (
                                    <Button
                                        title="Start Exercise"
                                        onPress={() => { setHolding(true); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); }}
                                        buttonStyle={styles.primaryBtn}
                                        containerStyle={{ width: '100%' }}
                                    />
                                )}
                                {breathTime === 0 && (
                                    <Button
                                        title="Continue to App"
                                        onPress={finishBreath}
                                        type="outline"
                                        buttonStyle={styles.dangerBtn}
                                        titleStyle={{ color: colors.error }}
                                        containerStyle={{ width: '100%' }}
                                    />
                                )}
                                <Button
                                    title="Create friction instead"
                                    onPress={close}
                                    type="clear"
                                    titleStyle={{ color: colors.text.secondary }}
                                />
                            </View>
                        </>
                    )}

                    {stage === 'reason' && (
                        <>
                            <View style={[styles.iconWrap, { backgroundColor: 'rgba(255,69,58,0.15)' }]}>
                                <Icon name="create" type="ionicon" size={32} color={colors.error} />
                            </View>
                            <Text h2 style={styles.title}>Justify</Text>
                            <Text style={styles.subtext}>Why do you need to open this?</Text>

                            <TextInput
                                style={styles.input}
                                placeholder="I need to check..."
                                placeholderTextColor={colors.text.tertiary}
                                multiline
                                numberOfLines={4}
                                value={reason}
                                onChangeText={setReason}
                                autoFocus
                                textAlignVertical="top"
                            />
                            <Text style={[styles.charCount, { color: reason.length >= 50 ? colors.success : colors.text.tertiary }]}>
                                {reason.length}/50 characters
                            </Text>

                            <View style={styles.actions}>
                                <Button
                                    title="Submit & Open"
                                    onPress={submitReason}
                                    disabled={reason.length < 50}
                                    buttonStyle={styles.dangerBtn}
                                    titleStyle={{ color: colors.error }}
                                    type="outline"
                                    containerStyle={{ width: '100%' }}
                                />
                                <Button
                                    title="Too much effort"
                                    onPress={close}
                                    type="clear"
                                    titleStyle={{ color: colors.text.secondary }}
                                />
                            </View>
                        </>
                    )}
                </View>
            </Animated.View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.96)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    container: {
        width: '100%',
        maxWidth: 340,
        alignItems: 'center',
    },
    iconWrap: {
        width: 72,
        height: 72,
        borderRadius: 24,
        backgroundColor: colors.accent,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },

    title: {
        color: colors.text.primary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtext: {
        fontSize: 16,
        color: colors.text.secondary,
        textAlign: 'center',
        marginBottom: 32,
    },

    statsCard: {
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        width: '100%',
        alignItems: 'center',
        marginBottom: 32,
    },
    statsLabel: {
        fontSize: 13,
        color: colors.text.tertiary,
        marginBottom: 4,
    },
    statsValue: {
        color: colors.text.primary,
        marginBottom: 8,
    },
    statsQuestion: {
        color: colors.accent,
        fontWeight: '600',
    },

    actions: {
        width: '100%',
        gap: 12,
        alignItems: 'center',
    },
    primaryBtn: {
        backgroundColor: colors.accent,
        paddingVertical: 16,
        borderRadius: 14,
    },
    dangerBtn: {
        borderColor: 'rgba(255,69,58,0.3)',
        backgroundColor: 'rgba(255,69,58,0.1)',
        paddingVertical: 16,
        borderRadius: 14,
    },

    countdown: {
        width: '100%',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 14,
    },
    track: {
        width: '100%',
        height: 4,
        backgroundColor: colors.background.tertiary,
        borderRadius: 2,
        overflow: 'hidden',
    },
    progress: {
        height: '100%',
        backgroundColor: colors.accent,
    },
    countdownText: {
        color: colors.text.tertiary,
        fontSize: 13,
    },

    breathCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 4,
        borderColor: colors.warning,
        backgroundColor: 'rgba(255,159,10,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
    },
    breathText: {
        fontSize: 48,
        fontWeight: '700',
        color: colors.warning,
    },

    input: {
        width: '100%',
        backgroundColor: colors.background.secondary,
        borderRadius: 12,
        padding: 16,
        color: colors.text.primary,
        fontSize: 16,
        minHeight: 120,
        marginBottom: 8,
    },
    charCount: {
        alignSelf: 'flex-end',
        fontSize: 12,
        marginBottom: 24,
    },
});

export default FrictionOverlay;
