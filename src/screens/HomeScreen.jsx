import { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SavedCard from "../components/SavedCard";
import { formatPrice } from "../utils/format";
import { useSettings } from "../context/SettingsContext";

export default function HomeScreen({ totalSaved, items }) {
  const [showCards, setShowCards] = useState(true);
  const insets = useSafeAreaInsets();
  const { theme, t } = useSettings();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background, paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.logo, { color: theme.text }]}>Zaverr</Text>
        <TouchableOpacity
          onPress={() => setShowCards(!showCards)}
          style={[styles.toggleBtn, { backgroundColor: theme.accentMuted, borderColor: theme.border },
            showCards && { borderColor: theme.accent }]}
        >
          <Text style={[styles.toggleText, { color: showCards ? theme.accentLight : theme.textMuted }]}>
            {showCards ? t.hideItems : t.showItems}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.savingsCard, { backgroundColor: theme.cardAccent, borderColor: theme.borderAccent },
        !showCards && styles.savingsCardLarge]}>
        <Text style={[styles.savingsLabel, { color: theme.accentLight }, !showCards && styles.savingsLabelLarge]}>
          {t.saved}
        </Text>
        <Text style={[styles.savingsAmount, { color: theme.text }, !showCards && styles.savingsAmountLarge]}>
          {formatPrice(totalSaved)}
        </Text>
        <Text style={[styles.savingsSubtitle, { color: theme.accentLight }, !showCards && styles.savingsSubtitleLarge]}>
          {t.sofar}
        </Text>
      </View>

      {showCards && (
        <View>
          <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>{t.savedPurchases.toUpperCase()}</Text>
          <View style={styles.grid}>
            {items.map((item) => (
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
  container: { flex: 1 },
  content: { padding: 24, paddingBottom: 32 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  logo: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  toggleBtn: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  toggleText: { fontSize: 12, fontWeight: "600" },
  savingsCard: { borderRadius: 22, padding: 22, marginBottom: 24, borderWidth: 1 },
  savingsCardLarge: { padding: 40, borderRadius: 28, alignItems: "center", elevation: 12 },
  savingsLabel: { fontSize: 13, fontWeight: "500", marginBottom: 6 },
  savingsLabelLarge: { fontSize: 17, marginBottom: 10 },
  savingsAmount: { fontSize: 38, fontWeight: "800", letterSpacing: -1, marginBottom: 4 },
  savingsAmountLarge: { fontSize: 56, letterSpacing: -2, marginBottom: 8 },
  savingsSubtitle: { fontSize: 13 },
  savingsSubtitleLarge: { fontSize: 17 },
  sectionLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2, marginBottom: 14 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  gridItem: { width: "48%" },
});