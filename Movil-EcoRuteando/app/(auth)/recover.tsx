// app/(auth)/recover.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { InputField } from '../../src/shared/components/ui/InputField';
import { GradientButton } from '../../src/shared/components/ui/GradientButton';
import { colors, spacing } from '../../src/shared/theme';
import { LogoCircle } from '../../src/shared/components/landing/LogoCircle';
import { useThemeMode } from '../../src/shared/store/ThemeContext';
import { useLanguage } from '../../src/shared/store/LanguageContext';

const validateEmail = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function RecoverScreen() {
  const router = useRouter();
  const { theme } = useThemeMode();
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 700,
        useNativeDriver: false,
      }),
      Animated.spring(slideUp, {
        toValue: 0,
        tension: 50,
        friction: 9,
        useNativeDriver: false,
      }),
    ]).start();
  }, [fadeIn, slideUp]);

  const handleNext = async () => {
    if (!email) {
      setError('Ingresa tu correo');
      return;
    }
    if (!validateEmail(email)) {
      setError('Ingresa un correo válido');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      // aquí iría API que envía código al correo
      await new Promise(r => setTimeout(r, 1000));
      router.push({
        pathname: '/(auth)/recover-code',
        params: { email },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={
        isDark
          ? ['#022c22', '#064e3b', '#14532d']
          : ['#1a3d2b', '#2c5f3f', '#4a8f65']
      }
      style={s.bg}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={s.logoTop}>
            <View style={s.logoCircleOuter}>
              <LogoCircle size={42} />
            </View>
            <Text style={s.logoTitle}>EcoRuteando</Text>
          </View>

          <Animated.View
            style={[
              s.card,
              { opacity: fadeIn, transform: [{ translateY: slideUp }] },
              isDark && {
                backgroundColor: 'rgba(15,23,23,0.97)',
                borderColor: 'rgba(148,163,184,0.4)',
              },
            ]}
          >
            {/* pasos */}
            <View style={s.stepsRow}>
              <StepDot label="CORREO" index={1} active done />
              <StepSeparator />
              <StepDot label="CÓDIGO" index={2} />
              <StepSeparator />
              <StepDot label="CONTRASEÑA" index={3} />
            </View>

            <View style={s.iconCircle}>
              <Ionicons
                name="mail-outline"
                size={32}
                color={colors.ecoMain}
              />
            </View>

            <Text style={s.title}>Recuperar contraseña</Text>
            <Text style={s.subtitle}>
              Ingresa tu correo electrónico y te enviaremos un código de
              verificación para restablecer tu contraseña.
            </Text>

            <InputField
              label={t('auth.emailLabel')}
              value={email}
              onChangeText={setEmail}
              placeholder="tucorreo@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={error || undefined}
            />

            {email ? (
              <Text style={s.confirmText}>
                ¿Es este tu correo o quieres cambiarlo? Puedes editarlo arriba
                antes de continuar.
              </Text>
            ) : null}

            <GradientButton
              title="Enviar código"
              onPress={handleNext}
              loading={loading}
              style={{ marginTop: spacing.md }}
            />

            <TouchableOpacity
              style={s.backRow}
              onPress={() => router.push('/(auth)/login')}
            >
              <Ionicons
                name="arrow-back"
                size={18}
                color={colors.textMuted}
              />
              <Text style={s.backText}>Volver al inicio de sesión</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

function StepDot({
  label,
  index,
  active,
  done,
}: {
  label: string;
  index: number;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <View style={sStep.container}>
      <View
        style={[
          sStep.circle,
          done && sStep.circleDone,
          active && !done && sStep.circleActive,
        ]}
      >
        {done ? (
          <Ionicons name="checkmark" size={14} color="#ecfdf5" />
        ) : (
          <Text
            style={[
              sStep.index,
              active && { color: '#166534' },
            ]}
          >
            {index}
          </Text>
        )}
      </View>
      <Text
        style={[
          sStep.label,
          (active || done) && { color: '#166534' },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

function StepSeparator() {
  return <View style={sStep.separator} />;
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  logoTop: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  logoCircleOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#ccead7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  logoTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 22,
    color: '#022c22',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#e5f0e9',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e9f7ef',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: 'Times New Roman',
    fontSize: 20,
    color: colors.ecoDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  confirmText: {
    marginTop: spacing.xs,
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: colors.textMuted,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.lg,
  },
  backText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.textMuted,
  },
});

const sStep = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  circle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#9ca3af',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  circleActive: {
    borderColor: '#16a34a',
  },
  circleDone: {
    backgroundColor: '#16a34a',
    borderColor: '#16a34a',
  },
  index: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#6b7280',
  },
  label: {
    marginTop: 4,
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#6b7280',
  },
  separator: {
    width: 32,
    height: 2,
    marginHorizontal: 6,
    backgroundColor: '#d1d5db',
  },
});