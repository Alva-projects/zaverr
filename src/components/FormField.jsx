import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function FormField({ label, value, onChange, placeholder, keyboardType = "default" }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#333"
        keyboardType={keyboardType}
        autoCapitalize="none"
        autoCorrect={false}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, focused && styles.inputFocused]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 13,
  },
  label: {
    color: "#555",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#16162a",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: "#e0e0ff",
    fontSize: 14,
  },
  inputFocused: {
    borderColor: "rgba(99,102,241,0.45)",
  },
});