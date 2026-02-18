import { formatTime, formatPrice } from "../utils/format";

export default function ActiveCard({ item }) {
  const progress = 1 - item.timeLeft / 86400;
  const r = 26;
  const circ = 2 * Math.PI * r;
  const initials = (item.brand || item.title || "?").slice(0, 2).toUpperCase();

  return (
    <div style={{ background: "#16162a", borderRadius: 20, border: "1px solid rgba(99,102,241,0.16)", overflow: "hidden" }}>
      {/* Timer header */}
      <div style={{ background: "rgba(99,102,241,0.07)", padding: "11px 16px", borderBottom: "1px solid rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <p style={{ color: "#a5b4fc", fontSize: 12, fontWeight: 600, margin: 0, lineHeight: 1.4 }}>
          Om <strong style={{ color: "#c7d2fe" }}>{formatTime(item.timeLeft)}</strong> har du sparat{" "}
          <strong style={{ color: "#c7d2fe" }}>{formatPrice(item.price)}</strong>
        </p>
        <svg width="60" height="60" viewBox="0 0 60 60" style={{ flexShrink: 0 }}>
          <circle cx="30" cy="30" r={r} fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="4"/>
          <circle
            cx="30" cy="30" r={r} fill="none" stroke="#6366f1" strokeWidth="4"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - progress)}
            strokeLinecap="round"
            transform="rotate(-90 30 30)"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
          <text x="30" y="34" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700">
            {Math.round(progress * 100)}%
          </text>
        </svg>
      </div>

      {/* Product info */}
      <div style={{ display: "flex", gap: 14, padding: 16, alignItems: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: 12, background: "#1a1a2e", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {item.image
            ? <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.display = "none"; }} />
            : <span style={{ color: "#2a2a40", fontSize: 18, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>{initials}</span>
          }
        </div>
        <div>
          <p style={{ color: "#555", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 3px" }}>{item.brand}</p>
          <p style={{ color: "#dde", fontSize: 15, fontWeight: 600, margin: "0 0 6px" }}>{item.title}</p>
          <p style={{ color: "#6366f1", fontSize: 18, fontWeight: 800, margin: 0, fontFamily: "'Syne', sans-serif" }}>{formatPrice(item.price)}</p>
        </div>
      </div>
    </div>
  );
}