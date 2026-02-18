import { View, Text, Image, StyleSheet } from "react-native";
import Svg, { Circle, Text as SvgText } from "react-native-svg";
import { formatTime, formatPrice } from "../utils/format";

export default function ActiveCard({ item }) {
  const progress = 1 - item.timeLeft / 86400;
  const r = 26;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress);
  const initials = (item.brand || item.title || "?").slice(0, 2).toUpperCase();

  return (
    <View style={styles.card}>
      {/* Timer header */}
      <View style={styles.timerRow}>
        <Text style={styles.timerText}>
          Om{" "}
          <Text style={styles.timerBold}>{formatTime(item.timeLeft)}</Text>
          {" "}har du sparat{" "}
          <Text style={styles.timerBold}>{formatPrice(item.price)}</Text>
        </Text>
        <Svg width={60} height={60}>
          <Circle cx={30} cy={30} r={r} fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth={4} />
          <Circle
            cx={30} cy={30} r={r} fill="none" stroke="#6366f1" strokeWidth={4}
            strokeDasharray={`${circ} ${circ}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            rotation="-90"
            origin="30, 30"
          />
          <SvgText x="30" y="34" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700">
            {Math.round(progress * 100)}%
          </SvgText>
        </Svg>
      </View>

      {/* Product info */}
      <View style={styles.productRow}>
        <View style={styles.imageContainer}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.image} />
          ) : (
            <Text style={styles.initials}>{initials}</Text>
          )}
        </View>
        <View style={styles.details}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16162a",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(99,102,241,0.16)",
    overflow: "hidden",
    marginBottom: 4,
  },
  timerRow: {
    backgroundColor: "rgba(99,102,241,0.07)",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(99,102,241,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  timerText: {
    color: "#a5b4fc",
    fontSize: 12,
    fontWeight: "600",
    flex: 1,
    lineHeight: 18,
  },
  timerBold: {
    color: "#c7d2fe",
    fontWeight: "700",
  },
  productRow: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    gap: 14,
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: "#1a1a2e",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  initials: {
    color: "#2a2a40",
    fontSize: 18,
    fontWeight: "800",
  },
  details: {
    flex: 1,
  },
  brand: {
    color: "#555",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  title: {
    color: "#dde",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },
  price: {
    color: "#6366f1",
    fontSize: 18,
    fontWeight: "800",
  },
});