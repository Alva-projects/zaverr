export default function FormField({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{ color: "#555", fontSize: 11, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ width: "100%", background: "#16162a", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 13, padding: "11px 14px", color: "#e0e0ff", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", transition: "border-color 0.2s" }}
        onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.45)")}
        onBlur={(e)  => (e.target.style.borderColor = "rgba(255,255,255,0.07)")}
      />
    </div>
  );
}