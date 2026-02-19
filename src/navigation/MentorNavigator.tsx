import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MentorStackParamList } from './types';
import MentorHomeScreen from '../screens/mentor/MentorHomeScreen';

const Stack = createNativeStackNavigator<MentorStackParamList>();

export default function MentorNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MentorHome" component={MentorHomeScreen} />
    </Stack.Navigator>
  );
}
