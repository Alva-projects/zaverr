import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useSettings } from "../context/SettingsContext";

export default function FormField({ label, value, onChange, placeholder, keyboardType = "default" }) {
  const [focused, setFocused] = useState(false);
  const { theme } = useSettings();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: theme.textMuted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={theme.placeholder}
        keyboardType={keyboardType}
        autoCapitalize="none"
        autoCorrect={false}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, { backgroundColor: theme.input, borderColor: focused ? theme.accent : theme.inputBorder, color: theme.text }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 13 },
  label: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 11, fontSize: 14 },
});