// app/(tabs)/favorites.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, colors } from '../../src/shared/theme';
import { useAuth } from '../../src/shared/store/AuthContext';
import { useThemeMode } from '../../src/shared/store/ThemeContext';

const MOCK_FAVORITES = [
  {
    id: '1',
    name: 'Casa → Trabajo',
    from: 'Barrio Las Palmas',
    to: 'Centro de Neiva',
    mode: 'Bus + Bicicleta',
    co2: '0.20 t CO₂ evitado por mes',
  },
  {
    id: '2',
    name: 'Universidad → Parque',
    from: 'Universidad',
    to: 'Parque Santander',
    mode: 'Solo Bicicleta',
    co2: '0.10 t CO₂ evitado por mes',
  },
];

export default function FavoritesScreen() {
  const router = useRouter();
  const { auth } = useAuth();
  const userEmail = auth.email ?? 'usuario@ecoruteando.com';
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';

  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={
        isDark
          ? ['#020617', '#022c22', '#064e3b']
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
            paddingTop: insets.top, // respeta notch
          },
        ]}
      >
        {/* burbujas */}
        <View
          style={[
            s.circle1,
            {
              backgroundColor: isDark
                ? 'rgba(34,197,94,0.16)'
                : 'rgba(94,168,122,0.18)',
            },
          ]}
        />
        <View
          style={[
            s.circle2,
            {
              backgroundColor: isDark
                ? 'rgba(15,118,110,0.3)'
                : 'rgba(44,95,63,0.25)',
            },
          ]}
        />
        <View
          style={[
            s.circle3,
            {
              backgroundColor: isDark
                ? 'rgba(45,212,191,0.18)'
                : 'rgba(168,217,188,0.18)',
            },
          ]}
        />

        <ScrollView
          contentContainerStyle={s.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={s.wrapper}>
            {/* Header */}
            <View style={s.headerRow}>
              <TouchableOpacity
                style={s.backBtn}
                onPress={() => router.back()}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons
                  name="arrow-back"
                  size={18}
                  color={colors.ecoMain}
                />
                <Text style={s.backText}>Volver</Text>
              </TouchableOpacity>

              <View style={s.headerTextBlock}>
                <Text style={s.title}>Rutas favoritas</Text>
                <Text style={s.subtitle}>{userEmail}</Text>
              </View>
            </View>

            {/* Resumen */}
            <View style={s.summaryRow}>
              <View
                style={[
                  s.summaryCard,
                  {
                    backgroundColor: isDark
                      ? 'rgba(15,23,42,0.98)'
                      : 'rgba(249,250,251,0.96)',
                    borderColor: isDark
                      ? 'rgba(148,163,184,0.6)'
                      : 'rgba(148,163,184,0.45)',
                  },
                ]}
              >
                <Ionicons
                  name="heart-outline"
                  size={18}
                  color="#f97373"
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      s.summaryLabel,
                      { color: isDark ? '#fecaca' : '#b91c1c' },
                    ]}
                  >
                    Rutas guardadas
                  </Text>
                  <Text
                    style={[
                      s.summaryNumber,
                      { color: isDark ? '#fee2e2' : '#022c22' },
                    ]}
                  >
                    {MOCK_FAVORITES.length}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  s.summaryCard,
                  {
                    backgroundColor: isDark
                      ? 'rgba(15,23,42,0.98)'
                      : 'rgba(249,250,251,0.96)',
                    borderColor: isDark
                      ? 'rgba(148,163,184,0.6)'
                      : 'rgba(148,163,184,0.45)',
                  },
                ]}
              >
                <Ionicons
                  name="leaf-outline"
                  size={18}
                  color="#16a34a"
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      s.summaryLabel,
                      { color: isDark ? '#bbf7d0' : '#047857' },
                    ]}
                  >
                    Enfoque
                  </Text>
                  <Text
                    style={[
                      s.summaryNumber,
                      { color: isDark ? '#bbf7d0' : '#022c22' },
                    ]}
                  >
                    Rutas eco
                  </Text>
                </View>
              </View>
            </View>

            {/* Lista de favoritas */}
            <View style={s.list}>
              {MOCK_FAVORITES.map(route => (
                <View
                  key={route.id}
                  style={[
                    s.routeCard,
                    {
                      backgroundColor: isDark
                        ? 'rgba(15,23,42,0.98)'
                        : 'rgba(249,250,251,0.98)',
                      borderColor: isDark
                        ? 'rgba(55,65,81,0.9)'
                        : 'rgba(209,213,219,0.8)',
                    },
                  ]}
                >
                  <View style={s.routeHeader}>
                    <View style={s.routeNameBlock}>
                      <Ionicons
                        name="heart"
                        size={18}
                        color="#ef4444"
                      />
                      <Text
                        style={[
                          s.routeName,
                          { color: isDark ? '#f9fafb' : '#111827' },
                        ]}
                      >
                        {route.name}
                      </Text>
                    </View>
                    <View
                      style={[
                        s.badge,
                        {
                          backgroundColor: isDark ? '#064e3b' : '#dcfce7',
                        },
                      ]}
                    >
                      <Ionicons
                        name="sparkles-outline"
                        size={14}
                        color="#22c55e"
                      />
                      <Text
                        style={[
                          s.badgeText,
                          { color: isDark ? '#bbf7d0' : '#047857' },
                        ]}
                      >
                        Eco
                      </Text>
                    </View>
                  </View>

                  <View style={s.routeMainRow}>
                    <View style={s.routeLineCol}>
                      <View
                        style={[
                          s.routeDot,
                          { backgroundColor: '#16a34a' },
                        ]}
                      />
                      <View
                        style={[
                          s.routeLine,
                          {
                            backgroundColor: isDark
                              ? 'rgba(148,163,184,0.8)'
                              : 'rgba(148,163,184,0.8)',
                          },
                        ]}
                      />
                      <View
                        style={[
                          s.routeDot,
                          {
                            backgroundColor: isDark ? '#e5e7eb' : '#0f172a',
                          },
                        ]}
                      />
                    </View>

                    <View style={s.routeTextCol}>
                      <Text
                        style={[
                          s.routeLabel,
                          { color: isDark ? '#9ca3af' : '#6b7280' },
                        ]}
                      >
                        Origen
                      </Text>
                      <Text
                        style={[
                          s.routeValue,
                          { color: isDark ? '#e5e7eb' : '#111827' },
                        ]}
                      >
                        {route.from}
                      </Text>

                      <Text
                        style={[
                          s.routeLabel,
                          {
                            marginTop: 6,
                            color: isDark ? '#9ca3af' : '#6b7280',
                          },
                        ]}
                      >
                        Destino
                      </Text>
                      <Text
                        style={[
                          s.routeValue,
                          { color: isDark ? '#e5e7eb' : '#111827' },
                        ]}
                      >
                        {route.to}
                      </Text>
                    </View>
                  </View>

                  <View style={s.metaRow}>
                    <View
                      style={[
                        s.chip,
                        {
                          backgroundColor: isDark ? '#022c22' : '#bbf7d0',
                        },
                      ]}
                    >
                      <Ionicons
                        name="bicycle-outline"
                        size={14}
                        color="#22c55e"
                      />
                      <Text
                        style={[
                          s.chipText,
                          { color: isDark ? '#bbf7d0' : '#065f46' },
                        ]}
                      >
                        {route.mode}
                      </Text>
                    </View>

                    <View
                      style={[
                        s.co2Pill,
                        {
                          backgroundColor: isDark
                            ? 'rgba(6,78,59,0.6)'
                            : 'rgba(240,253,250,0.9)',
                          borderColor: isDark
                            ? 'rgba(45,212,191,0.9)'
                            : 'rgba(45,212,191,0.7)',
                        },
                      ]}
                    >
                      <Ionicons
                        name="cloud-outline"
                        size={14}
                        color="#16a34a"
                      />
                      <Text
                        style={[
                          s.co2Text,
                          { color: isDark ? '#bbf7d0' : '#047857' },
                        ]}
                      >
                        {route.co2}
                      </Text>
                    </View>
                  </View>

                  <View style={s.actionsRow}>
                    <TouchableOpacity
                      style={[
                        s.secondaryBtn,
                        {
                          backgroundColor: isDark
                            ? 'rgba(15,23,42,0.9)'
                            : '#ecfdf5',
                          borderColor: isDark ? '#22c55e' : '#a7f3d0',
                        },
                      ]}
                      onPress={() => {
                        // abrir detalle más adelante
                      }}
                    >
                      <Ionicons
                        name="information-circle-outline"
                        size={14}
                        color={isDark ? '#bbf7d0' : '#047857'}
                      />
                      <Text
                        style={[
                          s.secondaryBtnText,
                          { color: isDark ? '#bbf7d0' : '#047857' },
                        ]}
                      >
                        Ver detalles
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        s.primaryBtn,
                        { backgroundColor: colors.ecoMain },
                      ]}
                      onPress={() => {
                        // usar esta ruta más adelante
                      }}
                    >
                      <Text style={s.primaryBtnText}>
                        Usar esta ruta
                      </Text>
                      <Ionicons
                        name="arrow-forward"
                        size={14}
                        color="#ffffff"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  bg: {
    flex: 1,
    paddingTop: Platform.OS === 'web' ? 24 : 0,
  },
  safeArea: {
    flex: 1,
  },
  circle1: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    top: -80,
    right: -60,
  },
  circle2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: -60,
    left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    top: 220,
    left: 10,
  },
  scroll: {
    flexGrow: 1,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  wrapper: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    justifyContent: 'space-between',
    marginTop: -4,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.25)',
  },
  backText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.ecoMain,
  },
  headerTextBlock: {
    flex: 1,
    marginLeft: spacing.md,
  },
  title: {
    fontFamily: 'Times New Roman',
    fontSize: 22,
    color: '#f9fafb',
    textAlign: 'right',
  },
  subtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: 'rgba(226,232,240,0.9)',
    textAlign: 'right',
  },

  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginVertical: spacing.md,
  },
  summaryCard: {
    flex: 1,
    minWidth: 150,
    borderRadius: 18,
    backgroundColor: 'rgba(249,250,251,0.96)',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.45)',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  summaryLabel: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
  },
  summaryNumber: {
    fontFamily: 'Times New Roman',
    fontSize: 18,
    color: '#022c22',
  },

  list: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  routeCard: {
    borderRadius: 20,
    padding: spacing.md,
    backgroundColor: 'rgba(249,250,251,0.98)',
    borderWidth: 1,
    borderColor: 'rgba(209,213,219,0.8)',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  routeNameBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  routeName: {
    fontFamily: 'Times New Roman',
    fontSize: 15,
    color: '#111827',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#dcfce7',
  },
  badgeText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
  },

  routeMainRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  routeLineCol: {
    alignItems: 'center',
    paddingTop: 2,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#16a34a',
  },
  routeLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
    backgroundColor: 'rgba(148,163,184,0.8)',
  },
  routeTextCol: {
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

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#bbf7d0',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#065f46',
  },
  co2Pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(240,253,250,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(45,212,191,0.7)',
  },
  co2Text: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
  },

  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: spacing.sm,
    flexWrap: 'wrap',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: colors.ecoMain,
    paddingVertical: 7,
    paddingHorizontal: 14,
    flexShrink: 0,
  },
  primaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#ffffff',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    flexShrink: 0,
  },
  secondaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#047857',
  },
});