import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";

export default function HowToScreen() {
  const insets = useSafeAreaInsets();
  const { theme, t } = useSettings();

  const steps = [
    { e: "➕", t: t.step1title, d: t.step1desc },
    { e: "✏️", t: t.step2title, d: t.step2desc },
    { e: "⏳", t: t.step3title, d: t.step3desc },
    { e: "💰", t: t.step4title, d: t.step4desc },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
    >
      <Text style={[styles.heading, { color: theme.text }]}>{t.howItWorks}</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>{t.howSubtitle}</Text>

      {steps.map((step, i) => (
        <View key={i} style={[styles.stepCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={[styles.stepIcon, { backgroundColor: theme.accentMuted }]}>
            <Text style={styles.stepEmoji}>{step.e}</Text>
          </View>
          <View style={styles.stepText}>
            <Text style={[styles.stepTitle, { color: theme.text }]}>{step.t}</Text>
            <Text style={[styles.stepDesc, { color: theme.textMuted }]}>{step.d}</Text>
          </View>
        </View>
      ))}

      <View style={[styles.factCard, { backgroundColor: theme.cardAccent, borderColor: theme.borderAccent }]}>
        <Text style={[styles.factHeading, { color: theme.accentLight }]}>{t.didYouKnow}</Text>
        <Text style={[styles.factText, { color: theme.accent }]}>{t.factText}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingBottom: 48 },
  heading: { fontSize: 22, fontWeight: "800", marginBottom: 6 },
  subtitle: { fontSize: 14, marginBottom: 24 },
  stepCard: { borderRadius: 18, padding: 18, borderWidth: 1, flexDirection: "row", gap: 14, marginBottom: 13 },
  stepIcon: { width: 44, height: 44, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  stepEmoji: { fontSize: 20 },
  stepText: { flex: 1 },
  stepTitle: { fontSize: 14, fontWeight: "700", marginBottom: 4 },
  stepDesc: { fontSize: 13, lineHeight: 19 },
  factCard: { borderRadius: 20, padding: 20, marginTop: 8, borderWidth: 1 },
  factHeading: { fontSize: 15, fontWeight: "700", marginBottom: 8 },
  factText: { fontSize: 13, lineHeight: 20 },
});