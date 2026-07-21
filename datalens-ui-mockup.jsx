import { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend, AreaChart, Area } from "recharts";

const COLORS = ["#534AB7","#1D9E75","#D85A30","#378ADD","#D4537E","#639922","#BA7517"];

const pieData = [
  { name: "IN", value: 4120 },{ name: "GB", value: 2881 },{ name: "US", value: 6904 },
  { name: "DE", value: 1742 },{ name: "SG", value: 3010 },
];
const barData = [
  { month: "Jan", volume: 18600 },{ month: "Feb", volume: 15200 },{ month: "Mar", volume: 21400 },
  { month: "Apr", volume: 19800 },{ month: "May", volume: 23100 },{ month: "Jun", volume: 20500 },
];
const trendData = [
  { month: "Jan", queries: 45, views: 12 },{ month: "Feb", queries: 62, views: 18 },
  { month: "Mar", queries: 78, views: 24 },{ month: "Apr", queries: 95, views: 31 },
  { month: "May", queries: 120, views: 42 },{ month: "Jun", queries: 148, views: 55 },
];
const areaData = [
  { month: "Jan", audit: 320, risk: 180, finance: 240 },
  { month: "Feb", audit: 380, risk: 210, finance: 260 },
  { month: "Mar", audit: 290, risk: 250, finance: 310 },
  { month: "Apr", audit: 410, risk: 190, finance: 280 },
  { month: "May", audit: 360, risk: 270, finance: 330 },
  { month: "Jun", audit: 440, risk: 230, finance: 300 },
];

const catalogTables = [
  { name: "party", domain: "Core", cols: 14, desc: "Counterparty master records — legal entities, individuals, and SPVs", updated: "2 days ago", certified: true },
  { name: "account", domain: "Core", cols: 11, desc: "Account records linked to parties — savings, current, trading", updated: "1 day ago", certified: true },
  { name: "transaction", domain: "Payments", cols: 18, desc: "All financial transactions with amounts, dates, and statuses", updated: "4 hours ago", certified: true },
  { name: "kyc_status", domain: "Compliance", cols: 8, desc: "KYC verification state per party — pending, verified, expired", updated: "1 day ago", certified: true },
  { name: "audit_exception", domain: "Audit", cols: 12, desc: "Flagged items from internal audit reviews with severity levels", updated: "6 hours ago", certified: false },
  { name: "fx_rate", domain: "Market", cols: 6, desc: "Daily foreign exchange rates — base/quote pairs with bid/ask", updated: "12 hours ago", certified: true },
  { name: "risk_exposure", domain: "Risk", cols: 15, desc: "Aggregated counterparty exposure by product and geography", updated: "3 days ago", certified: false },
];

const auditLogs = [
  { time: "10:42 AM", user: "Priya S.", action: "Created view", detail: "party_summary_v2", status: "success", agent: "AI" },
  { time: "10:38 AM", user: "Priya S.", action: "Reviewed SQL", detail: "Approved by reviewer agent", status: "success", agent: "AI" },
  { time: "10:35 AM", user: "Priya S.", action: "Prompt submitted", detail: "Monthly txn volumes by country", status: "info", agent: "—" },
  { time: "09:15 AM", user: "Rahul M.", action: "Exported Excel", detail: "audit_exceptions report", status: "success", agent: "—" },
  { time: "09:02 AM", user: "Rahul M.", action: "Lineage query", detail: "Impact: party.country_code", status: "info", agent: "AI" },
  { time: "Yesterday", user: "Amit K.", action: "Created view", detail: "kyc_coverage_by_region", status: "success", agent: "AI" },
  { time: "Yesterday", user: "Amit K.", action: "SQL rejected", detail: "Missing date filter — revised", status: "warning", agent: "AI" },
  { time: "Yesterday", user: "Sarah L.", action: "Catalog update", detail: "Added desc to fx_rate.mid_price", status: "info", agent: "—" },
];

