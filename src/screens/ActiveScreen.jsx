import ActiveCard from "../components/ActiveCard";

export default function ActiveScreen({ activeItems, onNavigateAdd }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", paddingBottom: 90 }}>
      {/* Header */}
      <div style={{ padding: "24px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff" }}>Pågående</span>
        <button
          onClick={onNavigateAdd}
          style={{ background: "#6366f1", border: "none", borderRadius: 20, padding: "8px 16px", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}
        >
          <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> Lägg till
        </button>
      </div>

      {/* List */}
      <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 16 }}>
        {activeItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: 44, marginBottom: 14 }}>⏳</div>
            <p style={{ color: "#444", fontSize: 15, margin: "0 0 6px" }}>Inga aktiva varor</p>
            <p style={{ color: "#333", fontSize: 13 }}>Lägg till en vara du funderar på att köpa</p>
          </div>
        ) : (
          activeItems.map((item) => <ActiveCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}