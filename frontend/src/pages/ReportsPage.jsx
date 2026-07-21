import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import { pieData, barData, COLORS } from '../data';

export default function ReportsPage() {
  const [view, setView] = useState('charts');

  return (
    <div style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: -0.3 }}>
            Reports
          </div>
          <div style={{ fontSize: 12, color: '#888780', marginTop: 2 }}>
            party_summary — Monthly transaction volumes by country
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div
            style={{
              display: 'flex',
              border: '0.5px solid #d3d1c7',
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            <button
              onClick={() => setView('charts')}
              style={{
                fontSize: 11,
                padding: '6px 14px',
                border: 'none',
                background: view === 'charts' ? '#EEEDFE' : '#fff',
                color: view === 'charts' ? '#534AB7' : '#5f5e5a',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              ◩ Charts
            </button>
            <button
              onClick={() => setView('table')}
              style={{
                fontSize: 11,
                padding: '6px 14px',
                border: 'none',
                borderLeft: '0.5px solid #d3d1c7',
                background: view === 'table' ? '#EEEDFE' : '#fff',
                color: view === 'table' ? '#534AB7' : '#5f5e5a',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              ☰ Table
            </button>
          </div>
          <button
            style={{
              fontSize: 12,
              padding: '6px 14px',
              border: '0.5px solid #d3d1c7',
              borderRadius: 8,
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            ⊞ Lineage
          </button>
          <button
            style={{
              fontSize: 12,
              padding: '6px 14px',
              border: '0.5px solid #1D9E75',
              borderRadius: 8,
              background: '#E1F5EE',
              color: '#0F6E56',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            ↓ Excel
          </button>
        </div>
      </div>
      {view === 'charts' ? (
        <>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <MetricCard label="Total volume (2024)" value="$118.7M" icon="◩" />
            <MetricCard label="Countries" value="24" icon="⌂" />
            <MetricCard label="Peak month" value="May" icon="▲" />
            <MetricCard label="Active parties" value="3,842" icon="◎" />
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <div
              style={{
                flex: 1,
                background: '#fff',
                border: '0.5px solid #e8e7e3',
                borderRadius: 12,
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
                Volume by country
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${Math.round(percent * 100)}%`
                    }
                    style={{ fontSize: 11 }}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div
              style={{
                flex: 1.5,
                background: '#fff',
                border: '0.5px solid #e8e7e3',
                borderRadius: 12,
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
                Monthly volume trend
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                    stroke="#b4b2a9"
                  />
                  <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Line
                    type="monotone"
                    dataKey="volume"
                    stroke="#534AB7"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#534AB7' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            style={{
              background: '#fff',
              border: '0.5px solid #e8e7e3',
              borderRadius: 12,
              padding: '16px 18px',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>
              Volume by country and month
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={[
                  {
                    month: 'Jan',
                    IN: 4120,
                    GB: 2881,
                    US: 6904,
                    DE: 1742,
                    SG: 3010,
                  },
                  {
                    month: 'Feb',
                    IN: 3800,
                    GB: 3100,
                    US: 5900,
                    DE: 2100,
                    SG: 2800,
                  },
                  {
                    month: 'Mar',
                    IN: 4500,
                    GB: 3400,
                    US: 7200,
                    DE: 1900,
                    SG: 3500,
                  },
                  {
                    month: 'Apr',
                    IN: 4200,
                    GB: 2900,
                    US: 6500,
                    DE: 2300,
                    SG: 3200,
                  },
                  {
                    month: 'May',
                    IN: 4800,
                    GB: 3600,
                    US: 7800,
                    DE: 2100,
                    SG: 3700,
                  },
                  {
                    month: 'Jun',
                    IN: 4400,
                    GB: 3200,
                    US: 7100,
                    DE: 1800,
                    SG: 3100,
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11 }}
                  stroke="#b4b2a9"
                />
                <YAxis tick={{ fontSize: 11 }} stroke="#b4b2a9" />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar
                  dataKey="US"
                  fill={COLORS[0]}
                  radius={[2, 2, 0, 0]}
                  stackId="a"
                />
                <Bar
                  dataKey="IN"
                  fill={COLORS[1]}
                  radius={[2, 2, 0, 0]}
                  stackId="a"
                />
                <Bar
                  dataKey="SG"
                  fill={COLORS[2]}
                  radius={[2, 2, 0, 0]}
                  stackId="a"
                />
                <Bar
                  dataKey="GB"
                  fill={COLORS[3]}
                  radius={[2, 2, 0, 0]}
                  stackId="a"
                />
                <Bar
                  dataKey="DE"
                  fill={COLORS[4]}
                  radius={[2, 2, 0, 0]}
                  stackId="a"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      ) : (
        <div
          style={{
            background: '#fff',
            border: '0.5px solid #e8e7e3',
            borderRadius: 12,
            overflow: 'hidden',
          }}
        >
          <table
            style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}
          >
            <thead>
              <tr style={{ background: '#fafaf8' }}>
                <th
                  style={{
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderBottom: '0.5px solid #e8e7e3',
                    fontWeight: 500,
                    color: '#888780',
                  }}
                >
                  Country
                </th>
                <th
                  style={{
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderBottom: '0.5px solid #e8e7e3',
                    fontWeight: 500,
                    color: '#888780',
                  }}
                >
                  Month
                </th>
                <th
                  style={{
                    textAlign: 'right',
                    padding: '10px 14px',
                    borderBottom: '0.5px solid #e8e7e3',
                    fontWeight: 500,
                    color: '#888780',
                  }}
                >
                  Total volume
                </th>
                <th
                  style={{
                    textAlign: 'right',
                    padding: '10px 14px',
                    borderBottom: '0.5px solid #e8e7e3',
                    fontWeight: 500,
                    color: '#888780',
                  }}
                >
                  Parties
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['US', 'Jan', '$6,904,720', '1,204'],
                ['IN', 'Jan', '$4,120,300', '892'],
                ['SG', 'Jan', '$3,010,480', '341'],
                ['GB', 'Jan', '$2,881,150', '628'],
                ['DE', 'Jan', '$1,742,910', '287'],
                ['US', 'Feb', '$5,900,200', '1,180'],
                ['IN', 'Feb', '$3,800,000', '870'],
              ].map(([c, m, v, p], i) => (
                <tr key={i} style={{ borderBottom: '0.5px solid #f0f0ec' }}>
                  <td style={{ padding: '9px 14px', fontWeight: 500 }}>{c}</td>
                  <td style={{ padding: '9px 14px', color: '#888780' }}>{m}</td>
                  <td style={{ padding: '9px 14px', textAlign: 'right' }}>
                    {v}
                  </td>
                  <td
                    style={{
                      padding: '9px 14px',
                      textAlign: 'right',
                      color: '#888780',
                    }}
                  >
                    {p}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 14px',
              fontSize: 11,
              color: '#b4b2a9',
              borderTop: '0.5px solid #e8e7e3',
            }}
          >
            <span>Page 1 of 249</span>
            <span>Server-side pagination · AG Grid</span>
          </div>
        </div>
      )}
    </div>
  );
}
