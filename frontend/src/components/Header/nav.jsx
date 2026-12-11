import { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import BASE_URL from "../../services";
import { apiFetch, parseSkills } from "../../utils/api";
import { THEME_OPTIONS, getStoredTheme, applyTheme } from "../../utils/theme";
import { Avatar, Badge, Button } from "../ui/shadcn/primitives";
import ProfileDrawer from "./ProfileDrawer";

function CustomNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeId, setThemeId] = useState(getStoredTheme);
  const navigate = useNavigate();
  const location = useLocation();

  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    bio: "",
    role: "student",
    skills: [],
    profilePhoto: "",
    courses: [],
    xp: 0,
    streak: 1,
  });

  const fetchUserProfile = useCallback(async () => {
    if (!localStorage.getItem("authToken")) return;
    try {
      const data = await apiFetch("/profile");
      setUserData({
        ...data,
        skills: parseSkills(data.skills),
        courses: Array.isArray(data.courses) ? data.courses : [],
      });
      localStorage.setItem("userInfo", JSON.stringify(data));
    } catch (err) {
      if (err.status === 401) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("userInfo");
        navigate("/");
      }
    }
  }, [navigate]);

  useEffect(() => {
    fetchUserProfile();
  }, [drawerOpen, fetchUserProfile]);

  const cycleTheme = () => {
    const idx = THEME_OPTIONS.findIndex((t) => t.id === themeId);
    const next = THEME_OPTIONS[(idx + 1) % THEME_OPTIONS.length];
    setThemeId(applyTheme(next.id));
  };

  const activeThemeLabel = THEME_OPTIONS.find((t) => t.id === themeId)?.label || "🌲 Forest";
  const avatarSrc = userData.profilePhoto ? `${BASE_URL}/${userData.profilePhoto}` : undefined;

  const navItems = [
    { to: "/home", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/home#course", label: "Courses" },
    { to: "/notes", label: "Notes Hub" },
    { to: "/leaderboard", label: "Leaderboard" },
    { to: "/room", label: "Code Room", highlight: true },
  ];
  if (userData.role === "admin") navItems.push({ to: "/admin", label: "Admin", amber: true });

  return (
    <>
      <header className="bb-nav">
        <div className="bb-nav-inner">
          <Link className="bb-brand" to="/home">
            <img src="/Images/logo.png" alt="BrainBoost Logo" />
            <span>
              Brain<span style={{ color: "var(--primary)" }}>BOOST</span>
            </span>
          </Link>

          <nav className="bb-nav-links">
            {navItems.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`bb-nav-link ${active ? "active" : ""}`}
                  style={
                    item.highlight
                      ? { color: "var(--primary)", fontWeight: 700 }
                      : item.amber
                      ? { color: "#fbbf24", fontWeight: 700 }
                      : undefined
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="bb-nav-actions">
            <Button size="xs" variant="outline" onClick={cycleTheme}>{activeThemeLabel}</Button>
            <Badge variant="green">⚡ {userData.xp || 0} XP</Badge>
            <Avatar
              size={34}
              name={`${userData.firstName} ${userData.lastName}`.trim() || "Student"}
              src={avatarSrc}
              onClick={() => setDrawerOpen(true)}
            />
            <button
              type="button"
              className="bb-hamburger"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((p) => !p)}
            >
              {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        <div className={`bb-mobile-menu ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="bb-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </header>

      <ProfileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        userData={userData}
        avatarSrc={avatarSrc}
        onNavigate={(path) => {
          setDrawerOpen(false);
          navigate(path);
        }}
        onLogout={() => {
          localStorage.removeItem("authToken");
          localStorage.removeItem("userInfo");
          navigate("/");
        }}
      />
    </>
  );
}

export default CustomNav;