const navItems = [
  { id: "home", icon: "⌂", label: "Home" },
  { id: "selfservice", icon: "✦", label: "Self-service" },
  { id: "catalog", icon: "☰", label: "Catalog" },
  { id: "lineage", icon: "⊞", label: "Lineage" },
  { id: "reports", icon: "◩", label: "Reports" },
  { id: "audit", icon: "◎", label: "Audit log" },
];

function Badge({ children, variant = "default" }) {
  const styles = {
    default: { background: "#f0f0ec", color: "#5f5e5a" },
    accent: { background: "#E6F1FB", color: "#185FA5" },
    success: { background: "#EAF3DE", color: "#3B6D11" },
    warning: { background: "#FAEEDA", color: "#854F0B" },
    purple: { background: "#EEEDFE", color: "#534AB7" },
    coral: { background: "#FAECE7", color: "#993C1D" },
    danger: { background: "#FCEBEB", color: "#A32D2D" },
  };
  const s = styles[variant] || styles.default;
  return <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 10, fontWeight: 500, whiteSpace: "nowrap", ...s }}>{children}</span>;
}

function MetricCard({ label, value, change, icon }) {
  const isPos = change && change.startsWith("+");
  return (
    <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px", flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: "#888780", fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 16, opacity: 0.4 }}>{icon}</span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -1, marginBottom: 4 }}>{value}</div>
      {change && <span style={{ fontSize: 12, color: isPos ? "#3B6D11" : "#A32D2D", fontWeight: 500 }}>{change} this month</span>}
    </div>
  );
}

