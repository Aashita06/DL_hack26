import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Badge from '../components/Badge';
import { barData, pieData, COLORS } from '../data';

export default function SelfServicePage() {
  const [step] = useState(4);

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
      <div
        style={{
          flex: 1,
          padding: '24px 28px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 500,
            marginBottom: 16,
            letterSpacing: -0.3,
          }}
        >
          AI self-service
        </div>
        <div
          style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                maxWidth: '78%',
                background: '#2c2c2a',
                color: '#fff',
                borderRadius: '14px 14px 4px 14px',
                padding: '11px 16px',
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              Show me monthly transaction volumes by country for active parties
              in 2024, and include a pie chart of the split
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              ['Intent: new report', 'success'],
              ['Schema: 3 tables', 'success'],
              ['SQL generated', 'success'],
              ['Reviewer: approved', 'success'],
            ].map(([label, v], i) => (
              <Badge key={i} variant={i < step ? v : 'default'}>
                {i < step ? '✓' : '○'} {label}
              </Badge>
            ))}
          </div>
          <div
            style={{
              background: '#fff',
              border: '0.5px solid #e8e7e3',
              borderRadius: 12,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                borderBottom: '0.5px solid #e8e7e3',
                background: '#fafaf8',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 500 }}>
                Generated SQL
              </span>
              <Badge variant="success">Confidence: high</Badge>
            </div>
            <pre
              style={{
                margin: 0,
                padding: '14px 16px',
                fontSize: 12,
                lineHeight: 1.6,
                overflowX: 'auto',
                color: '#2c2c2a',
                fontFamily: 'monospace',
              }}
            >{`SELECT p.country_code,
       DATE_TRUNC('month', t.txn_date) AS month,
       SUM(t.amount) AS total_volume
FROM party p
JOIN account a ON p.party_id = a.party_id
JOIN transaction t ON a.account_id = t.account_id
WHERE p.status = 'ACTIVE'
  AND t.txn_date >= '2024-01-01'
GROUP BY 1, 2 ORDER BY 2, 3 DESC;`}</pre>
            <div
              style={{
                padding: '12px 16px',
                borderTop: '0.5px solid #e8e7e3',
                fontSize: 12,
                color: '#888780',
                lineHeight: 1.6,
              }}
            >
              <span style={{ color: '#2c2c2a', fontWeight: 500 }}>
                Explanation:{' '}
              </span>
              Joins party → account → transaction, filters active parties in
              2024, aggregates amount by country and month.
              <br />
              <span style={{ color: '#2c2c2a', fontWeight: 500 }}>
                Assumptions:{' '}
              </span>
              &quot;Active&quot; = status column equals 'ACTIVE'. Year filter on
              txn_date.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div
              style={{
                flex: 1,
                background: '#fff',
                border: '0.5px solid #e8e7e3',
                borderRadius: 12,
                padding: '14px 16px',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>
                Volume by country
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={65}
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
                flex: 1,
                background: '#fff',
                border: '0.5px solid #e8e7e3',
                borderRadius: 12,
                padding: '14px 16px',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 10 }}>
                Monthly trend
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={barData}>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10 }}
                    stroke="#b4b2a9"
                  />
                  <YAxis tick={{ fontSize: 10 }} stroke="#b4b2a9" />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Bar dataKey="volume" fill="#534AB7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button
              style={{
                fontSize: 12,
                padding: '8px 16px',
                border: '0.5px solid #d3d1c7',
                borderRadius: 8,
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Refine prompt
            </button>
            <button
              style={{
                fontSize: 12,
                padding: '8px 16px',
                border: '0.5px solid #d3d1c7',
                borderRadius: 8,
                background: '#fff',
                cursor: 'pointer',
              }}
            >
              Run full query
            </button>
            <button
              style={{
                fontSize: 12,
                padding: '8px 16px',
                border: 'none',
                borderRadius: 8,
                background: '#534AB7',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              Save as view
            </button>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginTop: 14,
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            placeholder="Describe the report you need, or ask a follow-up..."
            style={{
              flex: 1,
              fontSize: 13,
              padding: '11px 14px',
              border: '0.5px solid #d3d1c7',
              borderRadius: 10,
              background: '#fff',
              boxSizing: 'border-box',
            }}
          />
          <button
            style={{
              width: 40,
              height: 40,
              border: '0.5px solid #d3d1c7',
              borderRadius: 10,
              background: '#fff',
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ♪
          </button>
          <button
            style={{
              width: 40,
              height: 40,
              border: 'none',
              borderRadius: 10,
              background: '#534AB7',
              color: '#fff',
              cursor: 'pointer',
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
