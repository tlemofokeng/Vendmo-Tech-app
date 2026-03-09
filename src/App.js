import { useState, useEffect, useRef } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const theme = {
  blue: "#2563EB",
  blueLight: "#3B82F6",
  bluePale: "#DBEAFE",
  blueDark: "#1D4ED8",
  bg: "#F8FAFF",
  white: "#FFFFFF",
  green: "#10B981",
  greenPale: "#D1FAE5",
  text: "#0F172A",
  textMuted: "#64748B",
  border: "#E2E8F0",
  gold: "#F59E0B",
  purple: "#7C3AED",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const mockUser = {
  name: "Tshepiso Mofokeng",
  email: "Tshepiso@ukzn.ac.za",
  points: 2340,
  streak: 7,
  isPro: false,
  referralCode: "TSHEPISO8K2",
  totalReferrals: 3,
};

const mockTransactions = [
  {
    id: 1,
    product: "Lay's Original",
    machine: "Engineering Block A",
    points: 100,
    amount: 10.0,
    date: "Today, 10:22",
  },
  {
    id: 2,
    product: "sprite 500ml",
    machine: "Library Ground Floor",
    points: 160,
    amount: 16.0,
    date: "Today, 08:15",
  },
  {
    id: 3,
    product: "Simba Cheese",
    machine: "Residence Block C",
    points: 90,
    amount: 9.0,
    date: "Yesterday, 16:40",
  },
  {
    id: 4,
    product: "Coke 500ml",
    machine: "Sports Centre",
    points: 45,
    amount: 4.5,
    date: "Yesterday, 13:10",
  },
  {
    id: 5,
    product: "Nik Naks",
    machine: "Engineering Block A",
    points: 100,
    amount: 10.0,
    date: "Mon, 11:30",
  },
];

const mockRewards = [
  {
    id: 1,
    name: "Free Snack",
    desc: "Any item under R5",
    cost: 500,
    type: "free_snack",
    isPro: false,
    emoji: "🍿",
  },
  {
    id: 2,
    name: "10% Discount",
    desc: "One purchase discount",
    cost: 300,
    type: "voucher",
    isPro: false,
    emoji: "🏷️",
  },
  {
    id: 3,
    name: "Double Points",
    desc: "Next purchase 2x points",
    cost: 750,
    type: "multiplier",
    isPro: false,
    emoji: "⚡",
  },
  {
    id: 4,
    name: "Pro Exclusive Pack",
    desc: "500 bonus + free item",
    cost: 1200,
    type: "voucher",
    isPro: true,
    emoji: "👑",
  },
  {
    id: 5,
    name: "R20 Voucher",
    desc: "Spend anywhere on campus",
    cost: 1800,
    type: "voucher",
    isPro: false,
    emoji: "💳",
  },
];

const STREAK_MILESTONES = [
  { day: 3, label: "50 pts", reward: 50, emoji: "🔥" },
  { day: 7, label: "150 pts", reward: 150, emoji: "⭐" },
  { day: 10, label: "Spin!", reward: 0, emoji: "🎡" },
];

const SPIN_SEGMENTS = [
  { label: "50 pts", color: "#3B82F6", points: 50 },
  { label: "Free Snack", color: "#10B981", points: 0 },
  { label: "200 pts", color: "#F59E0B", points: 200 },
  { label: "10% Off", color: "#8B5CF6", points: 0 },
  { label: "100 pts", color: "#EF4444", points: 100 },
  { label: "2x Points", color: "#EC4899", points: 0 },
  { label: "25 pts", color: "#06B6D4", points: 25 },
  { label: "500 pts!", color: "#F97316", points: 500 },
];

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 22, color = theme.text }) => {
  const icons = {
    home: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    gift: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <path d="M12 22V7m0 0H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zm0 0h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
      </svg>
    ),
    flame: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 01-7 7 7 7 0 01-7-7c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />
      </svg>
    ),
    zap: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    users: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" />
      </svg>
    ),
    user: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    star: (
      <svg
        width={size}
        height={size}
        fill={color}
        stroke={color}
        strokeWidth="1"
        viewBox="0 0 24 24"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    crown: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M2 20h20M4 20l2-8 6 4 4-10 4 10 6-4 2 8" />
      </svg>
    ),
    copy: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
    ),
    check: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    chevronRight: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    ),
    lock: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    settings: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
    logout: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m7 14l5-5-5-5m5 5H9" />
      </svg>
    ),
    shield: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    trendingUp: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    bell: (
      <svg
        width={size}
        height={size}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9m-4.27 13a2 2 0 01-3.46 0" />
      </svg>
    ),
  };
  return icons[name] || null;
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const Badge = ({ children, color = theme.blue, bg = theme.bluePale }) => (
  <span
    style={{
      background: bg,
      color,
      borderRadius: 999,
      padding: "2px 10px",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.5,
    }}
  >
    {children}
  </span>
);

const Button = ({
  children,
  onClick,
  variant = "primary",
  style = {},
  small = false,
  disabled = false,
}) => {
  const base = {
    border: "none",
    borderRadius: 12,
    fontFamily: "inherit",
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s",
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    opacity: disabled ? 0.5 : 1,
    padding: small ? "8px 16px" : "13px 22px",
    fontSize: small ? 13 : 15,
  };
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${theme.blue}, ${theme.blueDark})`,
      color: "#fff",
      boxShadow: "0 4px 14px rgba(37,99,235,0.35)",
    },
    secondary: {
      background: theme.bluePale,
      color: theme.blue,
      boxShadow: "none",
    },
    ghost: {
      background: "transparent",
      color: theme.textMuted,
      boxShadow: "none",
    },
    gold: {
      background: `linear-gradient(135deg, #F59E0B, #D97706)`,
      color: "#fff",
      boxShadow: "0 4px 14px rgba(245,158,11,0.35)",
    },
    danger: { background: "#FEE2E2", color: "#DC2626", boxShadow: "none" },
  };
  return (
    <button
      onClick={!disabled ? onClick : undefined}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
};

