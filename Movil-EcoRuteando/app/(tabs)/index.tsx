// app/(tabs)/index.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '../../src/shared/theme';
import { LogoCircle } from '../../src/shared/components/landing/LogoCircle';
import { useThemeMode } from '../../src/shared/store/ThemeContext';
import { useAuth } from '../../src/shared/store/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useThemeMode();
  const { auth } = useAuth();
  const isDark = theme === 'dark';

  const insets = useSafeAreaInsets();
  const userEmail = auth.email ?? 'tucorreo@ejemplo.com';

  const cards = [
    {
      key: 'plan',
      icon: 'bicycle-outline' as const,
      title: 'Planear ruta',
      desc: 'Encuentra la ruta más ecológica para tu destino.',
      onPress: () => router.push('/(tabs)/plan-route'),
      gradient: ['#6EE7B7', '#059669'],
    },
    {
      key: 'history',
      icon: 'stats-chart-outline' as const,
      title: 'Mi historial',
      desc: 'Revisa tu impacto ambiental y el ahorro de CO₂.',
      onPress: () => router.push('/(tabs)/history'),
      gradient: ['#A7F3D0', '#10B981'],
    },
    {
      key: 'favorites',
      icon: 'heart-outline' as const,
      title: 'Rutas favoritas',
      desc: 'Accede rápido a tus rutas ecológicas preferidas.',
      onPress: () => router.push('/(tabs)/favorites'),
      gradient: ['#BBF7D0', '#16A34A'],
    },
    {
      key: 'poi',
      icon: 'location-outline' as const,
      title: 'Puntos de interés',
      desc: 'Explora lugares ecológicos en tu ruta.',
      onPress: () => router.push('/(tabs)/poi'),
      gradient: ['#6EE7B7', '#14B8A6'],
    },
    {
      key: 'report',
      icon: 'alert-circle-outline' as const,
      title: 'Reportar problema',
      desc: 'Ayuda mejorando las rutas reportando obstáculos.',
      onPress: () => router.push('/(tabs)/report'),
      gradient: ['#FECACA', '#F97373'],
    },
    {
      key: 'profile',
      icon: 'person-circle-outline' as const,
      title: 'Mi perfil',
      desc: 'Gestiona tus datos, seguridad y soporte técnico.',
      onPress: () => router.push('/(tabs)/profile'),
      gradient: ['#bfdbfe', '#1d4ed8'],
    },
  ] as const;

  // Gradientes pasteles para modo oscuro, basados en los mismos colores
  const darkGradients: Record<(typeof cards)[number]['key'], [string, string]> = {
    plan: ['rgba(110,231,183,0.45)', 'rgba(5,150,105,0.7)'],
    history: ['rgba(167,243,208,0.45)', 'rgba(16,185,129,0.7)'],
    favorites: ['rgba(251,113,133,0.35)', 'rgba(248,113,113,0.7)'],
    poi: ['rgba(110,231,183,0.4)', 'rgba(20,184,166,0.7)'],
    report: ['rgba(254,202,202,0.38)', 'rgba(248,113,113,0.72)'],
    profile: ['rgba(191,219,254,0.4)', 'rgba(37,99,235,0.8)'],
  };

  return (
    <LinearGradient
      colors={
        isDark
          ? ['#020617', '#022c22', '#064e3b'] // fondo oscuro consistente
          : ['#1a3d2b', '#2c5f3f', '#4a8f65']
      }
      style={s.bg}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
    >
      <SafeAreaView
        style={[
          s.safeArea,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        <View style={s.circle1} />
        <View style={s.circle2} />
        <View style={s.circle3} />

        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={s.contentWrapper}>
            {/* Header */}
            <View style={s.header}>
              <View style={s.logoRow}>
                <LogoCircle size={34} />
                <Text style={s.appName}>EcoRuteando</Text>
              </View>
              <TouchableOpacity
                style={s.logoutRow}
                onPress={() => router.replace('/(auth)/login')}
              >
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color="rgba(255,255,255,0.9)"
                />
                <Text style={s.logoutText}>Cerrar sesión</Text>
              </TouchableOpacity>
            </View>

            {/* Bienvenida */}
            <View style={s.welcomeBlock}>
              <Text style={s.welcomeTitle}>¡Bienvenido de vuelta!</Text>
              <Text style={s.welcomeEmail}>{userEmail}</Text>
            </View>

            {/* Grid de tarjetas */}
            <View style={s.grid}>
              {cards.map(card => (
                <TouchableOpacity
                  key={card.key}
                  style={s.cardWrapper}
                  onPress={card.onPress}
                  activeOpacity={0.93}
                >
                  <LinearGradient
                    colors={
                      isDark
                        ? darkGradients[card.key]
                        : card.gradient
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={s.card}
                  >
                    <View
                      style={[
                        s.cardIconCircle,
                        {
                          backgroundColor: isDark
                            ? 'rgba(15,23,42,0.95)'
                            : 'rgba(255,255,255,0.92)',
                        },
                      ]}
                    >
                      <Ionicons
                        name={card.icon}
                        size={22}
                        color={isDark ? '#e5f9f0' : 'rgba(15,23,42,0.9)'}
                      />
                    </View>
                    <Text
                      style={[
                        s.cardTitle,
                        { color: isDark ? '#0f172a' : '#0f172a' },
                      ]}
                    >
                      {card.title}
                    </Text>
                    <Text
                      style={[
                        s.cardDesc,
                        { color: isDark ? '#0f172a' : '#0f172a' },
                      ]}
                    >
                      {card.desc}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>

            {/* Impacto ambiental */}
            <View
              style={[
                s.impactCard,
                {
                  backgroundColor: isDark
                    ? 'rgba(15,23,42,0.96)'
                    : 'rgba(223,238,227,0.96)',
                  borderColor: isDark
                    ? 'rgba(45,212,191,0.6)'
                    : 'rgba(148,163,184,0.4)',
                },
              ]}
            >
              <Text
                style={[
                  s.impactTitle,
                  { color: isDark ? '#e5e7eb' : '#0f172a' },
                ]}
              >
                Tu impacto en el planeta
              </Text>
              <Text
                style={[
                  s.impactText,
                  { color: isDark ? '#d1d5db' : '#0f172a' },
                ]}
              >
                Cada trayecto ecológico cuenta. Pronto podrás ver aquí el CO₂ que
                has evitado emitir.
              </Text>
              <TouchableOpacity
                style={[
                  s.impactButton,
                  { backgroundColor: isDark ? '#16a34a' : '#1f3f5b' },
                ]}
                onPress={() => router.push('/(tabs)/stats')}
              >
                <Text style={s.impactButtonText}>
                  Ver estadísticas completas
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  safeArea: { flex: 1 },

  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(94,168,122,0.16)',
    top: -80,
    right: -80,
  },
  circle2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(44,95,63,0.26)',
    bottom: 80,
    left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(168,217,188,0.16)',
    top: 220,
    left: 20,
  },

  scroll: {
    paddingTop: spacing.sm + 4,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  contentWrapper: {
    width: '100%',
    maxWidth: 900,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: 3,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appName: {
    fontFamily: 'Times New Roman',
    fontSize: 24,
    color: '#ffffff',
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  logoutText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },

  welcomeBlock: {
    marginBottom: spacing.lg,
  },
  welcomeTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 28,
    color: '#f9fafb',
    marginBottom: 4,
  },
  welcomeEmail: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: 'rgba(241,245,249,0.9)',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
    marginBottom: spacing.xl,
  },
  cardWrapper: {
    width: '48%',
  },
  card: {
    borderRadius: 22,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  cardIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  cardTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 16,
    color: '#0f172a',
    marginBottom: 4,
  },
  cardDesc: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#0f172a',
  },

  impactCard: {
    borderRadius: 24,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
  },
  impactTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  impactText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  impactButton: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 28,
  },
  impactButtonText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: '#f9fafb',
  },
});