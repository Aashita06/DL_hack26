import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import { areaData, auditLogs, trendData } from '../data';

export default function HomePage() {
  return (
    <div style={{ padding: '24px 28px', overflowY: 'auto', flex: 1 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: -0.3 }}>
          Good morning, Priya
        </div>
        <div style={{ fontSize: 13, color: '#888780', marginTop: 2 }}>
          Here is your data workspace overview
        </div>
      </div>
      <div
        style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}
      >
        <MetricCard
          label="AI queries this month"
          value="148"
          change="+23%"
          icon="✦"
        />
        <MetricCard label="Views created" value="55" change="+31%" icon="◩" />
        <MetricCard label="Catalog tables" value="42" icon="☰" />
        <MetricCard label="Lineage edges" value="318" change="+12%" icon="⊞" />
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div
          style={{
            flex: 1,
            background: '#fff',
            border: '0.5px solid #e8e7e3',
            borderRadius: 12,
            padding: '16px 18px',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>
            Platform adoption
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: '0.5px solid #e8e7e3',
                }}
              />
              <Area
                type="monotone"
                dataKey="queries"
                stroke="#534AB7"
                fill="#EEEDFE"
                strokeWidth={2}
                name="AI queries"
              />
              <Area
                type="monotone"
                dataKey="views"
                stroke="#1D9E75"
                fill="#E1F5EE"
                strokeWidth={2}
                name="Views created"
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            flex: 1,
            background: '#fff',
            border: '0.5px solid #e8e7e3',
            borderRadius: 12,
            padding: '16px 18px',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 14 }}>
            Report usage by domain
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={areaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: '0.5px solid #e8e7e3',
                }}
              />
              <Bar
                dataKey="audit"
                fill="#534AB7"
                radius={[3, 3, 0, 0]}
                name="Audit"
              />
              <Bar
                dataKey="risk"
                fill="#D85A30"
                radius={[3, 3, 0, 0]}
                name="Risk"
              />
              <Bar
                dataKey="finance"
                fill="#1D9E75"
                radius={[3, 3, 0, 0]}
                name="Finance"
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <div
          style={{
            flex: 2,
            background: '#fff',
            border: '0.5px solid #e8e7e3',
            borderRadius: 12,
            padding: '16px 18px',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
            Recent activity
          </div>
          {auditLogs.slice(0, 5).map((log, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 0',
                borderBottom: i < 4 ? '0.5px solid #f0f0ec' : 'none',
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: log.agent === 'AI' ? '#EEEDFE' : '#f0f0ec',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  fontWeight: 500,
                  color: log.agent === 'AI' ? '#534AB7' : '#888780',
                  flexShrink: 0,
                }}
              >
                {log.agent === 'AI' ? 'AI' : log.user.split(' ')[0][0]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>
                  {log.user} — {log.action}
                </div>
                <div style={{ fontSize: 11, color: '#888780' }}>
                  {log.detail}
                </div>
              </div>
              <span style={{ fontSize: 11, color: '#b4b2a9', flexShrink: 0 }}>
                {log.time}
              </span>
            </div>
          ))}
        </div>
        <div
          style={{
            flex: 1,
            background: 'linear-gradient(165deg, #1a1a2e, #0f3460)',
            borderRadius: 12,
            padding: '20px 22px',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>
              Quick start
            </div>
            <div style={{ fontSize: 12, opacity: 0.65, lineHeight: 1.6 }}>
              Type a question in plain English and get a report, chart, or view
              instantly.
            </div>
          </div>
          <div
            style={{
              marginTop: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {[
              'Show overdue KYC by region',
              'Compare Q1 vs Q2 trade volumes',
              'List audit exceptions above $1M',
            ].map((q, i) => (
              <div
                key={i}
                style={{
                  fontSize: 12,
                  padding: '8px 12px',
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 8,
                  cursor: 'pointer',
                  border: '0.5px solid rgba(255,255,255,0.1)',
                }}
              >
                &ldquo;{q}&rdquo;
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
