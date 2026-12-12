import { useColorScheme } from 'react-native';

const lightColors = {
  background: '#ffffff',
  text: '#111111',
  textMuted: '#888888',
  primary: '#4f46e5',
  error: '#e53935',
  border: '#dddddd',
};

const darkColors = {
  background: '#121212',
  text: '#f5f5f5',
  textMuted: '#9e9e9e',
  primary: '#818cf8',
  error: '#ef5350',
  border: '#333333',
};

export function useTheme() {
  const isDark = useColorScheme() === 'dark';
  return { colors: isDark ? darkColors : lightColors, isDark };
}