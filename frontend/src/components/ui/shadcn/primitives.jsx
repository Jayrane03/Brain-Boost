import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

export const Card = ({ children, glow = false, className = "", style = {} }) => (
  <div className={`sc-card ${glow ? "sc-card-glow" : ""} ${className}`} style={style}>
    {children}
  </div>
);

export const CardHeader = ({ children, className = "" }) => (
  <div className={`sc-card-header ${className}`}>{children}</div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`sc-card-title ${className}`}>{children}</h3>
);

export const CardDescription = ({ children, className = "" }) => (
  <p className={`sc-card-desc ${className}`}>{children}</p>
);

export const CardContent = ({ children, className = "", style = {} }) => (
  <div className={`sc-card-content ${className}`} style={style}>{children}</div>
);

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  ...props
}) => {
  const sizeClass = size === "sm" ? "sc-btn-sm" : size === "xs" ? "sc-btn-xs" : "";
  return (
    <button
      className={`sc-btn sc-btn-${variant} ${sizeClass} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export const Badge = ({ children, variant = "green", className = "" }) => (
  <span className={`sc-badge sc-badge-${variant} ${className}`}>{children}</span>
);

export const Label = ({ children, htmlFor, className = "" }) => (
  <label htmlFor={htmlFor} className={`sc-label ${className}`}>{children}</label>
);

export const Input = ({ className = "", ...props }) => (
  <input className={`sc-input ${className}`} {...props} />
);

export const Textarea = ({ className = "", ...props }) => (
  <textarea className={`sc-textarea ${className}`} {...props} />
);

export const Select = ({ children, className = "", ...props }) => (
  <select className={`sc-select ${className}`} {...props}>{children}</select>
);

export const Progress = ({ value = 0 }) => (
  <div className="sc-progress">
    <div className="sc-progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);

export const Switch = ({ checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    data-checked={checked ? "true" : "false"}
    className="sc-switch"
    onClick={() => onChange(!checked)}
  >
    <span className="sc-switch-thumb" />
  </button>
);

export const Avatar = ({ name = "U", src, size = 36, onClick }) => {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("") || "U";

  return (
    <div
      className="sc-avatar"
      onClick={onClick}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.36)),
        cursor: onClick ? "pointer" : "default",
      }}
    >
      {src ? <img src={src} alt={name} /> : initials}
    </div>
  );
};

export const Alert = ({ status = "error", children, onClose }) => (
  <div className={`sc-alert sc-alert-${status}`} style={{ marginBottom: 14 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {status === "error" ? <FiAlertCircle /> : <FiCheckCircle />}
      <span>{children}</span>
    </div>
    {onClose && (
      <button type="button" onClick={onClose} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
        ✕
      </button>
    )}
  </div>
);

export const Spinner = () => (
  <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
    <div className="sc-spinner" />
  </div>
);
