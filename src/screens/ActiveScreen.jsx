import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ActiveCard from "../components/ActiveCard";
import AddScreen from "./AddScreen";
import { useSettings } from "../context/SettingsContext";

const Stack = createNativeStackNavigator();

function ActiveList({ activeItems, onRemove, navigation }) {
  const insets = useSafeAreaInsets();
  const { theme, t } = useSettings();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background, paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.heading, { color: theme.text }]}>{t.active}</Text>
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: theme.accent }]}
          onPress={() => navigation.navigate("AddScreen")}
        >
          <Text style={styles.addBtnText}>{t.addBtn}</Text>
        </TouchableOpacity>
      </View>

      {activeItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>⏳</Text>
          <Text style={[styles.emptyTitle, { color: theme.textMuted }]}>{t.noActive}</Text>
          <Text style={[styles.emptySubtitle, { color: theme.textSubtle }]}>{t.noActiveSub}</Text>
        </View>
      ) : (
        activeItems.map((item) => (
          <ActiveCard key={item.id} item={item} onRemove={onRemove} />
        ))
      )}
    </ScrollView>
  );
}

export default function ActiveScreen({ activeItems, onAddComplete, onRemove }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ActiveList">
        {({ navigation }) => (
          <ActiveList activeItems={activeItems} onRemove={onRemove} navigation={navigation} />
        )}
      </Stack.Screen>
      <Stack.Screen name="AddScreen" options={{ presentation: "modal" }}>
        {({ navigation }) => (
          <AddScreen
            onSave={(product) => { onAddComplete(product); navigation.goBack(); }}
            onBack={() => navigation.goBack()}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingBottom: 32 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  heading: { fontSize: 22, fontWeight: "800" },
  addBtn: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  addBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  empty: { alignItems: "center", paddingVertical: 60 },
  emptyIcon: { fontSize: 44, marginBottom: 14 },
  emptyTitle: { fontSize: 15, marginBottom: 6 },
  emptySubtitle: { fontSize: 13 },
});