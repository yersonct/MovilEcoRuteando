// app/(tabs)/plan-route.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing } from '../../src/shared/theme';
import { useThemeMode } from '../../src/shared/store/ThemeContext';

type Mode = 'bus' | 'bike' | 'combined' | 'taxi';

export default function PlanRouteScreen() {
  const router = useRouter();
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';
  const [mode, setMode] = useState<Mode>('combined');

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
            paddingTop: insets.top,
          },
        ]}
      >
        {/* burbujas de fondo */}
        <View
          style={[
            s.circle1,
            { backgroundColor: isDark ? 'rgba(34,197,94,0.16)' : 'rgba(94,168,122,0.16)' },
          ]}
        />
        <View
          style={[
            s.circle2,
            { backgroundColor: isDark ? 'rgba(15,118,110,0.3)' : 'rgba(44,95,63,0.26)' },
          ]}
        />
        <View
          style={[
            s.circle3,
            { backgroundColor: isDark ? 'rgba(45,212,191,0.18)' : 'rgba(168,217,188,0.16)' },
          ]}
        />

        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={s.wrapper}>
            {/* Header con botón atrás */}
            <View style={s.headerRow}>
              <TouchableOpacity
                style={s.backBtn}
                onPress={() => router.back()}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons
                  name="arrow-back"
                  size={20}
                  color="#f9fafb"
                />
              </TouchableOpacity>

              <View style={s.headerTextBlock}>
                <Text style={s.title}>
                  Planear ruta ecológica
                </Text>
                <Text
                  style={[
                    s.subtitle,
                    { color: isDark ? 'rgba(226,232,240,0.9)' : 'rgba(241,245,249,0.9)' },
                  ]}
                >
                  Define tu trayecto y el tipo de transporte sostenible que quieres usar.
                </Text>
              </View>

              <View
                style={[
                  s.iconCircle,
                  {
                    backgroundColor: isDark ? 'rgba(34,197,94,0.25)' : '#bbf7d0',
                  },
                ]}
              >
                <Ionicons
                  name="bicycle-outline"
                  size={22}
                  color={isDark ? '#ecfdf5' : '#0f172a'}
                />
              </View>
            </View>

            {/* Formulario */}
            <View
              style={[
                s.card,
                {
                  backgroundColor: isDark ? 'rgba(15,23,42,0.98)' : 'rgba(249,250,251,0.96)',
                  borderColor: isDark
                    ? 'rgba(148,163,184,0.6)'
                    : 'rgba(148,163,184,0.45)',
                },
              ]}
            >
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : '#0f172a' },
                ]}
              >
                Datos del trayecto
              </Text>

              {/* Origen */}
              <View style={s.inputRow}>
                <Ionicons
                  name="radio-button-on-outline"
                  size={18}
                  color="#16a34a"
                />
                <View style={s.inputBlock}>
                  <Text
                    style={[
                      s.inputLabel,
                      { color: isDark ? '#9ca3af' : '#6b7280' },
                    ]}
                  >
                    Origen
                  </Text>
                  <TextInput
                    placeholder="Ej: Parque Central"
                    placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    style={[
                      s.input,
                      {
                        backgroundColor: isDark ? '#020617' : '#ffffff',
                        borderColor: isDark ? '#1f2937' : '#e5e7eb',
                        color: isDark ? '#e5e7eb' : '#0f172a',
                      },
                    ]}
                  />
                </View>
              </View>

              <View
                style={[
                  s.separator,
                  {
                    backgroundColor: isDark
                      ? 'rgba(55,65,81,0.8)'
                      : 'rgba(148,163,184,0.4)',
                  },
                ]}
              />

              {/* Destino */}
              <View style={s.inputRow}>
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={isDark ? '#e5e7eb' : '#0f172a'}
                />
                <View style={s.inputBlock}>
                  <Text
                    style={[
                      s.inputLabel,
                      { color: isDark ? '#9ca3af' : '#6b7280' },
                    ]}
                  >
                    Destino
                  </Text>
                  <TextInput
                    placeholder="Ej: Universidad Surcolombiana"
                    placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    style={[
                      s.input,
                      {
                        backgroundColor: isDark ? '#020617' : '#ffffff',
                        borderColor: isDark ? '#1f2937' : '#e5e7eb',
                        color: isDark ? '#e5e7eb' : '#0f172a',
                      },
                    ]}
                  />
                </View>
              </View>

              <View
                style={[
                  s.separator,
                  {
                    backgroundColor: isDark
                      ? 'rgba(55,65,81,0.8)'
                      : 'rgba(148,163,184,0.4)',
                  },
                ]}
              />

              {/* Tipo de transporte ecológico */}
              <Text
                style={[
                  s.inputLabel,
                  {
                    marginTop: spacing.sm,
                    color: isDark ? '#cbd5f5' : '#6b7280',
                  },
                ]}
              >
                Tipo de transporte ecológico
              </Text>
              <View style={s.modeRow}>
                <ModeChip
                  label="Transporte público"
                  icon="bus-outline"
                  active={mode === 'bus'}
                  onPress={() => setMode('bus')}
                  dark={isDark}
                />
                <ModeChip
                  label="Bicicleta"
                  icon="bicycle-outline"
                  active={mode === 'bike'}
                  onPress={() => setMode('bike')}
                  dark={isDark}
                />
                <ModeChip
                  label="Combinado (bus + bici)"
                  icon="shuffle-outline"
                  active={mode === 'combined'}
                  onPress={() => setMode('combined')}
                  dark={isDark}
                />
                <ModeChip
                  label="Taxi"
                  icon="car-outline"
                  active={mode === 'taxi'}
                  onPress={() => setMode('taxi')}
                  dark={isDark}
                />
              </View>

              <TouchableOpacity
                style={[
                  s.primaryBtn,
                  { backgroundColor: isDark ? '#16a34a' : '#16a34a' },
                ]}
              >
                <Ionicons
                  name="navigate-outline"
                  size={18}
                  color="#f9fafb"
                />
                <Text style={s.primaryBtnText}>
                  Calcular ruta ecológica
                </Text>
              </TouchableOpacity>
            </View>

            {/* Mapa del trayecto */}
            <View
              style={[
                s.card,
                {
                  backgroundColor: isDark ? 'rgba(15,23,42,0.98)' : 'rgba(249,250,251,0.96)',
                  borderColor: isDark
                    ? 'rgba(148,163,184,0.6)'
                    : 'rgba(148,163,184,0.45)',
                },
              ]}
            >
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : '#0f172a' },
                ]}
              >
                Mapa del trayecto
              </Text>

              <View
                style={[
                  s.mapWrapper,
                  {
                    backgroundColor: isDark ? '#020617' : '#e5e7eb',
                  },
                ]}
              >
                <Image
                  source={{
                    uri: 'https://i.pinimg.com/736x/29/66/90/296690281362a86d5e6a5caa2da141bd.jpg',
                  }}
                  style={s.mapImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Resumen ecológico */}
            <View
              style={[
                s.card,
                {
                  backgroundColor: isDark ? 'rgba(15,23,42,0.98)' : 'rgba(249,250,251,0.96)',
                  borderColor: isDark
                    ? 'rgba(148,163,184,0.6)'
                    : 'rgba(148,163,184,0.45)',
                },
              ]}
            >
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : '#0f172a' },
                ]}
              >
                Resumen ecológico (ejemplo)
              </Text>

              <View style={s.statsRow}>
                <View style={s.statItem}>
                  <Ionicons
                    name="time-outline"
                    size={18}
                    color={isDark ? '#9ca3af' : '#4b5563'}
                  />
                  <View>
                    <Text
                      style={[
                        s.statLabelStrong,
                        { color: isDark ? '#d1d5db' : '#111827' },
                      ]}
                    >
                      Tiempo estimado
                    </Text>
                    <Text
                      style={[
                        s.statValue,
                        { color: isDark ? '#e5e7eb' : '#111827' },
                      ]}
                    >
                      32 min
                    </Text>
                  </View>
                </View>
                <View style={s.statItem}>
                  <Ionicons
                    name="swap-vertical-outline"
                    size={18}
                    color={isDark ? '#9ca3af' : '#4b5563'}
                  />
                  <View>
                    <Text
                      style={[
                        s.statLabelStrong,
                        { color: isDark ? '#d1d5db' : '#111827' },
                      ]}
                    >
                      Distancia
                    </Text>
                    <Text
                      style={[
                        s.statValue,
                        { color: isDark ? '#e5e7eb' : '#111827' },
                      ]}
                    >
                      8.4 km
                    </Text>
                  </View>
                </View>
              </View>

              <View style={s.statsRow}>
                <View style={s.statItem}>
                  <Ionicons
                    name="leaf-outline"
                    size={18}
                    color="#16a34a"
                  />
                  <View>
                    <Text
                      style={[
                        s.statLabelStrong,
                        { color: isDark ? '#d1fae5' : '#111827' },
                      ]}
                    >
                      CO₂ evitado
                    </Text>
                    <Text
                      style={[
                        s.statValue,
                        { color: isDark ? '#bbf7d0' : '#111827' },
                      ]}
                    >
                      ≈ 1.2 kg
                    </Text>
                  </View>
                </View>
                <View style={s.statItem}>
                  <Ionicons
                    name="bicycle-outline"
                    size={18}
                    color="#16a34a"
                  />
                  <View>
                    <Text
                      style={[
                        s.statLabelStrong,
                        { color: isDark ? '#d1fae5' : '#111827' },
                      ]}
                    >
                      Tramo en bicicleta
                    </Text>
                    <Text
                      style={[
                        s.statValue,
                        { color: isDark ? '#bbf7d0' : '#111827' },
                      ]}
                    >
                      3.1 km
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function ModeChip({
  label,
  icon,
  active,
  onPress,
  dark,
}: {
  label: string;
  icon: any;
  active: boolean;
  onPress: () => void;
  dark: boolean;
}) {
  const baseBg = dark ? 'rgba(15,23,42,0.9)' : '#ecfdf5';
  const baseBorder = dark ? 'rgba(34,197,94,0.5)' : '#a7f3d0';

  return (
    <TouchableOpacity
      style={[
        s.modeChip,
        {
          backgroundColor: baseBg,
          borderColor: baseBorder,
        },
        active && s.modeChipActive,
        active &&
          (dark
            ? { backgroundColor: '#bbf7d0' }
            : { backgroundColor: '#bbf7d0' }),
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Ionicons
        name={icon}
        size={16}
        color={active ? '#022c22' : dark ? '#6ee7b7' : '#047857'}
      />
      <Text
        style={[
          s.modeText,
          { color: dark ? '#a7f3d0' : '#047857' },
          active && s.modeTextActive,
          active && { color: '#022c22' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  safeArea: {
    flex: 1,
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -80,
    right: -80,
  },
  circle2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    bottom: 80,
    left: -60,
  },
  circle3: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    top: 220,
    left: 20,
  },
  scroll: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  wrapper: {
    width: '100%',
    maxWidth: 900,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    marginTop: -4,
  },
  backBtn: {
    marginRight: 8,
    padding: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(15,23,42,0.35)',
  },
  headerTextBlock: {
    flex: 1,
    marginHorizontal: 4,
  },
  title: {
    fontFamily: 'Times New Roman',
    fontSize: 24,
    color: '#f9fafb',
  },
  subtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: 'rgba(241,245,249,0.9)',
    marginTop: 4,
    lineHeight: 18,
    textAlign: 'left',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#bbf7d0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    borderRadius: 22,
    backgroundColor: 'rgba(249,250,251,0.96)',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.45)',
  },
  sectionTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 17,
    color: '#0f172a',
    marginBottom: 4,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: spacing.sm,
  },
  inputBlock: { flex: 1 },
  inputLabel: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    backgroundColor: '#ffffff',
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#0f172a',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(148,163,184,0.4)',
    marginVertical: spacing.sm,
  },

  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  modeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#a7f3d0',
    backgroundColor: '#ecfdf5',
  },
  modeChipActive: {
    backgroundColor: '#bbf7d0',
    borderColor: '#16a34a',
  },
  modeText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
  },
  modeTextActive: {
    fontWeight: '600',
  },

  primaryBtn: {
    marginTop: spacing.md,
    borderRadius: 999,
    backgroundColor: '#16a34a',
    paddingVertical: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  primaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: '#f9fafb',
  },

  mapWrapper: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
    marginTop: spacing.sm,
  },
  mapImage: {
    width: '100%',
    height: 220,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: spacing.sm,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 6,
  },
  statLabelStrong: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#111827',
  },
  statValue: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#111827',
  },
});