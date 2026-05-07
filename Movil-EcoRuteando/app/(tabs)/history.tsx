// app/(tabs)/history.tsx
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

const MOCK_TRIPS = [
  {
    id: '1',
    from: 'Barrio Las Palmas',
    to: 'Centro de Neiva',
    mode: 'Bus + Bicicleta',
    co2: '0.35 t CO₂ evitado',
    date: 'Hoy, 8:15 a.m.',
  },
  {
    id: '2',
    from: 'Universidad',
    to: 'Parque Santander',
    mode: 'Solo Bicicleta',
    co2: '0.12 t CO₂ evitado',
    date: 'Ayer, 4:30 p.m.',
  },
  {
    id: '3',
    from: 'Casa',
    to: 'Terminal de transporte',
    mode: 'Bus',
    co2: '0.08 t CO₂ evitado',
    date: '02 mayo, 7:10 a.m.',
  },
];

export default function HistoryScreen() {
  const router = useRouter();
  const { auth } = useAuth();
  const userEmail = auth.email ?? 'usuario@ecoruteando.com';
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';

  const insets = useSafeAreaInsets();

  const handleExportPDF = () => {
    console.log('Exportar historial a PDF');
  };

  const handleExportExcel = () => {
    console.log('Exportar historial a Excel');
  };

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
                <Text style={s.title}>Historial de trayectos</Text>
                <Text
                  style={[
                    s.subtitle,
                    { color: isDark ? 'rgba(226,232,240,0.9)' : 'rgba(226,232,240,0.9)' },
                  ]}
                >
                  {userEmail}
                </Text>
              </View>
            </View>

            {/* Fila de resumen + exportar */}
            <View style={s.topRow}>
              {/* Resumen rápido */}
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
                    name="trail-sign-outline"
                    size={18}
                    color="#047857"
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        s.summaryLabel,
                        { color: isDark ? '#a7f3d0' : '#047857' },
                      ]}
                    >
                      Trayectos registrados
                    </Text>
                    <Text
                      style={[
                        s.summaryNumber,
                        { color: isDark ? '#bbf7d0' : '#022c22' },
                      ]}
                    >
                      {MOCK_TRIPS.length}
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
                        { color: isDark ? '#a7f3d0' : '#047857' },
                      ]}
                    >
                      CO₂ total evitado
                    </Text>
                    <Text
                      style={[
                        s.summaryNumber,
                        { color: isDark ? '#bbf7d0' : '#022c22' },
                      ]}
                    >
                      ~1.0 t
                    </Text>
                  </View>
                </View>
              </View>

              {/* Botones exportar */}
              <View style={s.exportCol}>
                <TouchableOpacity
                  style={s.exportBtnPdf}
                  onPress={handleExportPDF}
                >
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color="#f9fafb"
                  />
                  <Text style={s.exportBtnPdfText}>Exportar PDF</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    s.exportBtnExcel,
                    {
                      backgroundColor: isDark ? 'rgba(15,23,42,0.9)' : '#ecfdf5',
                      borderColor: isDark ? '#22c55e' : '#16a34a',
                    },
                  ]}
                  onPress={handleExportExcel}
                >
                  <Ionicons
                    name="download-outline"
                    size={16}
                    color={isDark ? '#bbf7d0' : '#166534'}
                  />
                  <Text
                    style={[
                      s.exportBtnExcelText,
                      { color: isDark ? '#bbf7d0' : '#166534' },
                    ]}
                  >
                    Exportar Excel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Lista de trayectos */}
            <View style={s.list}>
              {MOCK_TRIPS.map((trip, index) => (
                <View key={trip.id} style={s.tripRowWrapper}>
                  {/* línea de timeline a la izquierda */}
                  <View style={s.timelineCol}>
                    <View
                      style={[
                        s.timelineCircle,
                        {
                          backgroundColor: isDark ? '#022c22' : '#bbf7d0',
                          borderColor: '#16a34a',
                        },
                      ]}
                    />
                    {index < MOCK_TRIPS.length - 1 && (
                      <View
                        style={[
                          s.timelineLine,
                          {
                            backgroundColor: isDark
                              ? 'rgba(34,197,94,0.8)'
                              : 'rgba(163,230,207,0.8)',
                          },
                        ]}
                      />
                    )}
                  </View>

                  {/* tarjeta de trayecto */}
                  <View
                    style={[
                      s.tripCard,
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
                    <View style={s.tripHeaderRow}>
                      <View style={s.tripTitleBlock}>
                        <Text
                          style={[
                            s.tripTitle,
                            { color: isDark ? '#e5e7eb' : '#111827' },
                          ]}
                        >
                          {trip.from}
                        </Text>
                        <View style={s.tripArrowRow}>
                          <Ionicons
                            name="arrow-forward-outline"
                            size={14}
                            color={isDark ? '#9ca3af' : '#6b7280'}
                          />
                          <Text
                            style={[
                              s.tripTitleDest,
                              { color: isDark ? '#cbd5f5' : '#4b5563' },
                            ]}
                          >
                            {trip.to}
                          </Text>
                        </View>
                      </View>
                      <Text
                        style={[
                          s.tripDate,
                          { color: isDark ? '#9ca3af' : '#6b7280' },
                        ]}
                      >
                        {trip.date}
                      </Text>
                    </View>

                    <View style={s.tripMetaRow}>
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
                          {trip.mode}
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
                          {trip.co2}
                        </Text>
                      </View>
                    </View>

                    <View style={s.tripFooterRow}>
                      <TouchableOpacity style={s.linkBtn}>
                        <Ionicons
                          name="map-outline"
                          size={14}
                          color="#22c55e"
                        />
                        <Text
                          style={[
                            s.linkText,
                            { color: isDark ? '#bbf7d0' : '#047857' },
                          ]}
                        >
                          Ver detalles del recorrido
                        </Text>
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
    width: 200,
    height: 200,
    borderRadius: 100,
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

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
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

  exportCol: {
    width: 130,
    gap: 8,
  },
  exportBtnPdf: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#1f2937',
  },
  exportBtnPdfText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#f9fafb',
  },
  exportBtnExcel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  exportBtnExcelText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: '#166534',
  },

  list: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  tripRowWrapper: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  timelineCol: {
    width: 24,
    alignItems: 'center',
  },
  timelineCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#bbf7d0',
    borderWidth: 2,
    borderColor: '#16a34a',
    marginTop: spacing.md,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: 'rgba(163,230,207,0.8)',
    marginTop: 2,
    marginBottom: spacing.md,
  },

  tripCard: {
    flex: 1,
    borderRadius: 18,
    padding: spacing.md,
    marginLeft: 4,
    backgroundColor: 'rgba(249,250,251,0.98)',
    borderWidth: 1,
    borderColor: 'rgba(209,213,219,0.8)',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  tripHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  tripTitleBlock: {
    flex: 1,
  },
  tripTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 14,
    color: '#111827',
  },
  tripArrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  tripTitleDest: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#4b5563',
  },
  tripDate: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'right',
  },

  tripMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
    flexWrap: 'wrap',
    gap: 8,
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

  tripFooterRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  linkText: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: '#047857',
    textDecorationLine: 'underline',
  },
});