const Card = ({ children, style = {}, glow = false }) => (
  <div
    style={{
      background: theme.white,
      borderRadius: 20,
      padding: "20px 22px",
      boxShadow: glow
        ? `0 4px 24px rgba(37,99,235,0.12), 0 0 0 1px ${theme.bluePale}`
        : "0 2px 12px rgba(15,23,42,0.06)",
      ...style,
    }}
  >
    {children}
  </div>
);

const PointsChip = ({ value, style = {} }) => (
  <span
    style={{
      background: `linear-gradient(135deg, ${theme.blue}, ${theme.blueDark})`,
      color: "#fff",
      borderRadius: 999,
      padding: "3px 11px",
      fontSize: 13,
      fontWeight: 800,
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      boxShadow: "0 2px 8px rgba(37,99,235,0.3)",
      ...style,
    }}
  >
    <span style={{ fontSize: 10 }}>⚡</span>
    {value.toLocaleString()} pts
  </span>
);

// ─── SPIN WHEEL ───────────────────────────────────────────────────────────────
const SpinWheelCanvas = ({ spinning, onSpinEnd, result }) => {
  const canvasRef = useRef(null);
  const angleRef = useRef(0);
  const animRef = useRef(null);
  const n = SPIN_SEGMENTS.length;
  const sliceAngle = (2 * Math.PI) / n;

  const draw = (angle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2,
      cy = canvas.height / 2,
      r = cx - 8;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    SPIN_SEGMENTS.forEach((seg, i) => {
      const start = angle + i * sliceAngle - Math.PI / 2;
      const end = start + sliceAngle;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px system-ui";
      ctx.fillText(seg.label, r - 10, 4);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.fillStyle = theme.blue;
    ctx.font = "bold 10px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("SPIN", cx, cy + 4);
  };

  useEffect(() => {
    draw(angleRef.current);
  }, []);

  useEffect(() => {
    if (!spinning) return;
    const totalRotation = (8 + Math.random() * 6) * 2 * Math.PI;
    const duration = 3500;
    const start = performance.now();
    const startAngle = angleRef.current;

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      const angle = startAngle + totalRotation * ease;
      angleRef.current = angle;
      draw(angle);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        const finalAngle =
          ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const idx =
          Math.floor(
            ((2 * Math.PI - finalAngle + Math.PI / 2) % (2 * Math.PI)) /
              sliceAngle,
          ) % n;
        onSpinEnd(SPIN_SEGMENTS[idx]);
      }
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [spinning]);

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      {/* pointer */}
      <div
        style={{
          position: "absolute",
          top: -10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderTop: `20px solid ${theme.blue}`,
          zIndex: 10,
        }}
      />
      <canvas
        ref={canvasRef}
        width={260}
        height={260}
        style={{
          borderRadius: "50%",
          boxShadow: "0 8px 32px rgba(37,99,235,0.2)",
        }}
      />
    </div>
  );
};

// ─── SCREENS ──────────────────────────────────────────────────────────────────

const HomeScreen = ({ user, onNavigate }) => {
  const [showToast, setShowToast] = useState(false);

  const triggerStreak = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const streakProgress = (user.streak / 10) * 100;
  const nextMilestone =
    STREAK_MILESTONES.find((m) => m.day > user.streak) || STREAK_MILESTONES[2];

  return (
    <div style={{ padding: "0 18px 100px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 20,
          marginBottom: 24,
        }}
      >
        <div>
          <p style={{ color: theme.textMuted, fontSize: 13, margin: 0 }}>
            Good morning 👋
          </p>
          <h2
            style={{
              margin: "2px 0 0",
              fontSize: 22,
              fontWeight: 800,
              color: theme.text,
            }}
          >
            {user.name}
          </h2>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {user.isPro && (
            <Badge color="#7C3AED" bg="#EDE9FE">
              PRO
            </Badge>
          )}
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${theme.blue}, ${theme.purple})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: 16,
            }}
          >
            {user.name[0]}
          </div>
        </div>
      </div>

      {/* Points Card */}
      <div
        style={{
          background: `linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #3B82F6 100%)`,
          borderRadius: 24,
          padding: "28px 24px",
          marginBottom: 18,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(37,99,235,0.35)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -20,
            right: 60,
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <p
          style={{
            color: "rgba(255,255,255,0.75)",
            margin: 0,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          TOTAL POINTS
        </p>
        <h1
          style={{
            color: "#fff",
            margin: "6px 0 4px",
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: -1,
          }}
        >
          {user.points.toLocaleString()}
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", margin: 0, fontSize: 13 }}>
          ≈ R{(user.points / 10).toFixed(2)} value
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button
            onClick={() => onNavigate("rewards")}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "#fff",
              borderRadius: 12,
              padding: "9px 18px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            Redeem Rewards
          </button>
          <button
            onClick={() => onNavigate("streak")}
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff",
              borderRadius: 12,
              padding: "9px 18px",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            🔥 {user.streak} day streak
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <Card
          glow
          style={{ cursor: "pointer" }}
          onClick={() => onNavigate("streak")}
        >
          <div style={{ fontSize: 26 }}>🔥</div>
          <div
            style={{
              fontWeight: 800,
              fontSize: 22,
              color: theme.text,
              marginTop: 4,
            }}
          >
            {user.streak}
          </div>
          <div style={{ color: theme.textMuted, fontSize: 12, marginTop: 2 }}>
            Day Streak
          </div>
          <div
            style={{
              height: 4,
              background: theme.border,
              borderRadius: 999,
              marginTop: 10,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, #F59E0B, #EF4444)`,
                width: `${Math.min(streakProgress, 100)}%`,
                transition: "width 0.6s ease",
              }}
            />
          </div>
          <div style={{ color: theme.textMuted, fontSize: 11, marginTop: 5 }}>
            Next: {nextMilestone.emoji} Day {nextMilestone.day}
          </div>
        </Card>

        <Card
          style={{ cursor: "pointer" }}
          onClick={() => onNavigate("referrals")}
        >
          <div style={{ fontSize: 26 }}>👥</div>
          <div
            style={{
              fontWeight: 800,
              fontSize: 22,
              color: theme.text,
              marginTop: 4,
            }}
          >
            {user.totalReferrals}
          </div>
          <div style={{ color: theme.textMuted, fontSize: 12, marginTop: 2 }}>
            Referrals
          </div>
          <div
            style={{
              height: 4,
              background: theme.border,
              borderRadius: 999,
              marginTop: 10,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${theme.blue}, ${theme.purple})`,
                width: `${(user.totalReferrals / 5) * 100}%`,
              }}
            />
          </div>
          <div style={{ color: theme.textMuted, fontSize: 11, marginTop: 5 }}>
            {5 - (user.totalReferrals % 5)} more for milestone 🎁
          </div>
        </Card>
      </div>

      {/* Upgrade Banner */}
      {!user.isPro && (
        <div
          style={{
            background: `linear-gradient(135deg, #7C3AED, #5B21B6)`,
            borderRadius: 20,
            padding: "18px 20px",
            marginBottom: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
          }}
        >
          <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>
              Upgrade to Vendmo Pro
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 12,
                marginTop: 3,
              }}
            >
              1.5x points • Exclusive rewards • R20/mo
            </div>
          </div>
          <button
            onClick={() => onNavigate("profile")}
            style={{
              background: "#fff",
              color: "#7C3AED",
              border: "none",
              borderRadius: 12,
              padding: "9px 16px",
              fontWeight: 800,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            <Icon name="crown" size={14} color="#7C3AED" /> Upgrade
          </button>
        </div>
      )}

      {/* Recent Activity */}
      <div style={{ marginBottom: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
            Recent Activity
          </h3>
          <button
            onClick={() => onNavigate("history")}
            style={{
              background: "none",
              border: "none",
              color: theme.blue,
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            See all
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {mockTransactions.slice(0, 3).map((tx) => (
            <Card key={tx.id} style={{ padding: "14px 18px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: theme.bluePale,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    🛒
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: theme.text,
                      }}
                    >
                      {tx.product}
                    </div>
                    <div style={{ color: theme.textMuted, fontSize: 12 }}>
                      {tx.machine}
                    </div>
                    <div
                      style={{
                        color: theme.textMuted,
                        fontSize: 11,
                        marginTop: 1,
                      }}
                    >
                      {tx.date}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <PointsChip value={tx.points} />
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 12,
                      marginTop: 4,
                    }}
                  >
                    R{tx.amount.toFixed(2)}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: 90,
            left: "50%",
            transform: "translateX(-50%)",
            background: theme.green,
            color: "#fff",
            borderRadius: 999,
            padding: "10px 22px",
            fontWeight: 700,
            fontSize: 14,
            boxShadow: "0 4px 16px rgba(16,185,129,0.4)",
            zIndex: 999,
            animation: "fadeInUp 0.3s ease",
          }}
        >
          🔥 Streak updated! Keep it going!
        </div>
      )}
    </div>
  );
};

// ─── REWARDS SCREEN ───────────────────────────────────────────────────────────
const RewardsScreen = ({ user, onRedeem }) => {
  const [redeemed, setRedeemed] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = mockRewards.filter((r) => {
    if (filter === "pro") return r.isPro;
    if (filter === "available") return !r.isPro && r.cost <= user.points;
    return true;
  });

  const handleRedeem = (reward) => {
    if (reward.isPro && !user.isPro) return;
    if (reward.cost > user.points) return;
    setRedeemed(reward.id);
    onRedeem(reward.cost);
    setTimeout(() => setRedeemed(null), 2000);
  };

  return (
    <div style={{ padding: "0 18px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
          Rewards Store
        </h2>
        <p style={{ color: theme.textMuted, margin: "4px 0 0", fontSize: 14 }}>
          Spend your points
        </p>
      </div>

      {/* Points Display */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.blue}, ${theme.blueLight})`,
          borderRadius: 18,
          padding: "16px 20px",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>
            Your Balance
          </div>
          <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>
            {user.points.toLocaleString()}{" "}
            <span style={{ fontSize: 14, fontWeight: 600 }}>pts</span>
          </div>
        </div>
        <div style={{ fontSize: 36 }}>⚡</div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "available", "pro"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "7px 16px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: 13,
              fontFamily: "inherit",
              background: filter === f ? theme.blue : theme.border,
              color: filter === f ? "#fff" : theme.textMuted,
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((reward) => {
          const canAfford = reward.cost <= user.points;
          const canAccess = !reward.isPro || user.isPro;
          const isRedeemed = redeemed === reward.id;

          return (
            <Card
              key={reward.id}
              style={{
                opacity: canAccess ? 1 : 0.7,
                border: reward.isPro ? `2px solid #7C3AED` : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    fontSize: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: reward.isPro ? "#EDE9FE" : theme.bluePale,
                  }}
                >
                  {reward.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 15 }}>
                      {reward.name}
                    </span>
                    {reward.isPro && (
                      <Badge color="#7C3AED" bg="#EDE9FE">
                        PRO
                      </Badge>
                    )}
                  </div>
                  <div
                    style={{
                      color: theme.textMuted,
                      fontSize: 13,
                      marginTop: 2,
                    }}
                  >
                    {reward.desc}
                  </div>
                  <PointsChip value={reward.cost} style={{ marginTop: 8 }} />
                </div>
                <div>
                  {!canAccess ? (
                    <div
                      style={{
                        color: "#7C3AED",
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 13,
                      }}
                    >
                      <Icon name="lock" size={14} color="#7C3AED" /> Pro
                    </div>
                  ) : isRedeemed ? (
                    <div
                      style={{
                        background: theme.greenPale,
                        color: theme.green,
                        borderRadius: 12,
                        padding: "8px 16px",
                        fontWeight: 700,
                        fontSize: 13,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Icon name="check" size={14} color={theme.green} /> Done!
                    </div>
                  ) : (
                    <Button
                      small
                      variant={canAfford ? "primary" : "ghost"}
                      disabled={!canAfford}
                      onClick={() => handleRedeem(reward)}
                    >
                      {canAfford ? "Redeem" : "Need pts"}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// ─── STREAK SCREEN ────────────────────────────────────────────────────────────
const StreakScreen = ({ user }) => {
  const days = Array.from({ length: 10 }, (_, i) => i + 1);
  const milestone = STREAK_MILESTONES.find((m) => m.day > user.streak);

  return (
    <div style={{ padding: "0 18px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
          Daily Streak
        </h2>
        <p style={{ color: theme.textMuted, margin: "4px 0 0", fontSize: 14 }}>
          Open the app or make a purchase daily
        </p>
      </div>

      {/* Streak hero */}
      <div
        style={{
          background: `linear-gradient(135deg, #FF6B35 0%, #F59E0B 100%)`,
          borderRadius: 24,
          padding: "32px 24px",
          marginBottom: 24,
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(245,158,11,0.35)",
        }}
      >
        <div style={{ fontSize: 64 }}>🔥</div>
        <div
          style={{
            color: "#fff",
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          {user.streak}
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 18,
            fontWeight: 600,
            marginTop: 4,
          }}
        >
          Day Streak
        </div>
        {milestone && (
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: 12,
              padding: "8px 20px",
              marginTop: 16,
              display: "inline-block",
            }}
          >
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>
              Next reward at day {milestone.day} {milestone.emoji}
            </span>
          </div>
        )}
      </div>

      {/* Progress dots */}
      <Card style={{ marginBottom: 20 }}>
        <h4 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 800 }}>
          Progress to Day 10
        </h4>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {days.map((d) => {
            const isMilestone = STREAK_MILESTONES.find((m) => m.day === d);
            const completed = d <= user.streak;
            const current = d === user.streak;

            return (
              <div
                key={d}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  flex: "1 0 auto",
                  minWidth: 28,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: `2px solid ${completed ? (isMilestone ? theme.gold : theme.blue) : theme.border}`,
                    background: completed
                      ? isMilestone
                        ? theme.gold
                        : theme.blue
                      : "#fff",
                    color: completed ? "#fff" : theme.textMuted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isMilestone ? 14 : 12,
                    fontWeight: 700,
                    boxShadow: current ? `0 0 0 4px ${theme.bluePale}` : "none",
                    transition: "all 0.3s",
                  }}
                >
                  {isMilestone ? isMilestone.emoji : d}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: theme.textMuted,
                    fontWeight: 600,
                  }}
                >
                  {isMilestone ? isMilestone.label : `d${d}`}
                </div>
              </div>
            );
          })}
        </div>
        {/* Progress bar */}
        <div
          style={{
            height: 6,
            background: theme.border,
            borderRadius: 999,
            marginTop: 16,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, #F59E0B, #EF4444)`,
              width: `${(user.streak / 10) * 100}%`,
              transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        </div>
      </Card>

      {/* Milestones */}
      <h4 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 800 }}>
        Milestone Rewards
      </h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {STREAK_MILESTONES.map((m) => {
          const unlocked = user.streak >= m.day;
          return (
            <Card
              key={m.day}
              style={{
                border: unlocked ? `2px solid ${theme.gold}` : "none",
                background: unlocked ? "#FFFBEB" : theme.white,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 16,
                    background: unlocked ? theme.gold : theme.border,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                  }}
                >
                  {m.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>
                    Day {m.day} Reward
                  </div>
                  <div style={{ color: theme.textMuted, fontSize: 13 }}>
                    {m.label}
                  </div>
                </div>
                {unlocked ? (
                  <Badge color={theme.gold} bg="#FEF3C7">
                    Unlocked!
                  </Badge>
                ) : (
                  <Badge>{m.day - user.streak} days left</Badge>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Reset rule note */}
      <div
        style={{
          background: "#FFF7ED",
          border: "1px solid #FED7AA",
          borderRadius: 14,
          padding: "14px 16px",
          marginTop: 20,
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: 18 }}>⚠️</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#9A3412" }}>
            Streak Reset Rule
          </div>
          <div style={{ color: "#C2410C", fontSize: 12, marginTop: 2 }}>
            Missing 2 consecutive days resets your streak to zero. You have 1
            grace day.
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SPIN WHEEL SCREEN ────────────────────────────────────────────────────────
const SpinScreen = ({ user, onWin }) => {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [hasSpun, setHasSpun] = useState(false);
  const canSpin = user.streak >= 10 && !hasSpun;

  const handleSpin = () => {
    if (!canSpin || spinning) return;
    setSpinning(true);
    setResult(null);
  };

  const handleSpinEnd = (seg) => {
    setSpinning(false);
    setResult(seg);
    setHasSpun(true);
    if (seg.points > 0) onWin(seg.points);
  };

  return (
    <div style={{ padding: "0 18px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Spin Wheel</h2>
        <p style={{ color: theme.textMuted, margin: "4px 0 0", fontSize: 14 }}>
          Unlock at a 10-day streak
        </p>
      </div>

      {/* Streak status */}
      {!canSpin && (
        <div
          style={{
            background: user.streak >= 10 ? theme.greenPale : theme.bluePale,
            borderRadius: 16,
            padding: "14px 18px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 24 }}>
            {user.streak >= 10 ? "🎡" : "🔥"}
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: theme.text }}>
              {hasSpun
                ? "Already spun today!"
                : `${10 - user.streak} more streak days needed`}
            </div>
            <div style={{ color: theme.textMuted, fontSize: 12 }}>
              {hasSpun
                ? "Come back when you hit another milestone"
                : "Keep your streak going to unlock the wheel"}
            </div>
          </div>
        </div>
      )}

      {/* Wheel */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          marginBottom: 28,
        }}
      >
        <SpinWheelCanvas
          spinning={spinning}
          onSpinEnd={handleSpinEnd}
          result={result}
        />

        <Button
          onClick={handleSpin}
          disabled={!canSpin || spinning}
          style={{ width: "100%", justifyContent: "center", fontSize: 17 }}
        >
          {spinning
            ? "Spinning..."
            : canSpin
              ? "🎡 SPIN NOW!"
              : hasSpun
                ? "Already Spun"
                : `🔥 Need ${10 - user.streak} More Days`}
        </Button>
      </div>

      {/* Result */}
      {result && (
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.green}, #059669)`,
            borderRadius: 20,
            padding: "22px 24px",
            textAlign: "center",
            boxShadow: "0 8px 24px rgba(16,185,129,0.35)",
            animation: "fadeInUp 0.4s ease",
          }}
        >
          <div style={{ fontSize: 40 }}>🎉</div>
          <div
            style={{
              color: "#fff",
              fontWeight: 900,
              fontSize: 20,
              marginTop: 8,
            }}
          >
            You won!
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.9)",
              fontSize: 16,
              marginTop: 4,
            }}
          >
            {result.label}
          </div>
          {result.points > 0 && (
            <div
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: 28,
                marginTop: 8,
              }}
            >
              +{result.points} pts
            </div>
          )}
        </div>
      )}

      {/* Probability table */}
      <Card style={{ marginTop: 20 }}>
        <h4 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 800 }}>
          Reward Probabilities
        </h4>
        {[
          { tier: "Small", prob: "50%", color: theme.blue },
          { tier: "Medium", prob: "30%", color: theme.gold },
          { tier: "Good", prob: "15%", color: theme.green },
          { tier: "High Value", prob: "5%", color: "#7C3AED" },
        ].map((t) => (
          <div
            key={t.tier}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: t.color,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                {t.tier} Reward
              </span>
            </div>
            <Badge color={t.color} bg={`${t.color}18`}>
              {t.prob}
            </Badge>
          </div>
        ))}
      </Card>
    </div>
  );
};

