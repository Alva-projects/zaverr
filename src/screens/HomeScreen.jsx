import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SavedCard from "../components/SavedCard";
import { formatPrice } from "../utils/format";

export default function HomeScreen({ totalSaved, items }) {
  const [showCards, setShowCards] = useState(true);
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.logo}>Zave</Text>
        <TouchableOpacity
          onPress={() => setShowCards(!showCards)}
          style={[styles.toggleBtn, showCards && styles.toggleBtnActive]}
        >
          <Text style={[styles.toggleText, showCards && styles.toggleTextActive]}>
            {showCards ? "Dölj" : "Visa"} varor
          </Text>
        </TouchableOpacity>
      </View>

      {/* Savings card */}
      <View style={styles.savingsCard}>
        <Text style={styles.savingsLabel}>Du har sparat</Text>
        <Text style={styles.savingsAmount}>{formatPrice(totalSaved)}</Text>
        <Text style={styles.savingsSubtitle}>hittills. Bra jobbat! 🎉</Text>
      </View>

      {/* Items grid */}
      {showCards && (
        <View>
          <Text style={styles.sectionLabel}>Avstådda köp</Text>
          <View style={styles.grid}>
            {items.map((item, i) => (
              <View key={item.id} style={styles.gridItem}>
                <SavedCard item={item} />
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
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
    marginBottom: 16,
  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.5,
  },
  toggleBtn: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  toggleBtnActive: {
    backgroundColor: "rgba(99,102,241,0.12)",
    borderColor: "rgba(99,102,241,0.3)",
  },
  toggleText: {
    color: "#555",
    fontSize: 12,
    fontWeight: "600",
  },
  toggleTextActive: {
    color: "#a5b4fc",
  },
  savingsCard: {
    backgroundColor: "#1e1b4b",
    borderRadius: 22,
    padding: 22,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(99,102,241,0.22)",
  },
  savingsLabel: {
    color: "rgba(165,180,252,0.7)",
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 6,
  },
  savingsAmount: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 4,
  },
  savingsSubtitle: {
    color: "#a5b4fc",
    fontSize: 13,
  },
  sectionLabel: {
    color: "#444",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  gridItem: {
    width: "48%",
  },
});