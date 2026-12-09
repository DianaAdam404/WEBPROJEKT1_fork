import { StyleSheet, Text, View, FlatList, Image, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
//import Constants from 'expo-constants';
import { useEffect, useState } from 'react';
import axios from 'axios';

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=20';

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

export default function ProductsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(PRODUCTS_URL);
        setProducts(response.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000000' : '#ffffff' },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
        Termékek
      </Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderBottomColor: isDark ? '#ffffff' : '#000000',
            }}
          >
            <Text style={{ color: isDark ? '#ffffff' : '#000000' }}>
              {item.title}
            </Text>
            <Text style={{ color: isDark ? '#ffffff' : '#000000' }}>
              {item.description}
            </Text>
            <Text style={{ color: isDark ? '#ffffff' : '#000000' }}>
              Ár: ${item.price}
            </Text>
            <Image
              source={{ uri: item.thumbnail }}
              style={{ width: 100, height: 100 }}
            />
          </View>
        )}
      />
    </View>
  </SafeAreaView>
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});