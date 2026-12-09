import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, Pressable, RefreshControl, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Product = {
  id: number;
  title: string;
  price: number;
  stock: number;
  thumbnail: string;
};

type DummyJsonProductsResponse = {
  products: Product[];
};

const DUMMY_JSON_PRODUCTS_URL = 'https://dummyjson.com/products';

export default function ProductsScreen() {
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const contentInsets = {
    paddingTop: safeAreaInsets.top + Spacing.three,
    paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const loadProducts = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await fetch(DUMMY_JSON_PRODUCTS_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as DummyJsonProductsResponse;
      setProducts(data.products);
    } catch {
      setError('Nem sikerült betölteni a termékeket.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  return (
    <FlatList
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.contentContainer, contentInsets]}
      data={products}
      keyExtractor={(item) => item.id.toString()}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void loadProducts(true)}
          tintColor={theme.text}
        />
      }
      ListHeaderComponent={
        <ThemedText type="title" style={styles.title}>
          Termékek
        </ThemedText>
      }
      ListEmptyComponent={
        loading ? (
          <ActivityIndicator size="large" color={theme.text} />
        ) : (
          <ThemedText themeColor="textSecondary">{error ?? 'Nincs termék.'}</ThemedText>
        )
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() => void Linking.openURL(`${DUMMY_JSON_PRODUCTS_URL}/${item.id}`)}
          style={({ pressed }) => [
            styles.productCard,
            { opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <ThemedView type="backgroundElement" style={styles.productCardContent}>
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.productImage}
              contentFit="cover"
            />
            <ThemedView type="backgroundElement" style={styles.productDetails}>
              <ThemedText type="subtitle">{item.title}</ThemedText>
              <ThemedText themeColor="textSecondary">Ár: ${item.price}</ThemedText>
              <ThemedText themeColor="textSecondary">Készlet: {item.stock} db</ThemedText>
              <ThemedText type="linkPrimary">Részletek megnyitása</ThemedText>
            </ThemedView>
          </ThemedView>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  contentContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.three,
    gap: Spacing.two,
  },
  title: {
    marginBottom: Spacing.two,
  },
  productCard: {
    borderRadius: Spacing.three,
  },
  productCardContent: {
    flexDirection: 'row',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  productImage: {
    width: 96,
    height: 96,
    borderRadius: Spacing.two,
  },
  productDetails: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.one,
  },
});