function LoginPage({ onLogin }) {
  return (
    <div style={{ minHeight: 500, display: "flex", borderRadius: 16, overflow: "hidden", border: "0.5px solid #e8e7e3" }}>
      <div style={{ width: 280, flexShrink: 0, background: "linear-gradient(165deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "48px 30px", display: "flex", flexDirection: "column", justifyContent: "center", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(126,200,227,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>◈</div>
          <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: -0.5 }}>DataLens AI</div>
        </div>
        <div style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.3, marginBottom: 12, letterSpacing: -0.5 }}>Your data,<br/>explained.</div>
        <div style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.6, marginBottom: 32 }}>Self-service analytics and automated data lineage for business teams.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {["Ask questions in plain English","Automatic column-level lineage","Visual analytics from prompts"].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: 3, background: "#7ec8e3", flexShrink: 0 }} />
              <span style={{ fontSize: 12, opacity: 0.7 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, background: "#fafaf8", display: "flex", alignItems: "center", justifyContent: "center", padding: 36 }}>
        <div style={{ width: "100%", maxWidth: 280 }}>
          <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 4, letterSpacing: -0.3 }}>Welcome back</div>
          <div style={{ fontSize: 13, color: "#888780", marginBottom: 28 }}>Sign in to your workspace</div>
          <button onClick={onLogin} style={{ width: "100%", height: 44, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 14, background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 500 }}>Sign in with corporate SSO</button>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0", color: "#b4b2a9", fontSize: 12 }}>
            <div style={{ flex: 1, height: 0.5, background: "#e8e7e3" }} />or<div style={{ flex: 1, height: 0.5, background: "#e8e7e3" }} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: "#888780", display: "block", marginBottom: 5, fontWeight: 500 }}>Email</label>
            <input type="email" placeholder="you@bank.com" style={{ width: "100%", fontSize: 13, padding: "10px 12px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, color: "#888780", display: "block", marginBottom: 5, fontWeight: 500 }}>Password</label>
            <input type="password" placeholder="Enter password" style={{ width: "100%", fontSize: 13, padding: "10px 12px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", boxSizing: "border-box" }} />
          </div>
          <button onClick={onLogin} style={{ width: "100%", height: 44, fontSize: 13, fontWeight: 500, background: "#2c2c2a", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer" }}>Sign in</button>
          <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "#b4b2a9" }}>Contact admin for access requests</div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ page, setPage }) {
  return (
    <div style={{ width: 200, flexShrink: 0, background: "#fafaf8", borderRight: "0.5px solid #e8e7e3", padding: "18px 12px", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 10px", marginBottom: 24 }}>
        <span style={{ fontSize: 18, color: "#534AB7" }}>◈</span>
        <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: -0.3 }}>DataLens AI</span>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: page === n.id ? 500 : 400, textAlign: "left",
            background: page === n.id ? "#EEEDFE" : "transparent", color: page === n.id ? "#534AB7" : "#5f5e5a",
          }}>
            <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{n.icon}</span>{n.label}
          </button>
        ))}
      </div>
      <div style={{ borderTop: "0.5px solid #e8e7e3", paddingTop: 14, marginTop: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 12px" }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#EEEDFE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 500, color: "#534AB7" }}>PS</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>Priya S.</div>
            <div style={{ fontSize: 11, color: "#b4b2a9" }}>Audit team</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <div style={{ padding: "24px 28px", overflowY: "auto", flex: 1 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: -0.3 }}>Good morning, Priya</div>
        <div style={{ fontSize: 13, color: "#888780", marginTop: 2 }}>Here's your data workspace overview</div>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <MetricCard label="AI queries this month" value="148" change="+23%" icon="✦" />
        <MetricCard label="Views created" value="55" change="+31%" icon="◩" />
        <MetricCard label="Catalog tables" value="42" icon="☰" />
        <MetricCard label="Lineage edges" value="318" change="+12%" icon="⊞" />
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <div style={{ flex: 1, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Platform adoption</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "0.5px solid #e8e7e3" }} />
              <Area type="monotone" dataKey="queries" stroke="#534AB7" fill="#EEEDFE" strokeWidth={2} name="AI queries" />
              <Area type="monotone" dataKey="views" stroke="#1D9E75" fill="#E1F5EE" strokeWidth={2} name="Views created" />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>Report usage by domain</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={areaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "0.5px solid #e8e7e3" }} />
              <Bar dataKey="audit" fill="#534AB7" radius={[3,3,0,0]} name="Audit" />
              <Bar dataKey="risk" fill="#D85A30" radius={[3,3,0,0]} name="Risk" />
              <Bar dataKey="finance" fill="#1D9E75" radius={[3,3,0,0]} name="Finance" />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ flex: 2, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Recent activity</div>
          {auditLogs.slice(0, 5).map((log, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 4 ? "0.5px solid #f0f0ec" : "none" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: log.agent === "AI" ? "#EEEDFE" : "#f0f0ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, color: log.agent === "AI" ? "#534AB7" : "#888780", flexShrink: 0 }}>{log.agent === "AI" ? "AI" : log.user.split(" ")[0][0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{log.user} — {log.action}</div>
                <div style={{ fontSize: 11, color: "#888780" }}>{log.detail}</div>
              </div>
              <span style={{ fontSize: 11, color: "#b4b2a9", flexShrink: 0 }}>{log.time}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, background: "linear-gradient(165deg, #1a1a2e, #0f3460)", borderRadius: 12, padding: "20px 22px", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Quick start</div>
            <div style={{ fontSize: 12, opacity: 0.65, lineHeight: 1.6 }}>Type a question in plain English and get a report, chart, or view instantly.</div>
          </div>
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            {["Show overdue KYC by region","Compare Q1 vs Q2 trade volumes","List audit exceptions above $1M"].map((q, i) => (
              <div key={i} style={{ fontSize: 12, padding: "8px 12px", background: "rgba(255,255,255,0.08)", borderRadius: 8, cursor: "pointer", border: "0.5px solid rgba(255,255,255,0.1)" }}>"{q}"</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SelfServicePage() {
  const [step, setStep] = useState(4);
  return (
    <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
      <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 16, letterSpacing: -0.3 }}>AI self-service</div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ maxWidth: "78%", background: "#2c2c2a", color: "#fff", borderRadius: "14px 14px 4px 14px", padding: "11px 16px", fontSize: 13, lineHeight: 1.5 }}>Show me monthly transaction volumes by country for active parties in 2024, and include a pie chart of the split</div>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {[["Intent: new report","success"],["Schema: 3 tables","success"],["SQL generated","success"],["Reviewer: approved","success"]].map(([label, v], i) => (
              <Badge key={i} variant={i < step ? v : "default"}>{i < step ? "✓" : "○"} {label}</Badge>
            ))}
          </div>
          <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", borderBottom: "0.5px solid #e8e7e3", background: "#fafaf8" }}>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Generated SQL</span>
              <Badge variant="success">Confidence: high</Badge>
            </div>
            <pre style={{ margin: 0, padding: "14px 16px", fontSize: 12, lineHeight: 1.6, overflowX: "auto", color: "#2c2c2a", fontFamily: "monospace" }}>{`SELECT p.country_code,
       DATE_TRUNC('month', t.txn_date) AS month,
       SUM(t.amount) AS total_volume
FROM party p
JOIN account a ON p.party_id = a.party_id
JOIN transaction t ON a.account_id = t.account_id
WHERE p.status = 'ACTIVE'
  AND t.txn_date >= '2024-01-01'
GROUP BY 1, 2 ORDER BY 2, 3 DESC;`}</pre>
            <div style={{ padding: "12px 16px", borderTop: "0.5px solid #e8e7e3", fontSize: 12, color: "#888780", lineHeight: 1.6 }}>
              <span style={{ color: "#2c2c2a", fontWeight: 500 }}>Explanation: </span>Joins party → account → transaction, filters active parties in 2024, aggregates amount by country and month.<br/>
              <span style={{ color: "#2c2c2a", fontWeight: 500 }}>Assumptions: </span>"Active" = status column equals 'ACTIVE'. Year filter on txn_date.
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>Volume by country</div>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={35} outerRadius={65} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${Math.round(percent * 100)}%`} style={{ fontSize: 11 }}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>Monthly trend</div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={barData}>
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#b4b2a9" />
                  <YAxis tick={{ fontSize: 10 }} stroke="#b4b2a9" />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="volume" fill="#534AB7" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button style={{ fontSize: 12, padding: "8px 16px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", cursor: "pointer" }}>Refine prompt</button>
            <button style={{ fontSize: 12, padding: "8px 16px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", cursor: "pointer" }}>Run full query</button>
            <button style={{ fontSize: 12, padding: "8px 16px", border: "none", borderRadius: 8, background: "#534AB7", color: "#fff", cursor: "pointer", fontWeight: 500 }}>Save as view</button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14, alignItems: "center" }}>
          <input type="text" placeholder="Describe the report you need, or ask a follow-up..." style={{ flex: 1, fontSize: 13, padding: "11px 14px", border: "0.5px solid #d3d1c7", borderRadius: 10, background: "#fff", boxSizing: "border-box" }} />
          <button style={{ width: 40, height: 40, border: "0.5px solid #d3d1c7", borderRadius: 10, background: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>♪</button>
          <button style={{ width: 40, height: 40, border: "none", borderRadius: 10, background: "#534AB7", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>→</button>
        </div>
      </div>
    </div>
  );
}

function CatalogPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = catalogTables.filter(t => t.name.includes(search.toLowerCase()) || t.domain.toLowerCase().includes(search.toLowerCase()));
  const cols = {
    party: [
      { name: "party_id", type: "UUID", desc: "Unique counterparty identifier", pii: false },
      { name: "party_name", type: "VARCHAR", desc: "Legal name of entity", pii: true },
      { name: "country_code", type: "CHAR(2)", desc: "ISO 3166 country of domicile", pii: false },
      { name: "status", type: "VARCHAR", desc: "ACTIVE, INACTIVE, or SUSPENDED", pii: false },
      { name: "onboarding_date", type: "DATE", desc: "Date party was onboarded", pii: false },
      { name: "entity_type", type: "VARCHAR", desc: "INDIVIDUAL, CORPORATE, or SPV", pii: false },
    ],
  };
  return (
    <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
      <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>Data catalog</div>
            <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>{catalogTables.length} tables across {new Set(catalogTables.map(t => t.domain)).size} domains</div>
          </div>
          <input type="text" placeholder="Search tables or domains..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220, fontSize: 12, padding: "8px 12px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          {["All","Core","Compliance","Payments","Audit","Risk","Market"].map(d => (
            <button key={d} onClick={() => setSearch(d === "All" ? "" : d)} style={{ fontSize: 11, padding: "5px 14px", borderRadius: 8, border: "0.5px solid #e8e7e3", background: (search.toLowerCase() === d.toLowerCase() || (d === "All" && !search)) ? "#EEEDFE" : "#fff", color: (search.toLowerCase() === d.toLowerCase() || (d === "All" && !search)) ? "#534AB7" : "#5f5e5a", cursor: "pointer", fontWeight: 500 }}>{d}</button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map((t, i) => (
            <div key={i} onClick={() => setSelected(selected === t.name ? null : t.name)} style={{ background: "#fff", border: selected === t.name ? "1.5px solid #534AB7" : "0.5px solid #e8e7e3", borderRadius: 12, padding: "14px 18px", cursor: "pointer", transition: "border-color 0.15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, fontFamily: "monospace" }}>{t.name}</span>
                  <Badge variant={t.domain === "Core" ? "accent" : t.domain === "Compliance" ? "purple" : t.domain === "Audit" ? "warning" : t.domain === "Risk" ? "coral" : t.domain === "Payments" ? "success" : "default"}>{t.domain}</Badge>
                  {t.certified && <Badge variant="success">✓ Certified</Badge>}
                </div>
                <span style={{ fontSize: 11, color: "#b4b2a9" }}>{t.cols} columns · Updated {t.updated}</span>
              </div>
              <div style={{ fontSize: 12, color: "#888780", lineHeight: 1.5 }}>{t.desc}</div>
              {selected === t.name && cols[t.name] && (
                <div style={{ marginTop: 12, borderTop: "0.5px solid #f0f0ec", paddingTop: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>Columns</div>
                  <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ color: "#888780" }}>
                        <th style={{ textAlign: "left", padding: "4px 0", fontWeight: 500, borderBottom: "0.5px solid #f0f0ec" }}>Name</th>
                        <th style={{ textAlign: "left", padding: "4px 8px", fontWeight: 500, borderBottom: "0.5px solid #f0f0ec" }}>Type</th>
                        <th style={{ textAlign: "left", padding: "4px 0", fontWeight: 500, borderBottom: "0.5px solid #f0f0ec" }}>Description</th>
                        <th style={{ textAlign: "center", padding: "4px 0", fontWeight: 500, borderBottom: "0.5px solid #f0f0ec" }}>PII</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cols[t.name].map((c, j) => (
                        <tr key={j}>
                          <td style={{ padding: "6px 0", fontFamily: "monospace", fontWeight: 500 }}>{c.name}</td>
                          <td style={{ padding: "6px 8px", color: "#888780" }}>{c.type}</td>
                          <td style={{ padding: "6px 0", color: "#5f5e5a" }}>{c.desc}</td>
                          <td style={{ padding: "6px 0", textAlign: "center" }}>{c.pii ? <Badge variant="coral">PII</Badge> : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LineagePage() {
  const [selected, setSelected] = useState("total_amount");
  const nodes = [
    { id: "party", x: 20, y: 20, w: 130, h: 90, color: "#E1F5EE", border: "#1D9E75", textColor: "#0F6E56", cols: ["party_id","party_name","country_code"] },
    { id: "account", x: 20, y: 140, w: 130, h: 70, color: "#E1F5EE", border: "#1D9E75", textColor: "#0F6E56", cols: ["account_id","party_id"] },
    { id: "transaction", x: 20, y: 240, w: 130, h: 70, color: "#FAEEDA", border: "#BA7517", textColor: "#854F0B", cols: ["amount","txn_date"] },
    { id: "party_summary", x: 200, y: 90, w: 150, h: 110, color: "#EEEDFE", border: "#534AB7", textColor: "#3C3489", cols: ["country_code","month","total_amount","party_count"], isCenter: true },
    { id: "audit_dash", x: 410, y: 100, w: 130, h: 70, color: "#E6F1FB", border: "#378ADD", textColor: "#185FA5", cols: ["volume_chart","alert_flag"] },
    { id: "risk_report", x: 410, y: 200, w: 130, h: 70, color: "#FAECE7", border: "#D85A30", textColor: "#993C1D", cols: ["exposure","trend"] },
  ];
  return (
    <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
      <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>Data lineage</div>
            <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>Column-level data flow across your catalog</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="text" placeholder="Search table.column" style={{ width: 180, fontSize: 12, padding: "8px 12px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", boxSizing: "border-box" }} />
            <button style={{ fontSize: 12, padding: "8px 14px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", cursor: "pointer" }}>Fit to view</button>
          </div>
        </div>
        <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: 20 }}>
          <svg viewBox="0 0 560 330" width="100%" style={{ display: "block" }}>
            <defs><marker id="la" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></marker></defs>
            {nodes.map(n => (
              <g key={n.id}>
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} fill={n.color} stroke={n.border} strokeWidth={n.isCenter ? 1.5 : 0.5} />
                <text x={n.x + n.w/2} y={n.y + 18} textAnchor="middle" fontSize="12" fontWeight="500" fill={n.textColor}>{n.id}</text>
                {n.cols.map((c, ci) => (
                  <g key={c} style={{ cursor: "pointer" }} onClick={() => setSelected(c)}>
                    <rect x={n.x + 8} y={n.y + 28 + ci * 18} width={n.w - 16} height={16} rx={4} fill={selected === c ? n.border : "transparent"} opacity={selected === c ? 0.15 : 1} />
                    <text x={n.x + 14} y={n.y + 40 + ci * 18} fontSize="11" fill={selected === c ? n.border : n.textColor} fontWeight={selected === c ? 500 : 400} fontFamily="monospace">{c}</text>
                  </g>
                ))}
              </g>
            ))}
            <line x1={150} y1={65} x2={198} y2={130} stroke="#1D9E75" strokeWidth={selected === "country_code" ? 2 : 0.8} markerEnd="url(#la)" opacity={selected === "country_code" ? 1 : 0.4} />
            <line x1={150} y1={175} x2={198} y2={160} stroke="#1D9E75" strokeWidth={0.8} markerEnd="url(#la)" opacity={0.4} />
            <line x1={150} y1={260} x2={198} y2={180} stroke="#BA7517" strokeWidth={selected === "total_amount" ? 2.5 : 0.8} markerEnd="url(#la)" opacity={selected === "total_amount" ? 1 : 0.4} />
            <line x1={150} y1={278} x2={198} y2={195} stroke="#BA7517" strokeWidth={0.8} markerEnd="url(#la)" opacity={0.4} />
            <line x1={350} y1={140} x2={408} y2={135} stroke="#378ADD" strokeWidth={0.8} markerEnd="url(#la)" opacity={0.4} />
            <line x1={350} y1={165} x2={408} y2={230} stroke="#D85A30" strokeWidth={selected === "total_amount" ? 2 : 0.8} markerEnd="url(#la)" opacity={selected === "total_amount" ? 1 : 0.4} />
            <text x={280} y={310} textAnchor="middle" fontSize="11" fill="#888780">
              {selected ? `Selected: ${selected}` : "Click a column to trace lineage"}
            </text>
          </svg>
        </div>
      </div>
      <div style={{ width: 220, flexShrink: 0, borderLeft: "0.5px solid #e8e7e3", padding: "24px 18px", background: "#fafaf8", overflowY: "auto" }}>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{selected || "No selection"}</div>
        {selected === "total_amount" && <>
          <Badge variant="warning">SUM aggregate</Badge>
          <div style={{ fontSize: 12, color: "#888780", lineHeight: 1.6, margin: "12px 0" }}>Computed as SUM of transaction.amount, joined through account.account_id, filtered to active parties.</div>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>Upstream sources</div>
          <div style={{ fontSize: 11, fontFamily: "monospace", padding: "6px 10px", background: "#fff", borderRadius: 6, border: "0.5px solid #e8e7e3", marginBottom: 6 }}>transaction.amount</div>
          <div style={{ fontSize: 11, fontFamily: "monospace", padding: "6px 10px", background: "#fff", borderRadius: 6, border: "0.5px solid #e8e7e3", marginBottom: 12 }}>account.account_id (join)</div>
          <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>Downstream consumers</div>
          <div style={{ fontSize: 11, fontFamily: "monospace", padding: "6px 10px", background: "#fff", borderRadius: 6, border: "0.5px solid #e8e7e3", marginBottom: 14 }}>risk_report.exposure</div>
        </>}
        <input type="text" placeholder="Ask about lineage..." style={{ width: "100%", fontSize: 12, padding: "8px 10px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", marginBottom: 8, boxSizing: "border-box" }} />
        <button style={{ fontSize: 12, padding: "8px 14px", width: "100%", border: "0.5px solid #534AB7", borderRadius: 8, background: "#EEEDFE", color: "#534AB7", cursor: "pointer", fontWeight: 500 }}>Impact analysis</button>
      </div>
    </div>
  );
}

function ReportsPage() {
  const [view, setView] = useState("charts");
  return (
    <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>Reports</div>
          <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>party_summary — Monthly transaction volumes by country</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ display: "flex", border: "0.5px solid #d3d1c7", borderRadius: 8, overflow: "hidden" }}>
            <button onClick={() => setView("charts")} style={{ fontSize: 11, padding: "6px 14px", border: "none", background: view === "charts" ? "#EEEDFE" : "#fff", color: view === "charts" ? "#534AB7" : "#5f5e5a", cursor: "pointer", fontWeight: 500 }}>◩ Charts</button>
            <button onClick={() => setView("table")} style={{ fontSize: 11, padding: "6px 14px", border: "none", borderLeft: "0.5px solid #d3d1c7", background: view === "table" ? "#EEEDFE" : "#fff", color: view === "table" ? "#534AB7" : "#5f5e5a", cursor: "pointer", fontWeight: 500 }}>☰ Table</button>
          </div>
          <button style={{ fontSize: 12, padding: "6px 14px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff", cursor: "pointer" }}>⊞ Lineage</button>
          <button style={{ fontSize: 12, padding: "6px 14px", border: "0.5px solid #1D9E75", borderRadius: 8, background: "#E1F5EE", color: "#0F6E56", cursor: "pointer", fontWeight: 500 }}>↓ Excel</button>
        </div>
      </div>
      {view === "charts" ? (
        <>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <MetricCard label="Total volume (2024)" value="$118.7M" icon="◩" />
            <MetricCard label="Countries" value="24" icon="⌂" />
            <MetricCard label="Peak month" value="May" icon="▲" />
            <MetricCard label="Active parties" value="3,842" icon="◎" />
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
            <div style={{ flex: 1, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Volume by country</div>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${Math.round(percent * 100)}%`} style={{ fontSize: 11 }}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1.5, background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Monthly volume trend</div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Line type="monotone" dataKey="volume" stroke="#534AB7" strokeWidth={2.5} dot={{ r: 4, fill: "#534AB7" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, padding: "16px 18px" }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Volume by country and month</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={[
                { month: "Jan", IN: 4120, GB: 2881, US: 6904, DE: 1742, SG: 3010 },
                { month: "Feb", IN: 3800, GB: 3100, US: 5900, DE: 2100, SG: 2800 },
                { month: "Mar", IN: 4500, GB: 3400, US: 7200, DE: 1900, SG: 3500 },
                { month: "Apr", IN: 4200, GB: 2900, US: 6500, DE: 2300, SG: 3200 },
                { month: "May", IN: 4800, GB: 3600, US: 7800, DE: 2100, SG: 3700 },
                { month: "Jun", IN: 4400, GB: 3200, US: 7100, DE: 1800, SG: 3100 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="US" fill={COLORS[0]} radius={[2,2,0,0]} stackId="a" />
                <Bar dataKey="IN" fill={COLORS[1]} radius={[2,2,0,0]} stackId="a" />
                <Bar dataKey="SG" fill={COLORS[2]} radius={[2,2,0,0]} stackId="a" />
                <Bar dataKey="GB" fill={COLORS[3]} radius={[2,2,0,0]} stackId="a" />
                <Bar dataKey="DE" fill={COLORS[4]} radius={[2,2,0,0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafaf8" }}>
                <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780" }}>Country</th>
                <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780" }}>Month</th>
                <th style={{ textAlign: "right", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780" }}>Total volume</th>
                <th style={{ textAlign: "right", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780" }}>Parties</th>
              </tr>
            </thead>
            <tbody>
              {[["US","Jan","$6,904,720","1,204"],["IN","Jan","$4,120,300","892"],["SG","Jan","$3,010,480","341"],["GB","Jan","$2,881,150","628"],["DE","Jan","$1,742,910","287"],["US","Feb","$5,900,200","1,180"],["IN","Feb","$3,800,000","870"]].map(([c,m,v,p], i) => (
                <tr key={i} style={{ borderBottom: "0.5px solid #f0f0ec" }}>
                  <td style={{ padding: "9px 14px", fontWeight: 500 }}>{c}</td>
                  <td style={{ padding: "9px 14px", color: "#888780" }}>{m}</td>
                  <td style={{ padding: "9px 14px", textAlign: "right" }}>{v}</td>
                  <td style={{ padding: "9px 14px", textAlign: "right", color: "#888780" }}>{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", fontSize: 11, color: "#b4b2a9", borderTop: "0.5px solid #e8e7e3" }}>
            <span>Page 1 of 249</span><span>Server-side pagination · AG Grid</span>
          </div>
        </div>
      )}
    </div>
  );
}

function AuditPage() {
  return (
    <div style={{ flex: 1, padding: "24px 28px", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>Audit log</div>
          <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>Full trail of every action, request, and AI decision</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select style={{ fontSize: 12, padding: "8px 12px", border: "0.5px solid #d3d1c7", borderRadius: 8, background: "#fff" }}>
            <option>All actions</option><option>AI generated</option><option>View created</option><option>Exports</option>
          </select>
          <button style={{ fontSize: 12, padding: "8px 14px", border: "0.5px solid #1D9E75", borderRadius: 8, background: "#E1F5EE", color: "#0F6E56", cursor: "pointer", fontWeight: 500 }}>↓ Export</button>
        </div>
      </div>
      <div style={{ background: "#fff", border: "0.5px solid #e8e7e3", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafaf8" }}>
              <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780", width: 80 }}>Time</th>
              <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780", width: 90 }}>User</th>
              <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780", width: 110 }}>Action</th>
              <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780" }}>Detail</th>
              <th style={{ textAlign: "center", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780", width: 50 }}>AI</th>
              <th style={{ textAlign: "center", padding: "10px 14px", borderBottom: "0.5px solid #e8e7e3", fontWeight: 500, color: "#888780", width: 70 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log, i) => (
              <tr key={i} style={{ borderBottom: "0.5px solid #f0f0ec" }}>
                <td style={{ padding: "10px 14px", color: "#888780", fontSize: 11 }}>{log.time}</td>
                <td style={{ padding: "10px 14px", fontWeight: 500 }}>{log.user}</td>
                <td style={{ padding: "10px 14px" }}>{log.action}</td>
                <td style={{ padding: "10px 14px", color: "#5f5e5a", fontFamily: log.detail.includes("_") ? "monospace" : "inherit", fontSize: 12 }}>{log.detail}</td>
                <td style={{ padding: "10px 14px", textAlign: "center" }}>{log.agent === "AI" ? <Badge variant="purple">AI</Badge> : <span style={{ color: "#b4b2a9" }}>—</span>}</td>
                <td style={{ padding: "10px 14px", textAlign: "center" }}>
                  <Badge variant={log.status === "success" ? "success" : log.status === "warning" ? "warning" : "accent"}>
                    {log.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("home");

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;

  const pages = {
    home: <HomePage />,
    selfservice: <SelfServicePage />,
    catalog: <CatalogPage />,
    lineage: <LineagePage />,
    reports: <ReportsPage />,
    audit: <AuditPage />,
  };

  return (
    <div style={{ display: "flex", height: 560, borderRadius: 16, overflow: "hidden", border: "0.5px solid #e8e7e3", background: "#fff", fontSize: 14, color: "#2c2c2a" }}>
      <Sidebar page={page} setPage={setPage} />
      {pages[page]}
    </div>
  );
}
