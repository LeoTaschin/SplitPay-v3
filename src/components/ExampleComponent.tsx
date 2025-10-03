import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/styles/ThemeProvider';

interface ExampleComponentProps {
  title: string;
  subtitle?: string;
}

export function ExampleComponent({ title, subtitle }: ExampleComponentProps) {
  const { palette, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: palette.textSecondary }]}>{subtitle}</Text>
      )}
      <View style={[styles.accent, { backgroundColor: palette.surfaceAccent }]}>
        <Text style={[styles.accentText, { color: palette.text }]}>
          Modo: {isDark ? 'Escuro' : 'Claro'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    margin: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  accent: {
    padding: 8,
    borderRadius: 8,
  },
  accentText: {
    fontSize: 12,
    textAlign: 'center',
  },
});