// ─── REFERRALS SCREEN ─────────────────────────────────────────────────────────
const ReferralsScreen = ({ user }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const referralProgress = user.totalReferrals % 5;
  const referralList = [
    {
      name: "Lungelo M.",
      status: "converted",
      date: "3 days ago",
      earned: 150,
    },
    { name: "Ayanda N.", status: "converted", date: "1 week ago", earned: 150 },
    { name: "Thabo K.", status: "registered", date: "2 weeks ago", earned: 50 },
  ];

  return (
    <div style={{ padding: "0 18px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Referrals</h2>
        <p style={{ color: theme.textMuted, margin: "4px 0 0", fontSize: 14 }}>
          Earn points by inviting friends
        </p>
      </div>

      {/* How it works */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.blue}, ${theme.blueDark})`,
          borderRadius: 24,
          padding: "24px 22px",
          marginBottom: 20,
          boxShadow: "0 8px 24px rgba(37,99,235,0.3)",
        }}
      >
        <div
          style={{
            color: "#fff",
            fontWeight: 800,
            fontSize: 18,
            marginBottom: 16,
          }}
        >
          How It Works
        </div>
        {[
          {
            step: "1",
            text: "Share your referral code or QR",
            extra: "+50 pts when friend registers",
          },
          {
            step: "2",
            text: "Friend makes their first purchase",
            extra: "+100 pts bonus for you",
          },
          {
            step: "3",
            text: "Every 5 referrals = milestone bonus",
            extra: "+500 pts mega reward",
          },
        ].map((item) => (
          <div
            key={item.step}
            style={{ display: "flex", gap: 14, marginBottom: 14 }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {item.step}
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>
                {item.text}
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>
                {item.extra}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Referral code */}
      <Card glow style={{ marginBottom: 16 }}>
        <div
          style={{
            fontSize: 13,
            color: theme.textMuted,
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          YOUR REFERRAL CODE
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              flex: 1,
              background: theme.bg,
              borderRadius: 12,
              padding: "14px 16px",
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: 4,
              color: theme.blue,
              textAlign: "center",
              border: `2px dashed ${theme.bluePale}`,
            }}
          >
            {user.referralCode}
          </div>
          <Button
            onClick={handleCopy}
            variant={copied ? "secondary" : "primary"}
            style={{ minWidth: 60, justifyContent: "center" }}
          >
            {copied ? (
              <Icon name="check" size={18} color={theme.blue} />
            ) : (
              <Icon name="copy" size={18} color="#fff" />
            )}
          </Button>
        </div>
        <div
          style={{
            marginTop: 12,
            textAlign: "center",
            color: theme.textMuted,
            fontSize: 12,
          }}
        >
          Share link: vendmo.app/join/{user.referralCode.toLowerCase()}
        </div>
      </Card>

      {/* QR Code (simulated) */}
      <Card style={{ marginBottom: 20, textAlign: "center" }}>
        <div
          style={{
            fontSize: 13,
            color: theme.textMuted,
            fontWeight: 600,
            marginBottom: 14,
          }}
        >
          QR CODE
        </div>
        <div
          style={{
            width: 140,
            height: 140,
            margin: "0 auto",
            background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='white'/%3E%3Crect x='10' y='10' width='30' height='30' fill='%232563EB'/%3E%3Crect x='15' y='15' width='20' height='20' fill='white'/%3E%3Crect x='20' y='20' width='10' height='10' fill='%232563EB'/%3E%3Crect x='60' y='10' width='30' height='30' fill='%232563EB'/%3E%3Crect x='65' y='15' width='20' height='20' fill='white'/%3E%3Crect x='70' y='20' width='10' height='10' fill='%232563EB'/%3E%3Crect x='10' y='60' width='30' height='30' fill='%232563EB'/%3E%3Crect x='15' y='65' width='20' height='20' fill='white'/%3E%3Crect x='20' y='70' width='10' height='10' fill='%232563EB'/%3E%3Crect x='50' y='50' width='10' height='10' fill='%232563EB'/%3E%3Crect x='65' y='55' width='10' height='10' fill='%232563EB'/%3E%3Crect x='50' y='70' width='15' height='10' fill='%232563EB'/%3E%3Crect x='70' y='70' width='20' height='10' fill='%232563EB'/%3E%3Crect x='50' y='85' width='10' height='10' fill='%232563EB'/%3E%3C/svg%3E")`,
            backgroundSize: "contain",
            borderRadius: 12,
            border: `2px solid ${theme.border}`,
          }}
        />
        <p style={{ color: theme.textMuted, fontSize: 12, marginTop: 10 }}>
          Scan to join & get 50 bonus points
        </p>
      </Card>

      {/* Milestone progress */}
      <Card style={{ marginBottom: 20 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 15 }}>
            Milestone Progress
          </div>
          <Badge>{user.totalReferrals}/5 referrals</Badge>
        </div>
        <div
          style={{
            height: 8,
            background: theme.border,
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${theme.blue}, ${theme.purple})`,
              width: `${(referralProgress / 5) * 100}%`,
            }}
          />
        </div>
        <div style={{ color: theme.textMuted, fontSize: 12, marginTop: 8 }}>
          {5 - referralProgress} more referral
          {5 - referralProgress !== 1 ? "s" : ""} to unlock +500 pts 🎁
        </div>
      </Card>

      {/* Referral list */}
      <h4 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 800 }}>
        Your Referrals ({user.totalReferrals})
      </h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {referralList.map((ref, i) => (
          <Card key={i} style={{ padding: "14px 18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: theme.bluePale,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    color: theme.blue,
                    fontSize: 14,
                  }}
                >
                  {ref.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {ref.name}
                  </div>
                  <div style={{ color: theme.textMuted, fontSize: 12 }}>
                    {ref.date}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <Badge
                  color={ref.status === "converted" ? theme.green : theme.gold}
                  bg={ref.status === "converted" ? theme.greenPale : "#FEF3C7"}
                >
                  {ref.status}
                </Badge>
                <div
                  style={{
                    color: theme.green,
                    fontWeight: 700,
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  +{ref.earned} pts
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────
const ProfileScreen = ({ user, onTogglePro }) => {
  return (
    <div style={{ padding: "0 18px 100px" }}>
      <div style={{ paddingTop: 20, marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Profile</h2>
      </div>

      {/* Avatar */}
      <Card
        style={{ textAlign: "center", marginBottom: 18, padding: "28px 22px" }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.blue}, ${theme.purple})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 900,
            fontSize: 28,
            margin: "0 auto 14px",
          }}
        >
          {user.name[0]}
        </div>
        <div style={{ fontWeight: 800, fontSize: 20 }}>{user.name}</div>
        <div style={{ color: theme.textMuted, fontSize: 14, marginTop: 2 }}>
          {user.email}
        </div>
        <div style={{ marginTop: 12 }}>
          {user.isPro ? (
            <Badge color="#7C3AED" bg="#EDE9FE">
              ✦ VENDMO PRO MEMBER
            </Badge>
          ) : (
            <Badge>Free Plan</Badge>
          )}
        </div>
      </Card>

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10,
          marginBottom: 18,
        }}
      >
        {[
          { label: "Points", value: user.points.toLocaleString(), emoji: "⚡" },
          { label: "Streak", value: `${user.streak}d`, emoji: "🔥" },
          { label: "Referrals", value: user.totalReferrals, emoji: "👥" },
        ].map((s) => (
          <Card
            key={s.label}
            style={{ textAlign: "center", padding: "14px 10px" }}
          >
            <div style={{ fontSize: 22 }}>{s.emoji}</div>
            <div style={{ fontWeight: 900, fontSize: 18, marginTop: 4 }}>
              {s.value}
            </div>
            <div style={{ color: theme.textMuted, fontSize: 11 }}>
              {s.label}
            </div>
          </Card>
        ))}
      </div>

      {/* Subscription card */}
      <div
        style={{
          background: user.isPro
            ? `linear-gradient(135deg, #7C3AED, #5B21B6)`
            : `linear-gradient(135deg, ${theme.blue}, ${theme.blueDark})`,
          borderRadius: 20,
          padding: "22px 22px",
          marginBottom: 18,
          boxShadow: user.isPro
            ? "0 8px 24px rgba(124,58,237,0.35)"
            : "0 8px 24px rgba(37,99,235,0.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {user.isPro ? "CURRENT PLAN" : "UPGRADE TO"}
            </div>
            <div
              style={{
                color: "#fff",
                fontSize: 22,
                fontWeight: 900,
                marginTop: 4,
              }}
            >
              Vendmo Pro
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 13,
                marginTop: 2,
              }}
            >
              R20 / month
            </div>
          </div>
          <div style={{ fontSize: 32 }}>👑</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            margin: "18px 0",
          }}
        >
          {[
            "1.5x points on all purchases",
            "Higher spin wheel rewards",
            "Access to Pro-exclusive rewards",
            "Premium vouchers & bonuses",
          ].map((b) => (
            <div
              key={b}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "rgba(255,255,255,0.9)",
                fontSize: 13,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon name="check" size={10} color="#fff" />
              </div>
              {b}
            </div>
          ))}
        </div>

        <button
          onClick={onTogglePro}
          style={{
            width: "100%",
            background: "#fff",
            color: user.isPro ? "#DC2626" : "#7C3AED",
            border: "none",
            borderRadius: 14,
            padding: "13px",
            fontWeight: 800,
            fontSize: 15,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {user.isPro ? "Cancel Subscription" : "Subscribe for R20/mo →"}
        </button>
      </div>

      {/* Settings */}
      <Card>
        {[
          {
            icon: "bell",
            label: "Notifications",
            sub: "Push notifications enabled",
          },
          {
            icon: "shield",
            label: "Privacy & Security",
            sub: "Manage your data",
          },
          {
            icon: "settings",
            label: "Account Settings",
            sub: "Update your profile",
          },
          {
            icon: "logout",
            label: "Log Out",
            sub: "See you soon!",
            danger: true,
          },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 0",
              borderBottom: i < 3 ? `1px solid ${theme.border}` : "none",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: item.danger ? "#FEE2E2" : theme.bluePale,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon
                name={item.icon}
                size={18}
                color={item.danger ? "#DC2626" : theme.blue}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: item.danger ? "#DC2626" : theme.text,
                }}
              >
                {item.label}
              </div>
              <div style={{ color: theme.textMuted, fontSize: 12 }}>
                {item.sub}
              </div>
            </div>
            <Icon name="chevronRight" size={16} color={theme.textMuted} />
          </div>
        ))}
      </Card>
    </div>
  );
};

