import { useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

import HomeScreen from "./src/screens/HomeScreen";
import ActiveScreen from "./src/screens/ActiveScreen";
import HowToScreen from "./src/screens/HowToScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  const [savedItems, setSavedItems] = useState([
    { id: 1, title: "Air Force 1", brand: "Nike", price: 1199, image: null },
    { id: 2, title: "iPhone 15 fodral", brand: "Apple", price: 349, image: null },
    { id: 3, title: "Hoodie Classic", brand: "H&M", price: 299, image: null },
  ]);
  const [activeItems, setActiveItems] = useState([
    { id: 10, title: "Ultraboost 22", brand: "Adidas", price: 1799, image: null, timeLeft: 86398 },
  ]);

  const timerRef = useRef(null);

  useEffect(() => {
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
  }, []);

  const handleAddToActive = (product) => {
    setActiveItems((prev) => [
      ...prev,
      { ...product, id: Date.now(), timeLeft: 86400 },
    ]);
  };

  const totalSaved = savedItems.reduce((sum, i) => sum + i.price, 0);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#0f0f1a",
              borderTopColor: "rgba(255,255,255,0.04)",
              height: 82,
              paddingBottom: 16,
              paddingTop: 10,
            },
            tabBarActiveTintColor: "#6366f1",
            tabBarInactiveTintColor: "#444",
            tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
            tabBarIcon: ({ color, size }) => {
              const icons = {
                Hem: "home",
                Pågående: "time-outline",
                "Hur fungerar?": "help-circle-outline",
              };
              return <Ionicons name={icons[route.name]} size={22} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Hem">
            {() => <HomeScreen totalSaved={totalSaved} items={savedItems} />}
          </Tab.Screen>
          <Tab.Screen name="Pågående">
            {({ navigation }) => (
              <ActiveScreen
                activeItems={activeItems}
                onAddComplete={handleAddToActive}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="Hur fungerar?" component={HowToScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}