import { FlatList, Image, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type GalleryItem = {
  id: number;
  image: number;
  title: string;
};

const galleryItems: GalleryItem[] = [
  { id: 1, image: require('../../assets/20261209_121655.jpg'), title: 'Kép 1' },
  { id: 2, image: require('../../assets/20261209_122549.jpg'), title: 'Kép 2' },
  { id: 3, image: require('../../assets/20261209_121713.jpg'), title: 'Kép 3' },
  { id: 4, image: require('../../assets/20261209_125446.jpg'), title: 'Kép 4' },
];

export default function ImageGallery() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000000' : '#ffffff' },
      ]}
    >
      <FlatList
        style={styles.scrollView}
        data={galleryItems}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator
        bounces
        ListHeaderComponent={
          <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
            Képgaléria
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <Text style={[styles.caption, { color: isDark ? '#ffffff' : '#000000' }]}>
              {item.title}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginVertical: 12,
  },
  card: {
    gap: 8,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 12,
  },
  caption: {
    fontSize: 16,
    fontWeight: '600',
  },
});