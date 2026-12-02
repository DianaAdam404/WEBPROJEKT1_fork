import { Linking, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import Constants from 'expo-constants';

import { Colors } from '@/constants/theme';

const appVersion = Constants.expoConfig?.version ?? '1.0.0';
const buildNumber =
  Constants.expoConfig?.ios?.buildNumber ??
  Constants.expoConfig?.android?.versionCode?.toString() ??
  '1';

export default function AboutScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const openLink = (url: string) => {
    void Linking.openURL(url);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
        <Text style={[styles.title, { color: colors.text }]}>About</Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>
          Rövid leírás arról, mit tud az alkalmazás és mi a fő célja.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.text }]}>Verzió</Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {appVersion} ({buildNumber})
          </Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
        <Pressable onPress={() => openLink('https://example.com/privacy')} style={styles.linkRow}>
          <Text style={[styles.linkText, { color: colors.text }]}>Adatvédelmi tájékoztató</Text>
        </Pressable>
        <Pressable onPress={() => openLink('https://example.com/terms')} style={styles.linkRow}>
          <Text style={[styles.linkText, { color: colors.text }]}>Felhasználási feltételek</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
  },
  value: {
    fontSize: 15,
    opacity: 0.8,
  },
  linkRow: {
    paddingVertical: 6,
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});