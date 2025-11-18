import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import FeedScreen from '../screens/FeedScreen';
import theme from '../theme/theme';

const Tab = createBottomTabNavigator();

// Placeholder screens for other tabs
const PlaceholderScreen = ({ route }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#230f13' }}>
    <Text style={{ color: 'white', fontSize: 24 }}>{route.name}</Text>
  </View>
);

const MainTabNavigator = () => {
  const colors = {
    active: theme.colors.primary,
    inactive: '#cc8e9b', // From Screen 9 design
    background: '#35181e',
    backgroundLight: 'rgba(53, 24, 30, 0.8)',
    border: '#4a2129'
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.backgroundLight,
          borderTopColor: colors.border,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
        },
        tabBarActiveTintColor: colors.active,
        tabBarInactiveTintColor: colors.inactive,
        tabBarShowLabel: false, // We'll render custom labels
      }}>
      <Tab.Screen
        name="Home"
        component={FeedScreen}
        options={{ tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconContainer}>
                <MaterialCommunityIcons name={focused ? 'home' : 'home-outline'} size={28} color={color} />
                <Text style={{ color, fontSize: 10, fontWeight: focused ? 'bold' : 'normal' }}>Home</Text>
            </View>
        )}}
      />
      <Tab.Screen
        name="Explore"
        component={PlaceholderScreen}
        options={{ tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconContainer}>
                <MaterialCommunityIcons name="magnify" size={28} color={color} />
                <Text style={{ color, fontSize: 10, fontWeight: focused ? 'bold' : 'normal' }}>Explore</Text>
            </View>
        )}}
      />
      <Tab.Screen
        name="Create"
        component={PlaceholderScreen}
        options={{
          tabBarIcon: ({}) => (
            <View style={[styles.createButton, {backgroundColor: colors.active}]}>
              <MaterialCommunityIcons name="plus" size={32} color={'#230f13'} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={PlaceholderScreen}
        options={{ tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconContainer}>
                <MaterialCommunityIcons name={focused ? 'bell' : 'bell-outline'} size={28} color={color} />
                <Text style={{ color, fontSize: 10, fontWeight: focused ? 'bold' : 'normal' }}>Notifications</Text>
            </View>
        )}}
      />
      <Tab.Screen
        name="Profile"
        component={PlaceholderScreen}
        options={{ tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconContainer}>
                <MaterialCommunityIcons name={focused ? 'account-circle' : 'account-circle-outline'} size={28} color={color} />
                <Text style={{ color, fontSize: 10, fontWeight: focused ? 'bold' : 'normal' }}>Profile</Text>
            </View>
        )}}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
    },
    createButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -30, // Move the button up
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }
})

export default MainTabNavigator;
