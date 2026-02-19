import { useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import HomeScreen from "./src/screens/HomeScreen";
import ActiveScreen from "./src/screens/ActiveScreen";
import HowToScreen from "./src/screens/HowToScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import { SettingsProvider, useSettings } from "./src/context/SettingsContext";

const Tab = createBottomTabNavigator();
const SAVED_KEY = "zaver_saved";
const ACTIVE_KEY = "zaver_active";

function AppNavigator() {
  const { theme, t } = useSettings();
  const [savedItems, setSavedItems] = useState([
    { id: 1, title: "Air Force 1", brand: "Nike", price: 1199, image: null },
    { id: 2, title: "Hoodie Classic", brand: "H&M", price: 299, image: null },
    { id: 3, title: "Solglasögon Wayfarer", brand: "Ray-Ban", price: 1599, image: null },
  ]);
  const [activeItems, setActiveItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(SAVED_KEY);
        const active = await AsyncStorage.getItem(ACTIVE_KEY);
        if (saved) setSavedItems(JSON.parse(saved));
        if (active) setActiveItems(JSON.parse(active));
      } catch (e) {
        console.error("Kunde inte ladda data", e);
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(SAVED_KEY, JSON.stringify(savedItems));
  }, [savedItems, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(ACTIVE_KEY, JSON.stringify(activeItems));
  }, [activeItems, loaded]);

  useEffect(() => {
    if (!loaded) return;
    timerRef.current = setInterval(() => {
      setActiveItems((prev) =>
        prev
          .map((item) => ({ ...item, timeLeft: item.timeLeft - 1 }))
          .filter((item) => {
            if (item.timeLeft <= 0) {
              setSavedItems((s) => [...s, { ...item }]);
              return false;
            }
            return true;
          })
      );
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [loaded]);

  const handleAddToActive = (product) => {
    setActiveItems((prev) => [...prev, { ...product, id: Date.now(), timeLeft: 86400 }]);
  };

  const handleRemoveActive = (id) => {
    setActiveItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalSaved = savedItems.reduce((sum, i) => sum + i.price, 0);

  if (!loaded) return null;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.tabBar,
            borderTopColor: theme.tabBarBorder,
            height: 82,
            paddingBottom: 16,
            paddingTop: 10,
          },
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: theme.textMuted,
          tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
          tabBarIcon: ({ color }) => {
            const icons = {
              [t.home]: "home",
              [t.active]: "time-outline",
              [t.howTo]: "help-circle-outline",
              [t.settings]: "settings-outline",
            };
            return <Ionicons name={icons[route.name]} size={22} color={color} />;
          },
        })}
      >
        <Tab.Screen name={t.home}>
          {() => <HomeScreen totalSaved={totalSaved} items={savedItems} />}
        </Tab.Screen>
        <Tab.Screen name={t.active}>
          {() => (
            <ActiveScreen
              activeItems={activeItems}
              onAddComplete={handleAddToActive}
              onRemove={handleRemoveActive}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name={t.howTo} component={HowToScreen} />
        <Tab.Screen name={t.settings} component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AppNavigator />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}