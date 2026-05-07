// app/(tabs)/poi.tsx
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

const MOCK_POI = [
  {
    id: '1',
    name: 'Parque Santander',
    type: 'Parque público',
    desc: 'Zona verde ideal para descansar durante tu trayecto.',
    distance: 'A 500 m de tu ruta',
    isEco: true,
  },
  {
    id: '2',
    name: 'Cicloparqueadero Central',
    type: 'Cicloparqueadero',
    desc: 'Parqueadero seguro para bicicletas junto al centro.',
    distance: 'A 200 m de tu destino',
    isEco: true,
  },
  {
    id: '3',
    name: 'Punto de reciclaje principal',
    type: 'Punto ecológico',
    desc: 'Entrega de residuos reciclables y educación ambiental.',
    distance: 'A 800 m de tu ruta',
    isEco: true,
  },
  {
    id: '4',
    name: 'Café La Ruta',
    type: 'Cafetería',
    desc: 'Lugar para tomar algo y recargar energía durante el recorrido.',
    distance: 'A 300 m de tu ruta',
    isEco: false,
  },
];

export default function PoiScreen() {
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
                <Text style={s.title}>Puntos de interés</Text>
                <Text style={s.subtitle}>{userEmail}</Text>
              </View>
            </View>

            {/* Texto de ayuda */}
            <View style={s.hero}>
              <Text
                style={[
                  s.helperText,
                  { color: isDark ? '#e5e7eb' : '#e5e7eb' },
                ]}
              >
                Explora lugares públicos cercanos a tus trayectos: parques, cafés,
                cicloparqueaderos, puntos ecológicos y más.
              </Text>
            </View>

            {/* Lista de puntos */}
            <View style={s.list}>
              {MOCK_POI.map(poi => (
                <View
                  key={poi.id}
                  style={[
                    s.poiCard,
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
                  <View style={s.poiHeader}>
                    <View style={s.poiTitleRow}>
                      <Ionicons
                        name={poi.isEco ? 'leaf-outline' : 'location-outline'}
                        size={18}
                        color={
                          poi.isEco
                            ? colors.ecoMain
                            : isDark
                            ? '#e5e7eb'
                            : '#0f172a'
                        }
                      />
                      <Text
                        style={[
                          s.poiName,
                          { color: isDark ? '#f9fafb' : '#111827' },
                        ]}
                      >
                        {poi.name}
                      </Text>
                    </View>

                    <View
                      style={[
                        s.typeChip,
                        {
                          backgroundColor: poi.isEco
                            ? isDark
                              ? '#064e3b'
                              : '#bbf7d0'
                            : isDark
                            ? '#1f2937'
                            : '#e5e7eb',
                        },
                      ]}
                    >
                      {poi.isEco && (
                        <Ionicons
                          name="sparkles-outline"
                          size={12}
                          color="#22c55e"
                        />
                      )}
                      <Text
                        style={[
                          s.typeChipText,
                          {
                            color: poi.isEco
                              ? isDark
                                ? '#bbf7d0'
                                : '#047857'
                              : isDark
                              ? '#e5e7eb'
                              : '#111827',
                          },
                        ]}
                      >
                        {poi.type}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      s.poiDesc,
                      { color: isDark ? '#d1d5db' : '#4b5563' },
                    ]}
                  >
                    {poi.desc}
                  </Text>

                  <View style={s.poiFooter}>
                    <View style={s.distanceRow}>
                      <Ionicons
                        name="walk-outline"
                        size={14}
                        color="#22c55e"
                      />
                      <Text
                        style={[
                          s.distanceText,
                          { color: isDark ? '#bbf7d0' : '#047857' },
                        ]}
                      >
                        {poi.distance}
                      </Text>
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
                          // futuro: detalle del POI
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
                          Detalles
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          s.viewBtn,
                          { backgroundColor: colors.ecoMain },
                        ]}
                        onPress={() => {
                          // futuro: centrar mapa en este punto
                        }}
                      >
                        <Text style={s.viewBtnText}>Ver en el mapa</Text>
                        <Ionicons
                          name="map-outline"
                          size={14}
                          color="#ffffff"
                        />
                      </TouchableOpacity>
                    </View>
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
    paddingTop: spacing.sm, // como history/favorites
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

  hero: {
    marginBottom: spacing.md,
  },
  helperText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#e5e7eb',
    marginBottom: spacing.sm,
  },

  list: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  poiCard: {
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
  poiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  poiTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  poiName: {
    fontFamily: 'Times New Roman',
    fontSize: 15,
    color: '#111827',
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  typeChipText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#111827',
  },
  poiDesc: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#4b5563',
    marginBottom: spacing.xs,
  },
  poiFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  distanceText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
  },

  actionsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  secondaryBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#047857',
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: colors.ecoMain,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#ffffff',
  },
});