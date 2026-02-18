import { formatPrice } from "../utils/format";
import SavedCard from "../components/SavedCard";

export default function HomeScreen({ totalSaved, items, showCards, setShowCards }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", paddingBottom: 90 }}>
      <div style={{ padding: "24px 24px 0" }}>
        {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, color: "#fff" }}>Zave</span>
          <button
            onClick={() => setShowCards(!showCards)}
            style={{ background: showCards ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.04)", border: `1px solid ${showCards ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.07)"}`, borderRadius: 20, padding: "6px 14px", color: showCards ? "#a5b4fc" : "#555", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
          >
            {showCards ? "Dölj" : "Visa"} varor
          </button>
        </div>

        {/* Savings card */}
        <div style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #1e1b4b 100%)", borderRadius: 22, padding: "22px 24px", marginBottom: 24, border: "1px solid rgba(99,102,241,0.22)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, background: "radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%)", borderRadius: "50%" }}/>
          <p style={{ color: "rgba(165,180,252,0.7)", fontSize: 13, fontWeight: 500, margin: "0 0 6px" }}>Du har sparat</p>
          <p style={{ color: "#fff", fontSize: 38, fontWeight: 800, fontFamily: "'Syne', sans-serif", margin: "0 0 4px", letterSpacing: -1 }}>
            {formatPrice(totalSaved)}
          </p>
          <p style={{ color: "#a5b4fc", fontSize: 13, margin: 0 }}>hittills. Bra jobbat! 🎉</p>
        </div>
      </div>

      {/* Items grid */}
      {showCards && (
        <div style={{ padding: "0 24px" }}>
          <p style={{ color: "#444", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", margin: "0 0 14px" }}>Avstådda köp</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {items.map((item) => <SavedCard key={item.id} item={item} />)}
          </div>
        </div>
      )}
    </div>
  );
}