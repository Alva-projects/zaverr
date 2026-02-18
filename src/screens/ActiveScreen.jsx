import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActiveCard from "../components/ActiveCard";
import AddScreen from "./AddScreen";

const Stack = createNativeStackNavigator();

function ActiveList({ activeItems, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.heading}>Pågående</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate("AddScreen")}
        >
          <Text style={styles.addBtnText}>+ Lägg till</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      {activeItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>⏳</Text>
          <Text style={styles.emptyTitle}>Inga aktiva varor</Text>
          <Text style={styles.emptySubtitle}>Lägg till en vara du funderar på att köpa</Text>
        </View>
      ) : (
        activeItems.map((item) => <ActiveCard key={item.id} item={item} />)
      )}
    </ScrollView>
  );
}

export default function ActiveScreen({ activeItems, onAddComplete }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ActiveList">
        {({ navigation }) => (
          <ActiveList activeItems={activeItems} navigation={navigation} />
        )}
      </Stack.Screen>
      <Stack.Screen
        name="AddScreen"
        options={{ presentation: "modal" }}
      >
        {({ navigation }) => (
          <AddScreen
            onSave={(product) => {
              onAddComplete(product);
              navigation.goBack();
            }}
            onBack={() => navigation.goBack()}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1a",
  },
  content: {
    padding: 24,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  heading: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  addBtn: {
    backgroundColor: "#6366f1",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  empty: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 14,
  },
  emptyTitle: {
    color: "#444",
    fontSize: 15,
    marginBottom: 6,
  },
  emptySubtitle: {
    color: "#333",
    fontSize: 13,
  },
});