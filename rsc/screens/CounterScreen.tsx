import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function CounterScreen() {
  const [count, setCount] = useState(5);

  return (
    <View>
      <Text>Contador: {count}</Text>
      <Button title="Sumar" onPress={() => setCount(count + 1)} />
      <Button title="Restar" onPress={() => setCount(count - 1)} />
    </View>
  );
}
