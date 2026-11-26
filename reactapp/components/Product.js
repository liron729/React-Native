import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Product({ product }) {
  return (
    <View style={styles.card}>
      <View style={[styles.image, { backgroundColor: product.color }]}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>

      <View style={styles.details}>
        <View style={styles.topRow}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.rating}>★ {product.rating}</Text>
        </View>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{product.description}</Text>

        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  image: {
    width: 104,
    height: 104,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  details: {
    flex: 1,
    paddingLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  rating: {
    color: '#B45309',
    fontSize: 13,
    fontWeight: '700',
  },
  name: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 7,
  },
  description: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  price: {
    color: '#4F46E5',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 'auto',
  },
});
