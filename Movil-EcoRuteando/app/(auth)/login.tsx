// app/(auth)/login.tsx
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
import { useState, useEffect, useRef } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { GradientButton } from '../../src/shared/components/ui/GradientButton';
import { InputField } from '../../src/shared/components/ui/InputField';
import { SocialBtn } from '../../src/shared/components/auth/SocialBtn';
import { colors, spacing } from '../../src/shared/theme';
import { LogoCircle } from '../../src/shared/components/landing/LogoCircle';
import { useLanguage } from '../../src/shared/store/LanguageContext';
import { useThemeMode } from '../../src/shared/store/ThemeContext';
import { useAuth } from '../../src/shared/store/AuthContext';

const validateEmail = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function LoginScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { theme } = useThemeMode();
  const { setAuth } = useAuth();
  const isDark = theme === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(60)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;
  const logoPulse = useRef(new Animated.Value(1)).current;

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

    Animated.loop(
      Animated.sequence([
        Animated.timing(logoPulse, {
          toValue: 1.07,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(logoPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [fadeIn, slideUp, logoScale, logoPulse]);

  const validate = () => {
    const e: typeof errors = {};

    if (!email) {
      e.email = t('auth.emailRequired') ?? 'El correo es requerido';
    } else if (!validateEmail(email)) {
      e.email =
        t('auth.emailInvalid') ?? 'Ingresa un correo válido con @';
    }

    if (!password) {
      e.password =
        t('auth.passwordRequired') ??
        'La contraseña es requerida';
    } else if (password.length < 8) {
      e.password =
        t('auth.passwordMin') ?? 'Mínimo 8 caracteres';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);

    try {
      await new Promise(r => setTimeout(r, 800));

      const adminEmail = 'admin@ecoruteando.com';
      const adminPass = 'AdminEco123';

      const isAdmin =
        email.trim().toLowerCase() === adminEmail &&
        password === adminPass;

      // Guardar email y rol en el contexto
      setAuth({
        email: email.trim(),
        role: isAdmin ? 'admin' : 'user',
      });

      if (isAdmin) {
        // Panel admin
        router.replace('/admin/home');
      } else {
        // Home usuario normal
        router.replace('/(tabs)');
      }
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
          {/* LOGO + título */}
          <Animated.View
            style={[
              s.logoSection,
              { opacity: fadeIn, transform: [{ scale: logoScale }] },
            ]}
          >
            <Animated.View
              style={[
                s.logoRing,
                { transform: [{ scale: logoPulse }] },
              ]}
            >
              <LinearGradient
                colors={['#5ea87a', '#2c5f3f']}
                style={s.logoGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <LogoCircle size={40} />
              </LinearGradient>
            </Animated.View>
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
              {t('auth.loginTitle')}
            </Text>
            <Text
              style={[
                s.subtitle,
                isDark && { color: '#9ca3af' },
              ]}
            >
              {t('auth.loginSubtitle')}
            </Text>

            <View style={s.form}>
              <InputField
                label={t('auth.emailLabel')}
                placeholder="admin@ecoruteando.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                error={errors.email}
              />
              <InputField
                label={t('auth.passwordLabel')}
                placeholder={
                  t('auth.passwordPlaceholder') ?? 'Tu contraseña'
                }
                isPassword
                value={password}
                onChangeText={setPassword}
                error={errors.password}
              />
            </View>

            <TouchableOpacity
              style={s.forgotRow}
              onPress={() => router.push('/(auth)/recover')}
            >
              <Text style={s.forgotText}>
                {t('auth.forgotPassword')}
              </Text>
            </TouchableOpacity>

            <GradientButton
              title={t('auth.loginButton')}
              onPress={handleLogin}
              loading={loading}
              style={s.btnPrimary}
            />

            <View style={s.divider}>
              <View style={s.line} />
              <Text
                style={[
                  s.dividerText,
                  isDark && { color: '#9ca3af' },
                ]}
              >
                {t('auth.orContinueWith') ?? 'O continúa con'}
              </Text>
              <View style={s.line} />
            </View>

            <View style={s.socialRow}>
              <SocialBtn icon="logo-google" color="#EA4335" />
              <SocialBtn icon="logo-facebook" color="#1877F2" />
              <SocialBtn icon="logo-x" color="#000000" />
            </View>

            <View style={s.registerRow}>
              <Text
                style={[
                  s.registerText,
                  isDark && { color: '#9ca3af' },
                ]}
              >
                {t('auth.noAccount') ??
                  '¿No tienes cuenta? '}
              </Text>
              <TouchableOpacity
                onPress={() => router.push('/(auth)/register')}
              >
                <Text style={s.registerLink}>
                  {t('auth.registerHere') ??
                    'Regístrate aquí.'}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Modo invitado */}
          <Animated.View style={{ opacity: fadeIn }}>
            <TouchableOpacity
              style={s.guestBtn}
              onPress={() => router.push('/(tabs)')}
            >
              <Text style={s.guestText}>
                {t('landing.guestButton')}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="rgba(255,255,255,0.85)"
              />
            </TouchableOpacity>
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
    width: 300,
    height: 300,
    borderRadius: 150,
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
    bottom: 100,
    left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(168,217,188,0.1)',
    top: 200,
    left: 30,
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
    fontSize: 28,
    color: '#fff',
    letterSpacing: 1,
  },
  appSlogan: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 4,
  },
  card: {
    width: '100%',
    maxWidth: 400,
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
  form: { marginBottom: spacing.sm },
  forgotRow: {
    alignItems: 'flex-end',
    marginBottom: spacing.md,
    marginTop: -8,
  },
  forgotText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.ecoMain,
  },
  btnPrimary: {
    width: '100%',
    marginBottom: spacing.md,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.sm,
    gap: spacing.sm,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.ivoryDark,
  },
  dividerText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: colors.textMuted,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginVertical: spacing.md,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  registerText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.textMuted,
  },
  registerLink: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: colors.ecoMain,
  },
  guestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
  },
  guestText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
  },
});