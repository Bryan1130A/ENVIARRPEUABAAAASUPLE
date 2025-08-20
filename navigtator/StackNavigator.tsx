import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import { Screen1 } from '../rsc/screens/screen1';
import CounterScreen from '../rsc/screens/CounterScreen';
import { ProductListScreen } from '../rsc/screens/ProductListeScreen';

const Stack = createNativeStackNavigator();

export const StackNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Screen1" component={Screen1} />
                <Stack.Screen name="Screen2" component={ProductListScreen} />
                <Stack.Screen name="Screen3" component={CounterScreen} />
                
            </Stack.Navigator>
        </NavigationContainer>
    )
}