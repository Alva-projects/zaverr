import { useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView,
  Image, StyleSheet, KeyboardAvoidingView, Platform, Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import FormField from "../components/FormField";
import { useSettings } from "../context/SettingsContext";

export default function AddScreen({ onSave, onBack }) {
  const insets = useSafeAreaInsets();
  const { theme, t } = useSettings();
  const [product, setProduct] = useState({ title: "", brand: "", price: "", image: "" });

  const canSave = product.title.trim() && product.price && Number(product.price) > 0;

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      title: product.title.trim(),
      brand: product.brand.trim() || "Okänt märke",
      price: Number(product.price),
      image: product.image || null,
    });
  };

  const pickImage = async () => {
    Alert.alert(t.chooseImage, "", [
      {
        text: t.takePhoto,
        onPress: async () => {
          const permission = await ImagePicker.requestCameraPermissionsAsync();
          if (!permission.granted) { Alert.alert(t.permissionRequired, t.cameraPermission); return; }
          const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.7 });
          if (!result.canceled) setProduct((p) => ({ ...p, image: result.assets[0].uri }));
        },
      },
      {
        text: t.chooseFromGallery,
        onPress: async () => {
          const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!permission.granted) { Alert.alert(t.permissionRequired, t.galleryPermission); return; }
          const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.7 });
          if (!result.canceled) setProduct((p) => ({ ...p, image: result.assets[0].uri }));
        },
      },
      { text: t.cancel, style: "cancel" },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior={Platform.OS === "ios" ? "padding" : "padding"}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onBack} style={[styles.backBtn, { backgroundColor: theme.accentMuted }]}>
            <Text style={[styles.backIcon, { color: theme.text }]}>‹</Text>
          </TouchableOpacity>
          <Text style={[styles.heading, { color: theme.text }]}>{t.addItem}</Text>
        </View>

        <Text style={[styles.hint, { color: theme.textMuted }]}>{t.fillIn}</Text>

        <TouchableOpacity onPress={pickImage} style={[styles.imagePicker, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {product.image ? (
            <Image source={{ uri: product.image }} style={styles.imagePreview} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderIcon}>📷</Text>
              <Text style={[styles.imagePlaceholderText, { color: theme.accent }]}>{t.addImage}</Text>
              <Text style={[styles.imagePlaceholderSub, { color: theme.textMuted }]}>{t.photoOrGallery}</Text>
            </View>
          )}
        </TouchableOpacity>

        {product.image && (
          <TouchableOpacity onPress={() => setProduct((p) => ({ ...p, image: "" }))} style={styles.removeImageBtn}>
            <Text style={styles.removeImageText}>{t.removeImage}</Text>
          </TouchableOpacity>
        )}

        <FormField label={t.productName} value={product.title} onChange={(v) => setProduct((p) => ({ ...p, title: v }))} placeholder="t.ex. Tangentbord" />
        <FormField label={t.brandStore} value={product.brand} onChange={(v) => setProduct((p) => ({ ...p, brand: v }))} placeholder="t.ex. Elgiganen" />
        <FormField label={t.price} value={product.price} onChange={(v) => setProduct((p) => ({ ...p, price: v }))} placeholder="t.ex. 1799" keyboardType="numeric" />

        <View style={{ minHeight: 32 }} />

        <TouchableOpacity
          onPress={handleSave}
          disabled={!canSave}
          style={[styles.saveBtn, { backgroundColor: canSave ? theme.accent : theme.card }]}
        >
          <Text style={[styles.saveBtnText, { color: canSave ? "#fff" : theme.textSubtle }]}>
            {t.zaveBtn}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, paddingBottom: 48, flexGrow: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 20 },
  backBtn: { borderRadius: 12, width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  backIcon: { fontSize: 22, lineHeight: 26 },
  heading: { fontSize: 22, fontWeight: "800" },
  hint: { fontSize: 14, marginBottom: 20, lineHeight: 20 },
  imagePicker: { height: 160, borderRadius: 16, borderWidth: 1, borderStyle: "dashed", overflow: "hidden", marginBottom: 10, },
  imagePreview: { width: "100%", height: "100%", resizeMode: "cover" },
  imagePlaceholder: { flex: 1, alignItems: "center", justifyContent: "center", gap: 6 },
  imagePlaceholderIcon: { fontSize: 32 },
  imagePlaceholderText: { fontSize: 14, fontWeight: "700" },
  imagePlaceholderSub: { fontSize: 12 },
  removeImageBtn: { alignSelf: "center", marginBottom: 16 },
  removeImageText: { color: "#ef4444", fontSize: 13, fontWeight: "600" },
  saveBtn: { borderRadius: 20, paddingVertical: 18, alignItems: "center", marginTop: 8, elevation: 8 },
  saveBtnText: { fontSize: 20, fontWeight: "800", letterSpacing: 3 },
});