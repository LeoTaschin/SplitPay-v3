import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/styles/ThemeProvider';
import { theme } from '@/styles/theme';

export default function HomeScreen() {
  const { palette, isDark, mode, system } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: palette.background,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing(4),
    },
    title: {
      ...theme.typography.h1,
      color: palette.text,
      marginBottom: theme.spacing(2),
    },
    subtitle: {
      ...theme.typography.body,
      color: palette.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing(4),
    },
    info: {
      ...theme.typography.small,
      color: palette.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing(1),
    },
    accentBox: {
      backgroundColor: palette.surfaceAccent,
      padding: theme.spacing(3),
      borderRadius: theme.radius.md,
      marginTop: theme.spacing(3),
      minWidth: 200,
    },
    accentText: {
      ...theme.typography.small,
      color: palette.text,
      textAlign: 'center',
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SplitPay</Text>
      <Text style={styles.subtitle}>Arquitetura configurada com sucesso!</Text>

      <View style={styles.accentBox}>
        <Text style={styles.accentText}>
          Tema: {mode} {mode === 'system' && `(${system})`}
        </Text>
        <Text style={styles.accentText}>Modo: {isDark ? 'Escuro' : 'Claro'}</Text>
      </View>
    </View>
  );
}
