import React from 'react';
import { View, Text, FlatList } from 'react-native';

const products = [
  { name: 'mouse', price: 50 },
  { name: 'laptop', price: 1500 },
  { name: 'teclado', price: 80 },
  { name: 'monitor', price: 120 },
];

export function ProductListScreen() {
  const total = products.reduce((sum, product) => sum + product.price, 0);

  return (
    <View>
      <Text>Productos</Text>
      <FlatList
        data={products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - ${item.price}</Text>
        )}
      />
      <Text>Total{total}</Text>
    </View>
  );
}
