import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image } from "react-native";
import avatar from "../../assets/images/u_4.png";
import backImg from "../../assets/images/arrow_l_w.png";
import aa from "../../assets/images/search (1).png";
import house from "../../assets/images/house-blank (3).png";
import road from "../../assets/images/user-roadmap.png";
import calendar from "../../assets/images/calendar-day (12).png";

import file_user from "../../assets/images/file-user.png";

import tshirt from "../../assets/images/tshirt_w.png";

import settings from "../../assets/images/settings (5).png";
export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Login",
        }}
      />
      {/* <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="paperplane.fill" color={color} />
          ),
        }}
      /> */}

      <Tabs.Screen
        name="equipments"
        options={{
          title: "ציוד",
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={tshirt}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="documents"
        options={{
          title: "מסמכים",
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={file_user}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'לו"ז',
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={calendar}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tours"
        options={{
          title: "סיורים",
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={road}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="home"
        options={{
          title: "בית",
          tabBarIcon: ({ focused, size }) => (
            <Image
              source={house}
              style={{
                width: size ?? 22,
                height: size ?? 22,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}
