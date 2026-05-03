// app/(auth)/register.tsx
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { GradientButton } from '../../src/shared/components/ui/GradientButton';
import { InputField } from '../../src/shared/components/ui/InputField';
import { colors, spacing } from '../../src/shared/theme';
import { LogoCircle } from '../../src/shared/components/landing/LogoCircle';
import { useLanguage } from '../../src/shared/store/LanguageContext';
import { useThemeMode } from '../../src/shared/store/ThemeContext';

export default function RegisterScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    pass?: string;
    pass2?: string;
    terms?: string;
  }>({});

  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(60)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;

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
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: false,
      }),
    ]).start();
  }, [fadeIn, slideUp, logoScale]);

  const validate = () => {
    const e: typeof errors = {};
    if (!name) e.name = 'Campo obligatorio';
    if (!email) e.email = 'Campo obligatorio';
    if (!pass) e.pass = 'Campo obligatorio';
    if (!pass2) e.pass2 = 'Campo obligatorio';
    if (pass && pass.length < 8) e.pass = 'Mínimo 8 caracteres';
    if (pass && pass2 && pass !== pass2)
      e.pass2 = 'Las contraseñas no coinciden';
    if (!acceptTerms)
      e.terms = 'Debes aceptar los términos para continuar';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // aquí iría la llamada real al backend para crear la cuenta
      await new Promise(r => setTimeout(r, 1500));
      // ahora pasamos al segundo paso: verificación de código
      router.replace('/(auth)/verify-code');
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
      <View style={s.circle1} />
      <View style={s.circle2} />
      <View style={s.circle3} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* LOGO */}
          <Animated.View
            style={[
              s.logoSection,
              { opacity: fadeIn, transform: [{ scale: logoScale }] },
            ]}
          >
            <View style={s.logoRing}>
              <LinearGradient
                colors={['#5ea87a', '#2c5f3f']}
                style={s.logoGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <LogoCircle size={40} />
              </LinearGradient>
            </View>
            <Text style={s.appName}>{t('common.appName')}</Text>
            <Text style={s.appSlogan}>
              {t('landing.heroSlogan')}
            </Text>
          </Animated.View>

          {/* CARD */}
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
            <TouchableOpacity
              style={s.backBtn}
              onPress={() => router.replace('/')}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color={colors.ecoMain}
              />
              <Text style={s.backText}>Volver</Text>
            </TouchableOpacity>

            <Text
              style={[
                s.title,
                isDark && { color: '#e5f9f0' },
              ]}
            >
              {t('auth.registerTitle')}
            </Text>
            <Text
              style={[
                s.subtitle,
                isDark && { color: '#9ca3af' },
              ]}
            >
              {t('auth.registerSubtitle')}
            </Text>

            <View style={s.form}>
              <InputField
                label={t('auth.nameLabel')}
                value={name}
                onChangeText={setName}
                placeholder="Tu nombre"
                error={errors.name}
              />

              <InputField
                label={t('auth.emailLabel')}
                value={email}
                onChangeText={setEmail}
                placeholder="tucorreo@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />

              <InputField
                label={t('auth.passwordLabel')}
                value={pass}
                onChangeText={setPass}
                placeholder="********"
                isPassword
                error={errors.pass}
              />

              <InputField
                label={t('auth.confirmPasswordLabel')}
                value={pass2}
                onChangeText={setPass2}
                placeholder="********"
                isPassword
                error={errors.pass2}
              />
            </View>

            {/* Términos */}
            <TouchableOpacity
              style={s.termsRow}
              onPress={() => setAcceptTerms(!acceptTerms)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  s.checkbox,
                  acceptTerms && s.checkboxActive,
                ]}
              >
                {acceptTerms && (
                  <Ionicons
                    name="checkmark"
                    size={14}
                    color="#ecfdf5"
                  />
                )}
              </View>
              <Text
                style={[
                  s.termsText,
                  isDark && { color: '#e5e7eb' },
                ]}
              >
                {t('auth.termsTextPart1')}
                <Text style={s.termsLink}>
                  {t('auth.termsLink')}
                </Text>
                {t('auth.termsTextPart2')}
                <Text style={s.termsLink}>
                  {t('auth.privacyLink')}
                </Text>
                .
              </Text>
            </TouchableOpacity>
            {errors.terms && (
              <Text style={s.errorText}>{errors.terms}</Text>
            )}

            <GradientButton
              title={t('auth.registerButton')}
              onPress={handleRegister}
              loading={loading}
              style={{ marginTop: spacing.md }}
            />

            <View style={s.loginRow}>
              <Text
                style={[
                  s.loginText,
                  isDark && { color: '#9ca3af' },
                ]}
              >
                {t('auth.alreadyAccount') ??
                  '¿Ya tienes cuenta? '}
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/(auth)/login')}
              >
                <Text style={s.loginLink}>
                  {t('auth.loginHere') ??
                    'Inicia sesión aquí.'}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  circle1: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(94,168,122,0.12)',
    top: -80,
    right: -80,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(44,95,63,0.2)',
    bottom: 80,
    left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(168,217,188,0.1)',
    top: 220,
    left: 20,
  },

  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.md,
  },

  logoSection: { alignItems: 'center', marginBottom: spacing.xl },
  logoRing: {
    padding: 4,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginBottom: spacing.md,
  },
  logoGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontFamily: 'Times New Roman',
    fontSize: 26,
    color: '#fff',
    letterSpacing: 1,
  },
  appSlogan: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },

  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 28,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },

  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: spacing.md,
  },
  backText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.ecoMain,
  },

  title: {
    fontFamily: 'Times New Roman',
    fontSize: 24,
    color: colors.ecoDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },

  form: { gap: spacing.sm },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: spacing.md,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#9ca3af',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: colors.ecoMain,
    borderColor: colors.ecoMain,
  },
  termsText: {
    flex: 1,
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: colors.textMuted,
  },
  termsLink: {
    textDecorationLine: 'underline',
    color: colors.ecoMain,
  },
  errorText: {
    marginTop: 4,
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#dc2626',
  },

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  loginText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.textMuted,
  },
  loginLink: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.ecoMain,
  },
});