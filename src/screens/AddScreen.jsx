import { useState } from "react";
import { fetchProductFromUrl } from "../api/fetchProduct";
import FormField from "../components/FormField";

const S = { IDLE: "idle", LOADING: "loading", SUCCESS: "success", FALLBACK: "fallback" };

export default function AddScreen({ onSave, onBack }) {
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
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflowY: "auto", padding: "24px 24px 32px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 26 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: 12, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: 20 }}>
          ‹
        </button>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff" }}>Lägg till vara</span>
      </div>

      {/* URL input */}
      <label style={{ color: "#555", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Produktlänk</label>
      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        <input
          type="url"
          value={url}
          onChange={(e) => { setUrl(e.target.value); if (state !== S.IDLE) { setState(S.IDLE); setShowManual(false); } }}
          placeholder="https://www.shop.se/produkt..."
          style={{ flex: 1, background: "#16162a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "12px 14px", color: "#e0e0ff", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }}
        />
        <button
          onClick={handleFetch}
          disabled={!url.trim() || state === S.LOADING}
          style={{ background: "#6366f1", border: "none", borderRadius: 14, padding: "12px 16px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", opacity: (!url.trim() || state === S.LOADING) ? 0.4 : 1, transition: "opacity 0.2s" }}
        >
          {state === S.LOADING ? "..." : "Hämta"}
        </button>
      </div>

      {/* Loading */}
      {state === S.LOADING && (
        <div style={{ textAlign: "center", padding: "28px 0" }}>
          <div style={{ width: 34, height: 34, border: "3px solid rgba(99,102,241,0.12)", borderTop: "3px solid #6366f1", borderRadius: "50%", margin: "0 auto 12px", animation: "spin 0.8s linear infinite" }}/>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ color: "#555", fontSize: 13 }}>Analyserar länken via AI...</p>
        </div>
      )}

      {/* Success banner */}
      {state === S.SUCCESS && (
        <div style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.18)", borderRadius: 13, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}>
          <span>✅</span>
          <p style={{ color: "#4ade80", fontSize: 13, fontWeight: 600, margin: 0 }}>Produktinfo hämtad! Kontrollera uppgifterna nedan.</p>
        </div>
      )}

      {/* Fallback banner */}
      {state === S.FALLBACK && (
        <div style={{ background: "rgba(251,191,36,0.07)", border: "1px solid rgba(251,191,36,0.18)", borderRadius: 13, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ fontSize: 15, marginTop: 1 }}>⚠️</span>
          <div>
            <p style={{ color: "#fbbf24", fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>Automatisk hämtning misslyckades</p>
            <p style={{ color: "#7a6020", fontSize: 12, margin: 0 }}>{notice} Fyll i uppgifterna nedan.</p>
          </div>
        </div>
      )}

      {/* Manual form */}
      {showManual && (
        <div style={{ animation: "fadeUp 0.25s ease" }}>
          <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }`}</style>
          {product.image && (
            <div style={{ height: 150, background: "#1a1a2e", borderRadius: 14, overflow: "hidden", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={product.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.parentElement.style.display = "none"; }}/>
            </div>
          )}
          <FormField label="Produktnamn *"          value={product.title} onChange={(v) => setProduct((p) => ({ ...p, title: v }))} placeholder="t.ex. Ultraboost 22" />
          <FormField label="Märke / Butik"          value={product.brand} onChange={(v) => setProduct((p) => ({ ...p, brand: v }))} placeholder="t.ex. Adidas" />
          <FormField label="Pris (SEK) *"           value={product.price} onChange={(v) => setProduct((p) => ({ ...p, price: v }))} placeholder="t.ex. 1799" type="number" />
          <FormField label="Bildens URL (valfritt)"  value={product.image} onChange={(v) => setProduct((p) => ({ ...p, image: v }))} placeholder="https://..." />
        </div>
      )}

      {/* Idle hint */}
      {state === S.IDLE && (
        <div style={{ textAlign: "center", padding: "18px 0" }}>
          <p style={{ color: "#3a3a55", fontSize: 13, margin: "0 0 4px" }}>Klistra in en produktlänk och tryck Hämta,</p>
          <p style={{ color: "#3a3a55", fontSize: 13, margin: 0 }}>
            eller{" "}
            <button onClick={() => { setState(S.FALLBACK); setShowManual(true); }} style={{ background: "none", border: "none", color: "#6366f1", fontSize: 13, fontWeight: 600, cursor: "pointer", padding: 0 }}>
              fyll i manuellt
            </button>.
          </p>
        </div>
      )}

      <div style={{ flex: 1, minHeight: 16 }}/>

      {/* ZAVE button */}
      <button
        onClick={handleSave}
        disabled={!canSave}
        style={{
          width: "100%",
          background: canSave ? "linear-gradient(135deg, #4f46e5, #7c3aed)" : "#141420",
          border: "none", borderRadius: 20, padding: "18px",
          fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800,
          color: canSave ? "#fff" : "#252535",
          letterSpacing: 3, cursor: canSave ? "pointer" : "default",
          boxShadow: canSave ? "0 8px 28px rgba(99,102,241,0.4)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        ZAVE
      </button>
    </div>
  );
}