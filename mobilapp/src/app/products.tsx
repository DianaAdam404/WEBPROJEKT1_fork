import { StyleSheet, Text, View, FlatList, Image, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000000' : '#ffffff' },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
          Termékek
        </Text>
      </View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View
            style={[
              styles.productCard,
              {
                backgroundColor: isDark ? '#1c1c1c' : '#f2f2f2',
                borderColor: isDark ? '#444444' : '#dddddd',
              },
            ]}
          >
            <Image source={{ uri: item.thumbnail }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={[styles.productTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
                {item.title}
              </Text>
              <Text style={[styles.productDescription, { color: isDark ? '#cccccc' : '#555555' }]}>
                {item.description}
              </Text>
              <Text style={[styles.productPrice, { color: isDark ? '#ffffff' : '#000000' }]}>
                Ár: ${item.price}
              </Text>
            </View>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  productCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  productDescription: {
    marginTop: 4,
  },
  productPrice: {
    marginTop: 8,
    fontWeight: '700',
  },
});