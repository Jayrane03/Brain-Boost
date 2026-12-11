import { useState } from "react";
import { FiChevronDown, FiX } from "react-icons/fi";

export const TabsList = ({ children, className = "" }) => (
  <div className={`sc-tabs-list ${className}`}>{children}</div>
);

export const TabsTrigger = ({ active, onClick, children }) => (
  <button
    type="button"
    data-active={active ? "true" : "false"}
    className="sc-tab-trigger"
    onClick={onClick}
  >
    {children}
  </button>
);

export const Dialog = ({ open, onClose, title, children, maxWidth = 540 }) => {
  if (!open) return null;
  return (
    <div className="sc-overlay" onClick={onClose}>
      <div
        className="sc-dialog"
        style={{ width: `min(${maxWidth}px, 100%)` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "var(--primary)" }}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            style={{ background: "transparent", border: "none", color: "var(--muted-fg)", cursor: "pointer", fontSize: 18 }}
          >
            <FiX />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const Sheet = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="sc-sheet-backdrop" onClick={onClose}>
      <div className="sc-sheet" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export const AccordionItem = ({ title, badge, meta, defaultOpen = false, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ border: "1px solid var(--border-subtle)", borderRadius: 10, background: "var(--bg-elevated)", marginBottom: 10, overflow: "hidden" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          padding: "14px 16px",
          background: "transparent",
          border: "none",
          color: "var(--card-fg)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {badge}
          <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>{title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted-fg)", fontSize: "0.78rem" }}>
          {meta && <span>{meta}</span>}
          <FiChevronDown style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
        </div>
      </button>
      {open && <div style={{ padding: "0 16px 16px", borderTop: "1px solid var(--border-subtle)" }}>{children}</div>}
    </div>
  );
};
