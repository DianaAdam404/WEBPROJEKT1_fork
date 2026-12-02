import { StyleSheet, Text, View, useColorScheme } from 'react-native';
import Constants from 'expo-constants';

import { Colors } from '@/constants/theme';

export default function ProductsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000000' : '#ffffff' },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
        Products Screen
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});