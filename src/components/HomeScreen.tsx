import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/styles/ThemeProvider';
import { useAuth } from '@/providers/AuthProvider';
import { theme } from '@/styles/theme';

export default function HomeScreen() {
  const { palette } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Erro ao fazer logout
    }
  };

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
    userInfo: {
      backgroundColor: palette.surface,
      padding: theme.spacing(3),
      borderRadius: theme.radius.md,
      marginBottom: theme.spacing(4),
      minWidth: 200,
    },
    userText: {
      ...theme.typography.small,
      color: palette.text,
      textAlign: 'center',
      marginBottom: theme.spacing(1),
    },
    logoutButton: {
      backgroundColor: theme.colors.erro,
      paddingVertical: theme.spacing(2),
      paddingHorizontal: theme.spacing(4),
      borderRadius: theme.radius.md,
    },
    logoutButtonText: {
      ...theme.typography.button,
      color: '#FFFFFF',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SplitPay</Text>
      <Text style={styles.subtitle}>Bem-vindo ao app!</Text>

      <View style={styles.userInfo}>
        <Text style={styles.userText}>Usuário: {user?.name}</Text>
        <Text style={styles.userText}>Email: {user?.email}</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
