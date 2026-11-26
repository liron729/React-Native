import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Product from '../components/Product';
import products from '../data/products.json';

export default function ProductsScreen({ onBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Resources</Text>
        </Pressable>
        <Text style={styles.title}>Products</Text>
        <Text style={styles.subtitle}>{products.length} items available</Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <Product product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 16,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#4F46E5',
    fontSize: 16,
  },
  title: {
    color: '#0F172A',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 4,
  },
  list: {
    padding: 16,
  },
});
