import { View, Text, Image, StyleSheet } from "react-native";
import { formatPrice } from "../utils/format";
import { useSettings } from "../context/SettingsContext";

export default function SavedCard({ item }) {
  const { theme, t } = useSettings();
  const initials = (item.brand || item.title || "?").slice(0, 2).toUpperCase();

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={[styles.imageContainer, { backgroundColor: theme.background }]}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.image} />
        ) : (
          <Text style={[styles.initials, { color: theme.border }]}>{initials}</Text>
        )}
      </View>
      <View style={styles.info}>
        <Text style={[styles.brand, { color: theme.textMuted }]}>{item.brand}</Text>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>{item.title}</Text>
        <Text style={[styles.price, { color: theme.accent }]}>{formatPrice(item.price)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, overflow: "hidden", borderWidth: 1, flex: 1 },
  imageContainer: { height: 96, alignItems: "center", justifyContent: "center" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  initials: { fontSize: 24, fontWeight: "800" },
  info: { padding: 12 },
  brand: { fontSize: 10, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 },
  title: { fontSize: 13, fontWeight: "600", marginBottom: 6, lineHeight: 18 },
  price: { fontSize: 14, fontWeight: "800" },
});