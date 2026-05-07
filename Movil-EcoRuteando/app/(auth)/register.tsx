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
  Modal,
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

type StrengthLevel = 'weak' | 'medium' | 'strong' | 'empty';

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
  const [showTerms, setShowTerms] = useState(false);
  const [hasOpenedTerms, setHasOpenedTerms] = useState(false);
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

  // Fuerza de contraseña
  const strongPasswordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  const getPasswordStrength = (value: string): StrengthLevel => {
    if (!value) return 'empty';
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (score <= 1) return 'weak';
    if (score === 2 || score === 3) return 'medium';
    return 'strong';
  };

  const strength = getPasswordStrength(pass);

  const validate = () => {
    const e: typeof errors = {};
    if (!name) e.name = 'Campo obligatorio';
    if (!email) e.email = 'Campo obligatorio';
    if (!pass) e.pass = 'Campo obligatorio';
    if (!pass2) e.pass2 = 'Campo obligatorio';

    if (pass && pass.length < 8) {
      e.pass = 'Mínimo 8 caracteres';
    } else if (pass && !strongPasswordRegex.test(pass)) {
      e.pass =
        'Debe tener mayúscula, número y carácter especial';
    }

    if (pass && pass2 && pass !== pass2) {
      e.pass2 = 'Las contraseñas no coinciden';
    }

    if (!acceptTerms) {
      e.terms = 'Debes aceptar los términos para continuar';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      router.replace(
        `/(auth)/verify-code?email=${encodeURIComponent(email)}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleTermsPress = () => {
    // si todavía no abrió los términos, primero se los mostramos
    if (!hasOpenedTerms) {
      setShowTerms(true);
      return;
    }
    // si ya los abrió al menos una vez, puede alternar normalmente
    setAcceptTerms(prev => !prev);
  };

  const openTermsModal = () => {
    setHasOpenedTerms(true);
    setShowTerms(true);
  };

  const handleAcceptTermsInModal = () => {
    setHasOpenedTerms(true);
    setAcceptTerms(true);
    setShowTerms(false);
    setErrors(prev => ({ ...prev, terms: undefined }));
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

              {/* Indicador de fuerza */}
              <View style={s.strengthWrapper}>
                <View style={s.strengthBar}>
                  <View
                    style={[
                      s.strengthSegment,
                      strength !== 'empty' && {
                        backgroundColor:
                          strength === 'weak'
                            ? '#ef4444'
                            : strength === 'medium'
                            ? '#f97316'
                            : '#22c55e',
                      },
                    ]}
                  />
                  <View
                    style={[
                      s.strengthSegment,
                      (strength === 'medium' ||
                        strength === 'strong') && {
                        backgroundColor:
                          strength === 'medium'
                            ? '#f97316'
                            : '#22c55e',
                      },
                    ]}
                  />
                  <View
                    style={[
                      s.strengthSegment,
                      strength === 'strong' && {
                        backgroundColor: '#22c55e',
                      },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    s.strengthText,
                    isDark && { color: '#e5e7eb' },
                  ]}
                >
                  {strength === 'empty' && 'Contraseña sin evaluar'}
                  {strength === 'weak' && 'Contraseña débil'}
                  {strength === 'medium' && 'Contraseña media'}
                  {strength === 'strong' && 'Contraseña fuerte'}
                </Text>
              </View>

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
            <View style={{ marginTop: spacing.md }}>
              <View style={s.termsRow}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleTermsPress}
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
                </TouchableOpacity>

                <Text
                  style={[
                    s.termsText,
                    isDark && { color: '#e5e7eb' },
                  ]}
                >
                  He leído y acepto los{' '}
                  <Text
                    style={s.termsLink}
                    onPress={openTermsModal}
                  >
                    Términos y Condiciones
                  </Text>{' '}
                  y la{' '}
                  <Text
                    style={s.termsLink}
                    // aquí podrías abrir otro modal/pantalla
                  >
                    Política de Privacidad
                  </Text>
                  .
                </Text>
              </View>
              {errors.terms && (
                <Text style={s.errorText}>{errors.terms}</Text>
              )}
            </View>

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

      {/* MODAL DE TÉRMINOS */}
      <Modal
        visible={showTerms}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTerms(false)}
      >
        <View style={s.modalOverlay}>
          <View
            style={[
              s.modalCard,
              isDark && { backgroundColor: '#020617' },
            ]}
          >
            <View style={s.modalHeader}>
              <View style={s.modalIconCircle}>
                <Ionicons
                  name="leaf-outline"
                  size={20}
                  color="#22c55e"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.modalTitle}>
                  Términos y Condiciones
                </Text>
                <Text style={s.modalSubtitle}>
                  EcoRuteando · Última actualización: enero 2025
                </Text>
              </View>
            </View>

            <ScrollView
              style={{ maxHeight: 320 }}
              showsVerticalScrollIndicator={true}
            >
              <Text style={s.modalText}>
                1. Aceptación de los Términos{'\n'}
                Al registrarse y utilizar los servicios de
                EcoRuteando, usted acepta quedar vinculado por
                estos Términos y Condiciones. Si no está de
                acuerdo con alguno de los términos aquí
                establecidos, le recomendamos no hacer uso de la
                plataforma.{'\n\n'}
                2. Descripción del Servicio{'\n'}
                EcoRuteando es una plataforma de movilidad
                sostenible desarrollada en el marco del programa
                de Desarrollo de Software del SENA, sede Neiva,
                Colombia. Su propósito es facilitar la
                planificación de rutas ecológicas que combinan
                transporte público y bicicleta, promoviendo la
                reducción de la huella de carbono en entornos
                urbanos.{'\n\n'}
                3. Registro de Usuario{'\n'}
                Para acceder a las funcionalidades completas de
                la plataforma, el usuario deberá crear una cuenta
                con información veraz, completa y actualizada.
                EcoRuteando se reserva el derecho de suspender o
                eliminar cuentas que contengan datos falsos o que
                infrinjan estos términos. El usuario es
                responsable de mantener la confidencialidad de
                sus credenciales de acceso.{'\n\n'}
                4. Uso Aceptable{'\n'}
                El usuario se compromete a utilizar la plataforma
                únicamente para fines lícitos y de acuerdo con su
                propósito. Queda expresamente prohibido compartir
                contenido ofensivo, usar la plataforma para
                actividades ilegales, intentar vulnerar la
                seguridad del sistema, suplantar la identidad de
                otros usuarios o de EcoRuteando, y realizar
                acciones que puedan afectar el rendimiento de la
                plataforma.{'\n\n'}
                5. Privacidad y Protección de Datos{'\n'}
                EcoRuteando recopila y trata los datos personales
                de sus usuarios conforme a la Ley 1581 de 2012
                (Ley de Protección de Datos Personales de
                Colombia) y sus decretos reglamentarios. Los
                datos recopilados se utilizan exclusivamente para
                la prestación del servicio, la mejora de la
                plataforma y el envío de comunicaciones
                relacionadas, siempre con el consentimiento previo
                del usuario.{'\n\n'}
                6. Información de Rutas y Disponibilidad{'\n'}
                La información sobre rutas, tiempos de trayecto y
                disponibilidad de transporte público es
                referencial y puede variar en función de las
                condiciones del servicio local. EcoRuteando no se
                hace responsable por retrasos, cambios de ruta o
                información desactualizada proveniente de
                operadores de transporte externos.{'\n\n'}
                7. Propiedad Intelectual{'\n'}
                Todos los derechos de propiedad intelectual sobre
                la plataforma, incluyendo su diseño, código
                fuente, logotipos y contenidos, pertenecen al
                equipo de desarrollo de EcoRuteando. Queda
                prohibida su reproducción, modificación o
                distribución sin autorización expresa y por
                escrito.{'\n\n'}
                8. Modificaciones al Servicio{'\n'}
                EcoRuteando se reserva el derecho de modificar,
                suspender o discontinuar el servicio en cualquier
                momento, con o sin previo aviso. Asimismo, estos
                Términos y Condiciones pueden ser actualizados
                periódicamente; los cambios entrarán en vigor en
                el momento de su publicación en la plataforma.
                {'\n\n'}
                9. Limitación de Responsabilidad{'\n'}
                EcoRuteando no será responsable por daños
                directos, indirectos, incidentales o
                consecuentes derivados del uso o la imposibilidad
                de uso de la plataforma, incluyendo pérdidas de
                datos, interrupciones del servicio o
                inexactitudes en la información de rutas.{'\n\n'}
                10. Ley Aplicable y Jurisdicción{'\n'}
                Estos Términos y Condiciones se rigen por las
                leyes de la República de Colombia. Cualquier
                disputa derivada de su interpretación o
                aplicación será resuelta ante los tribunales
                competentes de la ciudad de Neiva, Huila,
                Colombia.{'\n\n'}
                11. Contacto{'\n'}
                Para consultas relacionadas con estos términos,
                el usuario puede comunicarse a través de los
                canales oficiales de EcoRuteando disponibles en
                la plataforma.
              </Text>
            </ScrollView>

            <View style={s.modalButtonsRow}>
              <TouchableOpacity
                style={[s.modalButton, s.modalButtonSecondary]}
                onPress={() => setShowTerms(false)}
              >
                <Text style={s.modalButtonSecondaryText}>
                  Cerrar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[s.modalButton, s.modalButtonPrimary]}
                onPress={handleAcceptTermsInModal}
              >
                <Text style={s.modalButtonPrimaryText}>
                  Acepto los términos
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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

  // Fuerza de contraseña
  strengthWrapper: {
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  strengthBar: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 4,
  },
  strengthSegment: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(148,163,184,0.5)',
  },
  strengthText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#6b7280',
  },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#9ca3af',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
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

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  modalCard: {
    width: '100%',
    maxWidth: 540,
    borderRadius: 24,
    backgroundColor: '#f9fafb',
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  modalTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 20,
    color: '#0f172a',
  },
  modalSubtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#6b7280',
  },
  modalText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#111827',
    lineHeight: 20,
  },
  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: spacing.md,
  },
  modalButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  modalButtonSecondary: {
    backgroundColor: 'transparent',
  },
  modalButtonSecondaryText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#6b7280',
  },
  modalButtonPrimary: {
    backgroundColor: colors.ecoMain,
  },
  modalButtonPrimaryText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#f9fafb',
  },
});