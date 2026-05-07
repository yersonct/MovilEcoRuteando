// app/_layout.tsx
import { Stack } from 'expo-router';
import React from 'react';

import { ThemeProvider } from '../src/shared/store/ThemeContext';
import { LanguageProvider } from '../src/shared/store/LanguageContext';
import { AuthProvider } from '../src/shared/store/AuthContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}