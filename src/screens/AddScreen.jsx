import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  Image, ActivityIndicator, StyleSheet, KeyboardAvoidingView, Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fetchProductFromUrl } from "../api/fetchProduct";
import FormField from "../components/FormField";

const S = { IDLE: "idle", LOADING: "loading", SUCCESS: "success", FALLBACK: "fallback" };

export default function AddScreen({ onSave, onBack }) {
  const insets = useSafeAreaInsets();
  const [url, setUrl]               = useState("");
  const [state, setState]           = useState(S.IDLE);
  const [notice, setNotice]         = useState("");
  const [product, setProduct]       = useState({ title: "", brand: "", price: "", image: "" });
  const [showManual, setShowManual] = useState(false);

  const handleFetch = async () => {
    if (!url.trim()) return;
    setState(S.LOADING);
    setNotice("");
    try {
      const result = await fetchProductFromUrl(url.trim());
      if (result.success) {
        setProduct({
          title: result.title || "",
          brand: result.brand || "",
          price: result.price ? String(result.price) : "",
          image: result.image || "",
        });
        setState(S.SUCCESS);
        setShowManual(true);
      } else {
        setNotice(result.reason || "Produkten kunde inte identifieras.");
        setProduct({ title: "", brand: "", price: "", image: "" });
        setState(S.FALLBACK);
        setShowManual(true);
      }
    } catch {
      setNotice("Något gick fel. Fyll i uppgifterna manuellt.");
      setProduct({ title: "", brand: "", price: "", image: "" });
      setState(S.FALLBACK);
      setShowManual(true);
    }
  };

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

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#0f0f1a" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.heading}>Lägg till vara</Text>
        </View>

        {/* URL input */}
        <Text style={styles.fieldLabel}>Produktlänk</Text>
        <View style={styles.urlRow}>
          <TextInput
            value={url}
            onChangeText={(v) => { setUrl(v); if (state !== S.IDLE) { setState(S.IDLE); setShowManual(false); } }}
            placeholder="https://www.shop.se/produkt..."
            placeholderTextColor="#333"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            style={styles.urlInput}
          />
          <TouchableOpacity
            onPress={handleFetch}
            disabled={!url.trim() || state === S.LOADING}
            style={[styles.fetchBtn, (!url.trim() || state === S.LOADING) && styles.fetchBtnDisabled]}
          >
            <Text style={styles.fetchBtnText}>{state === S.LOADING ? "..." : "Hämta"}</Text>
          </TouchableOpacity>
        </View>

        {/* Loading */}
        {state === S.LOADING && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#6366f1" size="large" />
            <Text style={styles.loadingText}>Analyserar länken via AI...</Text>
          </View>
        )}

        {/* Success banner */}
        {state === S.SUCCESS && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>✅  Produktinfo hämtad! Kontrollera uppgifterna nedan.</Text>
          </View>
        )}

        {/* Fallback banner */}
        {state === S.FALLBACK && (
          <View style={styles.fallbackBanner}>
            <Text style={styles.fallbackTitle}>⚠️  Automatisk hämtning misslyckades</Text>
            <Text style={styles.fallbackText}>{notice} Fyll i uppgifterna nedan.</Text>
          </View>
        )}

        {/* Manual form */}
        {showManual && (
          <View>
            {!!product.image && (
              <View style={styles.imagePreview}>
                <Image source={{ uri: product.image }} style={styles.previewImage} />
              </View>
            )}
            <FormField label="Produktnamn *"         value={product.title} onChange={(v) => setProduct((p) => ({ ...p, title: v }))} placeholder="t.ex. Ultraboost 22" />
            <FormField label="Märke / Butik"          value={product.brand} onChange={(v) => setProduct((p) => ({ ...p, brand: v }))} placeholder="t.ex. Adidas" />
            <FormField label="Pris (SEK) *"           value={product.price} onChange={(v) => setProduct((p) => ({ ...p, price: v }))} placeholder="t.ex. 1799" keyboardType="numeric" />
            <FormField label="Bildens URL (valfritt)"  value={product.image} onChange={(v) => setProduct((p) => ({ ...p, image: v }))} placeholder="https://..." />
          </View>
        )}

        {/* Idle hint */}
        {state === S.IDLE && (
          <View style={styles.idleHint}>
            <Text style={styles.idleText}>Klistra in en produktlänk och tryck Hämta, eller{" "}
              <Text style={styles.manualLink} onPress={() => { setState(S.FALLBACK); setShowManual(true); }}>
                fyll i manuellt
              </Text>.
            </Text>
          </View>
        )}

        {/* ZAVE button */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={!canSave}
          style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
        >
          <Text style={[styles.saveBtnText, !canSave && styles.saveBtnTextDisabled]}>ZAVE</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 26,
  },
  backBtn: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    color: "#fff",
    fontSize: 22,
    lineHeight: 26,
  },
  heading: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  fieldLabel: {
    color: "#555",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  urlRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },
  urlInput: {
    flex: 1,
    backgroundColor: "#16162a",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#e0e0ff",
    fontSize: 14,
  },
  fetchBtn: {
    backgroundColor: "#6366f1",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: "center",
  },
  fetchBtnDisabled: {
    opacity: 0.4,
  },
  fetchBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  loadingBox: {
    alignItems: "center",
    paddingVertical: 28,
    gap: 12,
  },
  loadingText: {
    color: "#555",
    fontSize: 13,
  },
  successBanner: {
    backgroundColor: "rgba(74,222,128,0.07)",
    borderWidth: 1,
    borderColor: "rgba(74,222,128,0.18)",
    borderRadius: 13,
    padding: 12,
    marginBottom: 16,
  },
  successText: {
    color: "#4ade80",
    fontSize: 13,
    fontWeight: "600",
  },
  fallbackBanner: {
    backgroundColor: "rgba(251,191,36,0.07)",
    borderWidth: 1,
    borderColor: "rgba(251,191,36,0.18)",
    borderRadius: 13,
    padding: 12,
    marginBottom: 16,
  },
  fallbackTitle: {
    color: "#fbbf24",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 2,
  },
  fallbackText: {
    color: "#7a6020",
    fontSize: 12,
  },
  imagePreview: {
    height: 150,
    backgroundColor: "#1a1a2e",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 16,
  },
  previewImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  idleHint: {
    alignItems: "center",
    paddingVertical: 18,
  },
  idleText: {
    color: "#3a3a55",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
  manualLink: {
    color: "#6366f1",
    fontWeight: "600",
  },
  saveBtn: {
    backgroundColor: "#4f46e5",
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 24,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  saveBtnDisabled: {
    backgroundColor: "#141420",
    shadowOpacity: 0,
    elevation: 0,
  },
  saveBtnText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 3,
  },
  saveBtnTextDisabled: {
    color: "#252535",
  },
});