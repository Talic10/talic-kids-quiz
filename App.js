import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import ProfileScreen    from './src/screens/ProfileScreen';
import ShowScreen       from './src/screens/ShowScreen';
import DifficultyScreen from './src/screens/DifficultyScreen';
import QuizScreen       from './src/screens/QuizScreen';
import ResultScreen     from './src/screens/ResultScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Profile"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#0a0a1a' },
          animationEnabled: true,
        }}
      >
        <Stack.Screen name="Profile"    component={ProfileScreen} />
        <Stack.Screen name="Show"       component={ShowScreen} />
        <Stack.Screen name="Difficulty" component={DifficultyScreen} />
        <Stack.Screen name="Quiz"       component={QuizScreen} />
        <Stack.Screen name="Result"     component={ResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}