// app/_layout.tsx
import React from 'react';
import { Stack } from 'expo-router';

import { ThemeProvider } from '../src/shared/store/ThemeContext';
import { LanguageProvider } from '../src/shared/store/LanguageContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </LanguageProvider>
    </ThemeProvider>
  );
}