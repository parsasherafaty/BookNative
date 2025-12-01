import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from '@/hooks/useColorScheme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {

  const insets = useSafeAreaInsets(); // for ios

  return (
    <Tabs screenOptions={{
        tabBarActiveTintColor: "#078200",
        headerShown: false,
        tabBarStyle: {backgroundColor : "#262626" , height : 60 + insets.bottom , paddingTop : 3 , paddingBottom : insets.bottom},
        headerTitleStyle : {fontWeight : "600"},
      }}>
      <Tabs.Screen name="Home" options={{title: 'Home' , tabBarIcon : ({color})=>(<Ionicons name="home-outline" size={26} color={color}/>)}}/>
      <Tabs.Screen name="Create" options={{title: 'Create' , tabBarIcon : ({color})=>(<Ionicons name="add-circle-outline" size={26} color={color}/>)}}/>
      <Tabs.Screen name="Profile" options={{title: 'Profile' , tabBarIcon : ({color})=>(<Ionicons name="person-outline" size={26} color={color}/>)}}/>
    </Tabs>
  );
}