// ─── HISTORY SCREEN ───────────────────────────────────────────────────────────
const HistoryScreen = ({ user }) => (
  <div style={{ padding: "0 18px 100px" }}>
    <div style={{ paddingTop: 20, marginBottom: 20 }}>
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
        Transaction History
      </h2>
      <p style={{ color: theme.textMuted, margin: "4px 0 0", fontSize: 14 }}>
        All your purchases & points
      </p>
    </div>

    <div
      style={{
        background: theme.bluePale,
        borderRadius: 14,
        padding: "14px 18px",
        marginBottom: 20,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ color: theme.textMuted, fontSize: 12 }}>Total Earned</div>
        <div style={{ fontWeight: 900, fontSize: 20, color: theme.blue }}>
          4,820 pts
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ color: theme.textMuted, fontSize: 12 }}>
          Total Redeemed
        </div>
        <div style={{ fontWeight: 900, fontSize: 20, color: theme.text }}>
          2,480 pts
        </div>
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {mockTransactions.map((tx) => (
        <Card key={tx.id} style={{ padding: "16px 18px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: theme.bluePale,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                }}
              >
                🛒
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>
                  {tx.product}
                </div>
                <div
                  style={{ color: theme.textMuted, fontSize: 12, marginTop: 1 }}
                >
                  {tx.machine}
                </div>
                <div
                  style={{ color: theme.textMuted, fontSize: 11, marginTop: 1 }}
                >
                  {tx.date}
                </div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <PointsChip value={tx.points} />
              <div
                style={{
                  color: theme.textMuted,
                  fontSize: 13,
                  marginTop: 6,
                  fontWeight: 700,
                }}
              >
                R{tx.amount.toFixed(2)}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("sipho@ukzn.ac.za");
  const [password, setPassword] = useState("password123");
  const [name, setName] = useState("");
  const [refCode, setRefCode] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    borderRadius: 14,
    border: `2px solid ${theme.border}`,
    fontSize: 15,
    fontFamily: "inherit",
    color: theme.text,
    background: theme.bg,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 24px",
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 22,
            background: `linear-gradient(135deg, ${theme.blue}, ${theme.blueDark})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            boxShadow: "0 8px 24px rgba(37,99,235,0.35)",
          }}
        >
          <span style={{ fontSize: 36 }}>⚡</span>
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 32,
            fontWeight: 900,
            color: theme.text,
          }}
        >
          Vendmo
        </h1>
        <p style={{ color: theme.textMuted, margin: "6px 0 0", fontSize: 14 }}>
          Campus Rewards Ecosystem
        </p>
      </div>

      {/* Card */}
      <div
        style={{
          background: theme.white,
          borderRadius: 24,
          padding: "28px 24px",
          width: "100%",
          maxWidth: 400,
          boxShadow: "0 8px 40px rgba(15,23,42,0.1)",
        }}
      >
        {/* Tab toggle */}
        <div
          style={{
            display: "flex",
            background: theme.bg,
            borderRadius: 14,
            padding: 4,
            marginBottom: 24,
          }}
        >
          {["login", "register"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: 12,
                border: "none",
                background: mode === m ? theme.blue : "transparent",
                color: mode === m ? "#fff" : theme.textMuted,
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mode === "register" && (
            <div>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: theme.text,
                  display: "block",
                  marginBottom: 6,
                }}
              >
                Full Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sipho Dlamini"
                style={inputStyle}
              />
            </div>
          )}
          <div>
            <label
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: theme.text,
                display: "block",
                marginBottom: 6,
              }}
            >
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.ac.za"
              style={inputStyle}
            />
          </div>
          <div>
            <label
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: theme.text,
                display: "block",
                marginBottom: 6,
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={inputStyle}
            />
          </div>
          {mode === "register" && (
            <div>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: theme.text,
                  display: "block",
                  marginBottom: 6,
                }}
              >
                Referral Code (optional)
              </label>
              <input
                value={refCode}
                onChange={(e) => setRefCode(e.target.value)}
                placeholder="e.g. SIPHO8K2"
                style={inputStyle}
              />
            </div>
          )}
          <Button
            onClick={onLogin}
            style={{ width: "100%", justifyContent: "center", marginTop: 6 }}
          >
            {mode === "login" ? "Log In →" : "Create Account →"}
          </Button>
        </div>

        {mode === "login" && (
          <p
            style={{
              textAlign: "center",
              color: theme.textMuted,
              fontSize: 12,
              marginTop: 16,
            }}
          >
            Demo: tap Log In to enter the app
          </p>
        )}
      </div>

      {/* Features */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginTop: 32,
          color: theme.textMuted,
          fontSize: 12,
        }}
      >
        {["🔥 Streaks", "⚡ Points", "🎡 Spin"].map((f) => (
          <span key={f} style={{ fontWeight: 600 }}>
            {f}
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── NAV BAR ─────────────────────────────────────────────────────────────────
const NavBar = ({ active, onNav }) => {
  const tabs = [
    { id: "home", icon: "home", label: "Home" },
    { id: "rewards", icon: "gift", label: "Rewards" },
    { id: "streak", icon: "flame", label: "Streak" },
    { id: "spin", icon: "zap", label: "Spin" },
    { id: "referrals", icon: "users", label: "Refer" },
    { id: "profile", icon: "user", label: "Profile" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: 430,
        background: theme.white,
        borderTop: `1px solid ${theme.border}`,
        display: "flex",
        padding: "8px 4px 14px",
        zIndex: 100,
        boxShadow: "0 -4px 20px rgba(15,23,42,0.08)",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onNav(tab.id)}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            padding: "4px 2px",
            transition: "all 0.2s",
          }}
        >
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 12,
              background: active === tab.id ? theme.bluePale : "transparent",
              transition: "background 0.2s",
            }}
          >
            <Icon
              name={tab.icon}
              size={20}
              color={active === tab.id ? theme.blue : theme.textMuted}
            />
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: active === tab.id ? 800 : 600,
              color: active === tab.id ? theme.blue : theme.textMuted,
            }}
          >
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function VendmoApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState("home");
  const [user, setUser] = useState(mockUser);

  const handleRedeem = (cost) => {
    setUser((u) => ({ ...u, points: Math.max(0, u.points - cost) }));
  };

  const handleWin = (points) => {
    setUser((u) => ({ ...u, points: u.points + points }));
  };

  const handleTogglePro = () => {
    setUser((u) => ({ ...u, isPro: !u.isPro }));
  };

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  const screens = {
    home: <HomeScreen user={user} onNavigate={setScreen} />,
    rewards: <RewardsScreen user={user} onRedeem={handleRedeem} />,
    streak: <StreakScreen user={user} />,
    spin: <SpinScreen user={user} onWin={handleWin} />,
    referrals: <ReferralsScreen user={user} />,
    profile: <ProfileScreen user={user} onTogglePro={handleTogglePro} />,
    history: <HistoryScreen user={user} />,
  };

  return (
    <div
      style={{
        maxWidth: 430,
        margin: "0 auto",
        minHeight: "100vh",
        background: theme.bg,
        fontFamily: "'DM Sans', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { display: none; }
        input:focus { border-color: #2563EB !important; }
      `}</style>

      <div style={{ overflowY: "auto", height: "100vh" }}>
        {screens[screen] || screens.home}
      </div>

      <NavBar active={screen} onNav={setScreen} />
    </div>
  );
}
