// app/(tabs)/report.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, colors } from '../../src/shared/theme';
import { useAuth } from '../../src/shared/store/AuthContext';
import { useThemeMode } from '../../src/shared/store/ThemeContext';

const OBSTACLE_TYPES = [
  { key: 'hole', label: 'Hueco en la vía', icon: 'alert-circle-outline' },
  { key: 'blocked', label: 'Cicloruta bloqueada', icon: 'bicycle-outline' },
  { key: 'flood', label: 'Inundación / agua', icon: 'water-outline' },
  { key: 'works', label: 'Obras en la vía', icon: 'construct-outline' },
  { key: 'traffic', label: 'Tráfico muy pesado', icon: 'car-outline' },
  { key: 'lighting', label: 'Falta de iluminación', icon: 'moon-outline' },
  {
    key: 'other',
    label: 'Otro problema',
    icon: 'chatbubble-ellipses-outline',
  },
];

export default function ReportScreen() {
  const router = useRouter();
  const { auth } = useAuth();
  const userEmail = auth.email ?? 'usuario@ecoruteando.com';
  const { theme } = useThemeMode();
  const isDark = theme === 'dark';

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [showTypeList, setShowTypeList] = useState(false);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const insets = useSafeAreaInsets();

  const handlePickPhoto = async () => {
    setPhotoUri('https://via.placeholder.com/300x180.png?text=Foto+del+obstaculo');
  };

  const handleSend = () => {
    if (!selectedType || !location.trim()) return;

    console.log('Reporte enviado', {
      type: selectedType,
      location,
      details,
      userEmail,
      photoUri,
    });

    setLocation('');
    setDetails('');
    setSelectedType(null);
    setPhotoUri(null);
    setShowTypeList(false);
    router.replace('/(tabs)');
  };

  const selectedTypeObj = OBSTACLE_TYPES.find(t => t.key === selectedType);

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
            <View
              style={[
                s.card,
                {
                  backgroundColor: isDark
                    ? 'rgba(15,23,42,0.98)'
                    : 'rgba(255,255,255,0.97)',
                  borderColor: isDark
                    ? 'rgba(55,65,81,0.9)'
                    : 'rgba(255,255,255,0.6)',
                },
              ]}
            >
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
                  <Text
                    style={[
                      s.title,
                      { color: isDark ? '#f9fafb' : colors.ecoDark },
                    ]}
                  >
                    Reporte ciudadano
                  </Text>
                  <Text
                    style={[
                      s.subtitle,
                      {
                        color: isDark ? 'rgba(156,163,175,0.95)' : colors.textMuted,
                      },
                    ]}
                  >
                    {userEmail}
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  s.helperText,
                  { color: isDark ? '#d1d5db' : colors.textMuted },
                ]}
              >
                Reporta obstáculos que dificulten las rutas ecológicas: huecos,
                inundaciones, ciclorutas bloqueadas, falta de luz, etc.
              </Text>

              {/* Select de tipo de obstáculo */}
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : colors.ecoDark },
                ]}
              >
                Tipo de obstáculo
              </Text>
              <TouchableOpacity
                style={[
                  s.selectTrigger,
                  {
                    backgroundColor: isDark
                      ? 'rgba(15,23,42,0.98)'
                      : 'rgba(249,250,251,0.98)',
                    borderColor: isDark
                      ? 'rgba(55,65,81,0.9)'
                      : 'rgba(209,213,219,0.9)',
                  },
                ]}
                onPress={() => setShowTypeList(prev => !prev)}
              >
                <View style={s.selectLeft}>
                  {selectedTypeObj ? (
                    <>
                      <Ionicons
                        name={selectedTypeObj.icon as any}
                        size={18}
                        color="#22c55e"
                      />
                      <Text
                        style={[
                          s.selectText,
                          { color: isDark ? '#e5e7eb' : '#111827' },
                        ]}
                      >
                        {selectedTypeObj.label}
                      </Text>
                    </>
                  ) : (
                    <Text
                      style={[
                        s.selectPlaceholder,
                        {
                          color: isDark
                            ? 'rgba(148,163,184,0.9)'
                            : 'rgba(148,163,184,0.9)',
                        },
                      ]}
                    >
                      Selecciona el tipo de obstáculo
                    </Text>
                  )}
                </View>
                <Ionicons
                  name={showTypeList ? 'chevron-up-outline' : 'chevron-down-outline'}
                  size={16}
                  color={isDark ? '#9ca3af' : '#4b5563'}
                />
              </TouchableOpacity>

              {showTypeList && (
                <View
                  style={[
                    s.selectList,
                    {
                      backgroundColor: isDark ? '#020617' : '#f9fafb',
                      borderColor: isDark
                        ? 'rgba(55,65,81,0.9)'
                        : 'rgba(209,213,219,0.9)',
                    },
                  ]}
                >
                  {OBSTACLE_TYPES.map(item => (
                    <TouchableOpacity
                      key={item.key}
                      style={[
                        s.selectItem,
                        selectedType === item.key && s.selectItemSelected,
                      ]}
                      onPress={() => {
                        setSelectedType(item.key);
                        setShowTypeList(false);
                      }}
                    >
                      <View style={s.selectItemLeft}>
                        <Ionicons
                          name={item.icon as any}
                          size={18}
                          color={
                            selectedType === item.key
                              ? '#ffffff'
                              : '#22c55e'
                          }
                        />
                        <Text
                          style={[
                            s.selectItemText,
                            {
                              color:
                                selectedType === item.key
                                  ? '#ffffff'
                                  : isDark
                                  ? '#e5e7eb'
                                  : '#111827',
                            },
                          ]}
                        >
                          {item.label}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              {/* Ubicación */}
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : colors.ecoDark },
                ]}
              >
                Ubicación aproximada
              </Text>
              <TextInput
                placeholder="Ej: Cra 5 con calle 10, junto al parque"
                placeholderTextColor="rgba(148,163,184,0.9)"
                value={location}
                onChangeText={setLocation}
                style={[
                  s.input,
                  {
                    backgroundColor: isDark
                      ? '#020617'
                      : 'rgba(249,250,251,0.98)',
                    borderColor: isDark
                      ? 'rgba(55,65,81,0.9)'
                      : 'rgba(209,213,219,0.9)',
                    color: isDark ? '#e5e7eb' : '#111827',
                  },
                ]}
              />

              {/* Foto */}
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : colors.ecoDark },
                ]}
              >
                Foto del obstáculo
              </Text>
              <Text
                style={[
                  s.photoHelp,
                  { color: isDark ? '#9ca3af' : colors.textMuted },
                ]}
              >
                Adjunta una foto para que el administrador pueda validar mejor el
                reporte (muy recomendado).
              </Text>

              <View style={s.photoRow}>
                <TouchableOpacity
                  style={[
                    s.photoBtn,
                    {
                      backgroundColor: isDark ? '#022c22' : '#ecfdf5',
                      borderColor: isDark ? '#22c55e' : '#a7f3d0',
                    },
                  ]}
                  onPress={handlePickPhoto}
                >
                  <Ionicons
                    name={photoUri ? 'images-outline' : 'camera-outline'}
                    size={18}
                    color="#22c55e"
                  />
                  <Text
                    style={[
                      s.photoBtnText,
                      { color: isDark ? '#bbf7d0' : '#047857' },
                    ]}
                  >
                    {photoUri ? 'Cambiar foto' : 'Tomar o seleccionar foto'}
                  </Text>
                </TouchableOpacity>

                {photoUri && (
                  <View
                    style={[
                      s.photoPreviewWrapper,
                      {
                        borderColor: isDark
                          ? 'rgba(55,65,81,0.9)'
                          : 'rgba(209,213,219,0.9)',
                      },
                    ]}
                  >
                    <Image
                      source={{ uri: photoUri }}
                      style={s.photoPreview}
                      resizeMode="cover"
                    />
                  </View>
                )}
              </View>

              {/* Detalles */}
              <Text
                style={[
                  s.sectionTitle,
                  { color: isDark ? '#e5e7eb' : colors.ecoDark },
                ]}
              >
                Detalles adicionales
              </Text>
              <TextInput
                placeholder="Describe qué está pasando y cómo afecta la ruta..."
                placeholderTextColor="rgba(148,163,184,0.9)"
                value={details}
                onChangeText={setDetails}
                multiline
                numberOfLines={4}
                style={[
                  s.input,
                  s.textarea,
                  {
                    backgroundColor: isDark
                      ? '#020617'
                      : 'rgba(249,250,251,0.98)',
                    borderColor: isDark
                      ? 'rgba(55,65,81,0.9)'
                      : 'rgba(209,213,219,0.9)',
                    color: isDark ? '#e5e7eb' : '#111827',
                  },
                ]}
              />

              {/* Enviar */}
              <TouchableOpacity
                style={[
                  s.sendBtn,
                  (!selectedType || !location.trim()) && s.sendBtnDisabled,
                ]}
                onPress={handleSend}
                disabled={!selectedType || !location.trim()}
              >
                <Text style={s.sendBtnText}>Enviar reporte</Text>
                <Ionicons
                  name="send-outline"
                  size={16}
                  color="#ffffff"
                />
              </TouchableOpacity>

              <Text
                style={[
                  s.footerNote,
                  { color: isDark ? '#9ca3af' : colors.textMuted },
                ]}
              >
                Los reportes serán validados según RF17 y RF18 del SRS y podrán
                usarse para ajustar rutas y alertas ecológicas.
              </Text>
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
  card: {
    width: '100%',
    borderRadius: 24,
    padding: spacing.lg,
    borderWidth: 1,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: -4,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.ecoMain,
  },
  headerTextBlock: {
    flex: 1,
  },
  title: {
    fontFamily: 'Times New Roman',
    fontSize: 22,
    color: colors.ecoDark,
    textAlign: 'right',
  },
  subtitle: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'right',
  },
  helperText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },

  sectionTitle: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: colors.ecoDark,
    marginTop: spacing.sm,
    marginBottom: 4,
  },

  selectTrigger: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  selectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  selectPlaceholder: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
  },
  selectText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
  },
  selectList: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  selectItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  selectItemSelected: {
    backgroundColor: '#047857',
  },
  selectItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  selectItemText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#111827',
  },

  input: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#111827',
  },
  textarea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },

  photoHelp: {
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 4,
  },
  photoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  photoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  photoBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 12,
  },
  photoPreviewWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    backgroundColor: '#020617',
  },
  photoPreview: {
    width: 150,
    height: 90,
  },

  sendBtn: {
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 999,
    backgroundColor: colors.ecoMain,
    paddingVertical: 8,
  },
  sendBtnDisabled: {
    backgroundColor: 'rgba(16,185,129,0.4)',
  },
  sendBtnText: {
    fontFamily: 'Times New Roman',
    fontSize: 13,
    color: '#ffffff',
  },
  footerNote: {
    marginTop: spacing.sm,
    fontFamily: 'Times New Roman',
    fontSize: 11,
    color: colors.textMuted,
  },
});