// app/(auth)/guest.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { colors, spacing } from '../../src/shared/theme';
import { LogoCircle } from '../../src/shared/components/landing/LogoCircle';
import { useThemeMode } from '../../src/shared/store/ThemeContext';

export default function GuestScreen() {
  const router = useRouter();
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';

  const bgGradient = isDark
    ? ['#022c22', '#064e3b', '#14532d']
    : ['#1a3d2b', '#2c5f3f', '#4a8f65'];

  return (
    <LinearGradient
      colors={bgGradient}
      style={s.bg}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
    >
      {/* Header */}
      <View style={s.header}>
        <View style={s.logoRow}>
          <LogoCircle size={32} />
          <Text style={s.appName}>EcoRuteando</Text>
        </View>
        <TouchableOpacity
          style={s.backRow}
          onPress={() => router.back()}
        >
          <Ionicons
            name="close-outline"
            size={22}
            color="#f9fafb"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.wrapper}>
          {/* Título e intro */}
          <View style={s.hero}>
            <Text style={s.heroTitle}>Modo invitado</Text>
            <Text style={s.heroSubtitle}>
              Explora cómo funciona EcoRuteando con una ruta ecológica de ejemplo.
              Para ver tus propias rutas en tiempo real, crea una cuenta gratuita.
            </Text>
          </View>

          {/* Ruta de ejemplo */}
          <View style={s.card}>
            <Text style={s.cardTitle}>
              Ruta ecológica de ejemplo
            </Text>
            <Text style={s.cardSubtitle}>
              Ejemplo de trayecto combinado entre transporte público y bicicleta.
            </Text>

            <View style={s.routeRow}>
              <View style={s.routePoint}>
                <Ionicons
                  name="radio-button-on-outline"
                  size={16}
                  color="#16a34a"
                />
                <View style={s.routeTextBlock}>
                  <Text style={s.routeLabel}>Origen</Text>
                  <Text style={s.routeValue}>
                    Parque Santander, Neiva
                  </Text>
                </View>
              </View>

              <View style={s.routeConnector}>
                <View style={s.routeLine} />
                <Ionicons
                  name="bicycle-outline"
                  size={18}
                  color="#16a34a"
                />
              </View>

              <View style={s.routePoint}>
                <Ionicons
                  name="location-outline"
                  size={16}
                  color="#0f172a"
                />
                <View style={s.routeTextBlock}>
                  <Text style={s.routeLabel}>Destino</Text>
                  <Text style={s.routeValue}>
                    Universidad Surcolombiana
                  </Text>
                </View>
              </View>
            </View>

            <View style={s.metaRow}>
              <View style={s.metaItem}>
                <Ionicons
                  name="time-outline"
                  size={16}
                  color="#6b7280"
                />
                <Text style={s.metaText}>28 min aprox.</Text>
              </View>
              <View style={s.metaItem}>
                <Ionicons
                  name="walk-outline"
                  size={16}
                  color="#6b7280"
                />
                <Text style={s.metaText}>7.2 km</Text>
              </View>
              <View style={s.metaItem}>
                <Ionicons
                  name="leaf-outline"
                  size={16}
                  color="#16a34a"
                />
                <Text style={s.metaText}>34% menos CO₂</Text>
              </View>
            </View>
          </View>

          {/* Mapa demo */}
          <View style={s.card}>
            <Text style={s.cardTitle}>
              Vista del mapa (demo)
            </Text>
            <Text style={s.cardSubtitle}>
              En modo invitado verás un mapa de ejemplo. Al registrarte podrás
              calcular rutas reales sobre el mapa.
            </Text>

            <View style={s.mapWrapper}>
              <Image
                source={{
                  uri: 'https://i.pinimg.com/736x/29/66/90/296690281362a86d5e6a5caa2da141bd.jpg',
                }}
                style={s.mapImage}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* CTA */}
          <View style={s.ctaCard}>
            <Text style={s.ctaTitle}>
              Da el siguiente paso hacia una movilidad más verde
            </Text>
            <Text style={s.ctaText}>
              Crea tu cuenta y empieza a planear rutas ecológicas, ver tu impacto
              en CO₂ y acceder a todas las funciones de EcoRuteando.
            </Text>

            <View style={s.ctaButtonsRow}>
              <TouchableOpacity
                style={s.primaryBtn}
                onPress={() => router.push('/(auth)/register')}
              >
                <Text style={s.primaryBtnText}>Crear cuenta</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={s.secondaryBtn}
                onPress={() => router.push('/(auth)/login')}
              >
                <Text style={s.secondaryBtnText}>Iniciar sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  bg: {
    flex: 1,
    // más aire arriba en móvil para despegar del borde
    paddingTop: Platform.OS === 'web' ? 24 : 28,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,     // baja logo + título + X
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  appName: {
    fontFamily: 'Times New Roman',
    fontSize: 22,
    color: '#f9fafb',
    marginTop: 2,
  },
  backRow: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.35)',
    marginTop: 4,
  },
  scroll: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    paddingTop: spacing.sm,    // separa header del título “Modo invitado”
  },
  wrapper: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  hero: {
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 26,
    color: '#f9fafb',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#e5e7eb',
    lineHeight: 18,
  },
  card: {
    borderRadius: 24,
    backgroundColor: '#f9fafb',
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.35)',
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 18,
    color: '#0f172a',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#6b7280',
    marginBottom: spacing.sm,
  },
  routeRow: {
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  routePoint: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  routeTextBlock: {
    flex: 1,
  },
  routeLabel: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#6b7280',
  },
  routeValue: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#111827',
  },
  routeConnector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginVertical: 6,
    marginLeft: 20,
  },
  routeLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(148,163,184,0.8)',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  metaText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#6b7280',
  },

  mapWrapper: {
    marginTop: spacing.sm,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#020617',
    minHeight: 220,
  },
  mapImage: {
    width: '100%',
    height: 220,
  },

  ctaCard: {
    borderRadius: 24,
    backgroundColor: 'rgba(223,238,227,0.96)',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  ctaTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 18,
    color: '#0f172a',
    marginBottom: spacing.xs,
  },
  ctaText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#0f172a',
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  ctaButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryBtn: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#1f2937',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: '#f9fafb',
  },
  secondaryBtn: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#1f2937',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  secondaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: '#1f2937',
  },
});