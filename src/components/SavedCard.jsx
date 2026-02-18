import { View, Text, Image, StyleSheet } from "react-native";
import { formatPrice } from "../utils/format";

export default function SavedCard({ item }) {
  const initials = (item.brand || item.title || "?").slice(0, 2).toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.image} />
        ) : (
          <Text style={styles.initials}>{initials}</Text>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16162a",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    flex: 1,
  },
  imageContainer: {
    height: 96,
    backgroundColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  initials: {
    color: "#2a2a40",
    fontSize: 24,
    fontWeight: "800",
  },
  info: {
    padding: 12,
  },
  brand: {
    color: "#555",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  title: {
    color: "#dde",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    lineHeight: 18,
  },
  price: {
    color: "#6366f1",
    fontSize: 14,
    fontWeight: "800",
  },
});