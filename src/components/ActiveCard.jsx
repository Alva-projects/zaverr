import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import Svg, { Circle, Text as SvgText } from "react-native-svg";
import { formatTime, formatPrice } from "../utils/format";
import { useSettings } from "../context/SettingsContext";

export default function ActiveCard({ item, onRemove }) {
  const { theme, t } = useSettings();
  const progress = 1 - item.timeLeft / 86400;
  const r = 26;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress);
  const initials = (item.brand || item.title || "?").slice(0, 2).toUpperCase();

  const handleRemove = () => {
    Alert.alert(
      t.removeItem,
      `${t.removeConfirm} "${item.title}" ${t.removeFromActive}`,
      [
        { text: t.cancel, style: "cancel" },
        { text: t.remove, style: "destructive", onPress: () => onRemove(item.id) },
      ]
    );
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.borderAccent }]}>
      <View style={[styles.timerRow, { backgroundColor: theme.accentMuted, borderBottomColor: theme.borderAccent }]}>
        <Text style={[styles.timerText, { color: theme.accentLight }]}>
          {t.willSavePrefix + " "}<Text style={styles.timerBold}>{formatTime(item.timeLeft)}</Text>
          {" "}{t.willSave}{" "}
          <Text style={styles.timerBold}>{formatPrice(item.price)}</Text>
        </Text>
        <Svg width={60} height={60}>
          <Circle cx={30} cy={30} r={r} fill="none" stroke={theme.accentMuted} strokeWidth={4} />
          <Circle cx={30} cy={30} r={r} fill="none" stroke={theme.accent} strokeWidth={4}
            strokeDasharray={`${circ} ${circ}`} strokeDashoffset={offset}
            strokeLinecap="round" rotation="-90" origin="30, 30" />
          <SvgText x="30" y="34" textAnchor="middle" fill={theme.accentLight} fontSize="10" fontWeight="700">
            {Math.round(progress * 100)}%
          </SvgText>
        </Svg>
      </View>

      <View style={styles.productRow}>
        <View style={[styles.imageContainer, { backgroundColor: theme.background }]}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.image} />
          ) : (
            <Text style={[styles.initials, { color: theme.border }]}>{initials}</Text>
          )}
        </View>
        <View style={styles.details}>
          <Text style={[styles.brand, { color: theme.textMuted }]}>{item.brand}</Text>
          <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.price, { color: theme.accent }]}>{formatPrice(item.price)}</Text>
        </View>
        <TouchableOpacity onPress={handleRemove} style={styles.removeBtn}>
          <Text style={[styles.removeIcon, { color: theme.textSubtle }]}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, borderWidth: 1, overflow: "hidden", marginBottom: 4 },
  timerRow: { paddingHorizontal: 16, paddingVertical: 11, borderBottomWidth: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  timerText: { fontSize: 12, fontWeight: "600", flex: 1, lineHeight: 18 },
  timerBold: { fontWeight: "700" },
  productRow: { flexDirection: "row", padding: 16, alignItems: "center", gap: 14 },
  imageContainer: { width: 64, height: 64, borderRadius: 12, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  initials: { fontSize: 18, fontWeight: "800" },
  details: { flex: 1 },
  brand: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 3 },
  title: { fontSize: 15, fontWeight: "600", marginBottom: 6 },
  price: { fontSize: 18, fontWeight: "800" },
  removeBtn: { width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  removeIcon: { fontSize: 11, fontWeight: "400" },
});