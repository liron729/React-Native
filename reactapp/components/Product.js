import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product }) {
  const price = Number.isInteger(product.price) ? String(product.price) : product.price.toFixed(2);

  return (
    <View style={styles.card}>
      <View style={[styles.image, { backgroundColor: product.color || '#E8F4F7' }]}>
        {product.imageUri ? (
          <Image source={{ uri: product.imageUri }} style={styles.productImage} resizeMode="cover" />
        ) : (
          <Text style={styles.emoji}>{product.emoji || '📦'}</Text>
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.description} numberOfLines={2}>{product.description}</Text>
        <View style={styles.priceBadge}>
          <Text style={styles.price}>${price}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 132,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E9EDF3',
    shadowColor: '#263248',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 9,
    elevation: 2,
  },
  image: {
    width: 100,
    height: 106,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
  },
  details: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
    paddingLeft: 14,
  },
  name: {
    color: '#263248',
    fontSize: 17,
    fontWeight: '800',
    maxWidth: '100%',
  },
  category: {
    color: '#20B8D7',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
  },
  description: {
    color: '#818B9B',
    fontSize: 11,
    fontStyle: 'italic',
    lineHeight: 15,
    marginTop: 5,
  },
  priceBadge: {
    backgroundColor: '#343F55',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginTop: 7,
  },
  price: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});
