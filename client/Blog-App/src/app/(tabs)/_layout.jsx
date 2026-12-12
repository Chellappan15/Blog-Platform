import { Tabs } from "expo-router";
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

export default function TabsLayout() {
  const [showIcons, setShowIcons] = useState(Platform.OS !== 'web');
  useEffect(() => {
    setShowIcons(true);
  }, []);

  // The icon font renders differently during static export and browser hydration.
  const tabIcon = (name) => ({ color, size }) => showIcons
    ? <MaterialIcons name={name} size={size} color={color} />
    : <View style={{ width: size, height: size }} />;

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#0f172a',
        borderTopColor: '#1e293b',
        height: 60,
        paddingBottom: 5,
      },
      tabBarActiveTintColor: '#38bdf8',
      tabBarInactiveTintColor: '#94a3b8'
    }}>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: tabIcon("home") }} />
      <Tabs.Screen name="myPosts" options={{ title: "My Posts", tabBarIcon: tabIcon("list") }} />
      <Tabs.Screen name="addPost" options={{ title: "Add Post", tabBarIcon: tabIcon("post-add") }} />
      <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: tabIcon("settings") }} />
    </Tabs>
  )
}
