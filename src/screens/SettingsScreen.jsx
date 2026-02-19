import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSettings, themes } from "../context/SettingsContext";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { theme, themeId, setThemeId, t } = useSettings();

  const themeOptions = [
    { id: "dark", emoji: "🌙" },
    { id: "light", emoji: "☀️" },
    { id: "nature", emoji: "🌿" },
    { id: "beige", emoji: "🤎" },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background, paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.heading, { color: theme.text }]}>{t.settingsTitle}</Text>

      <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>{t.theme.toUpperCase()}</Text>
        <View style={styles.themeRow}>
          {themeOptions.map((opt) => {
            const isActive = themeId === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => setThemeId(opt.id)}
                style={[
                  styles.themeBtn,
                  { backgroundColor: theme.input, borderColor: theme.border },
                  isActive && { borderColor: theme.accent, backgroundColor: theme.accentMuted },
                ]}
              >
                <Text style={styles.themeEmoji}>{opt.emoji}</Text>
                <Text style={[styles.themeLabel, { color: isActive ? theme.accent : theme.textMuted }]}>
                  {themes[opt.id].label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingBottom: 48 },
  heading: { fontSize: 22, fontWeight: "800", marginBottom: 24 },
  section: { borderRadius: 18, padding: 18, borderWidth: 1, marginBottom: 16 },
  sectionLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 1, marginBottom: 14 },
  themeRow: { flexDirection: "row", gap: 10 },
  themeBtn: { flex: 1, borderRadius: 14, borderWidth: 1, paddingVertical: 14, alignItems: "center", gap: 6 },
  themeEmoji: { fontSize: 22 },
  themeLabel: { fontSize: 12, fontWeight: "600" },
});